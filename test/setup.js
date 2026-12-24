// Some code bundled with @servicenow/aiux reads Node's `process` as it loads,
// which a browser does not have.
globalThis.process ??= {env: {NODE_ENV: 'test'}, versions: {}, pid: 1};

// Components take the platform's compiled Tailwind sheet from the page, as in
// the app, so that what a class hides or lays out is checked. The colour
// palette of a theme lives on the instance and is not here. The package puts a
// content hash in the file name, hence the pattern.
const [tailwind] = Object.values(
  import.meta.glob(
    '../node_modules/@servicenow/aiux/components/dist/vN/tailwindStyles-*.css',
    {query: '?raw', import: 'default', eager: true}
  )
);
if (!tailwind) throw new Error('The compiled Tailwind sheet was not found');

const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = URL.createObjectURL(new Blob([tailwind], {type: 'text/css'}));
globalThis.__TAILWIND_CSS_URL__ = link.href;
await new Promise((resolve, reject) => {
  link.addEventListener('load', resolve);
  link.addEventListener('error', reject);
  document.head.append(link);
});
