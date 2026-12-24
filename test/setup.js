// Some code bundled with @servicenow/aiux reads Node's `process` as it loads,
// which a browser does not have.
globalThis.process ??= {env: {NODE_ENV: 'test'}, versions: {}, pid: 1};
