import express from 'express';
import { getHealthStatus } from './src/cerber/health-checks.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health endpoint
app.get('/api/health', async (req, res) => {
  const health = await getHealthStatus();
  const statusCode = health.summary.criticalIssues > 0 ? 503 : 200;
  res.status(statusCode).json(health);
});

// Sample API endpoint
app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', mode: 'solo', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Solo mode server running on port ${PORT}`);
});
