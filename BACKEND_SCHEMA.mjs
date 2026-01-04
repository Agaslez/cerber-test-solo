export const BACKEND_SCHEMA = {
  version: "1.0.0",
  rules: [],
  forbiddenPatterns: [
    {
      pattern: "password\\s*=\\s*['\"][^'\"]+['\"]",
      flags: "i",
      name: "Hardcoded passwords",
      severity: "error"
    },
    {
      pattern: "api[_-]?key\\s*=\\s*['\"][^'\"]+['\"]",
      flags: "i",
      name: "Hardcoded API keys",
      severity: "error"
    },
    {
      pattern: "console\\.log\\(",
      flags: "g",
      name: "Console.log in production",
      severity: "warning",
      exceptions: ["scripts/"]
    }
  ]
};
export default BACKEND_SCHEMA;
