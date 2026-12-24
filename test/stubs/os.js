// A library bundled inside @servicenow/aiux asks Node for the host name as it
// loads. Vite gives browsers an empty `os`, so this answers that one call.
export default {hostname: () => 'test'};
