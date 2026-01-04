# Architecture Contract - Solo Developer Project

**Project**: cerber-test-solo  
**Mode**: solo  
**Owner**: Solo Developer

## CERBER_CONTRACT

```yaml
mode: solo

schema:
  enabled: true
  mode: template_only
  file: BACKEND_SCHEMA.mjs

guardian:
  enabled: true
  schemaFile: BACKEND_SCHEMA.mjs
  hook: husky
  approvalsTag: "// ARCHITECT_APPROVED"

health:
  enabled: true
  endpoint: /api/health
  healthUrlVar: HEALTH_URL
  failOn:
    critical: true
    error: true
    warning: false

ci:
  provider: github
  branches: ["main"]
  requiredOnPR: true
  postDeploy:
    enabled: false
```

## Architecture

Simple Express.js backend with:
- REST API endpoints
- Database connection
- Health monitoring

## Security Rules

- No hardcoded passwords/API keys
- No console.log in production
- Proper error handling
