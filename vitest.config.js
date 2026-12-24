import {fileURLToPath} from 'node:url';

import {transform} from '@swc/core';
import {playwright} from '@vitest/browser-playwright';
import {defineConfig} from 'vitest/config';

// The AIUX build compiles app sources with SWC and these options. Tests use the
// same, so a decorated component behaves in a test as it does in the app.
function aiuxDecorators() {
  return {
    name: 'aiux-decorators',
    enforce: 'pre',
    async transform(code, id) {
      const file = id.split('?')[0];
      if (file.includes('/node_modules/') || !file.endsWith('.js')) {
        return null;
      }
      const result = await transform(code, {
        filename: file,
        swcrc: false,
        configFile: false,
        sourceMaps: true,
        jsc: {
          parser: {syntax: 'typescript', decorators: true},
          transform: {legacyDecorator: true},
          target: 'es2022',
          loose: true
        },
        module: {type: 'es6'}
      });
      return {code: result.code, map: result.map};
    }
  };
}

// Several @servicenow/aiux entry points pick a build with
// `import(`./${version}/<file>`)`, read from the Node-only `process.env`.
// Neither works in a browser test, so name the build the app uses: vN.
function aiuxVersionedImports() {
  const versioned = /`\.\/\$\{version\}\/([\w.-]+)`/g;
  return {
    name: 'aiux-versioned-imports',
    transform(code, id) {
      if (!id.includes('/node_modules/@servicenow/aiux/')) return null;
      if (code.search(versioned) === -1) return null;
      return code
        .replaceAll(versioned, "'./vN/$1'")
        .replaceAll('process.env.AIUX_VERSION', "'vN'");
    }
  };
}

function stub(name) {
  return fileURLToPath(new URL(`./test/stubs/${name}.js`, import.meta.url));
}

export default defineConfig({
  plugins: [aiuxDecorators(), aiuxVersionedImports()],
  resolve: {
    alias: [
      {
        find: '@servicenow/ui-analytics-integrator',
        replacement: stub('ui-analytics-integrator')
      },
      {find: /^os$/, replacement: stub('os')},
      {
        find: /^@servicenow\/(ai-engagement-library|now-trigger-library)$/,
        replacement: stub('platform-module')
      },
      // Packaged components import each other as @servicenow/<name>. The
      // AIUX build resolves that name inside the meta-package.
      {
        find: /^@servicenow\/(?!aiux(?:\/|$))(.+)$/,
        replacement: '@servicenow/aiux/$1'
      }
    ]
  },
  optimizeDeps: {
    // Bundle every dependency before the first test. Finding one mid-run
    // reloads the page and fails whichever test is loading.
    entries: ['src/**/*.js', 'test/**/*.js', '!test/helpers/e2e.js'],
    // The record components import these only when they render, which the
    // scan of the entries does not see.
    include: [
      '@servicenow/aiux-components-control',
      '@servicenow/aiux-components-list/src/components/list-layouts/list/aiux-list.js',
      '@servicenow/aiux-components-list/src/components/list-reference/aiux-list-reference-connected.js',
      '@servicenow/aiux-components-list/src/components/pagination/aiux-pagination.js'
    ],
    rolldownOptions: {plugins: [aiuxVersionedImports()]}
  },
  test: {
    // Product tests sit beside their files under src/lux. The second pattern
    // covers the tests of the shared helpers.
    include: ['src/lux/**/*.test.js', 'test/**/*.test.js'],
    setupFiles: ['test/setup.js'],
    browser: {
      enabled: true,
      provider: playwright(),
      headless: true,
      screenshotFailures: false,
      instances: [{browser: 'chromium'}]
    }
  }
});
