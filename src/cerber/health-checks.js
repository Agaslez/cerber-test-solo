export async function getHealthStatus() {
  const checks = {
    database: await checkDatabase(),
    memory: checkMemory(),
    uptime: checkUptime()
  };

  const issues = [];
  let criticalIssues = 0;
  let errorIssues = 0;
  let warningIssues = 0;

  Object.entries(checks).forEach(([name, check]) => {
    if (check.status !== 'healthy') {
      issues.push({ check: name, ...check });
      if (check.severity === 'critical') criticalIssues++;
      if (check.severity === 'error') errorIssues++;
      if (check.severity === 'warning') warningIssues++;
    }
  });

  return {
    status: criticalIssues > 0 ? 'critical' : errorIssues > 0 ? 'degraded' : 'healthy',
    timestamp: new Date().toISOString(),
    checks,
    issues,
    summary: { criticalIssues, errorIssues, warningIssues }
  };
}

async function checkDatabase() {
  // Simulate DB check
  return { status: 'healthy', latency: 5, severity: 'error' };
}

function checkMemory() {
  const used = process.memoryUsage();
  const heapPercent = (used.heapUsed / used.heapTotal) * 100;
  return {
    status: heapPercent > 90 ? 'unhealthy' : 'healthy',
    heapUsedMB: Math.round(used.heapUsed / 1024 / 1024),
    heapPercent: Math.round(heapPercent),
    severity: heapPercent > 90 ? 'warning' : 'info'
  };
}

function checkUptime() {
  const uptime = process.uptime();
  return {
    status: 'healthy',
    uptimeSeconds: Math.round(uptime),
    severity: 'info'
  };
}
