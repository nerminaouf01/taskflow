const express = require('express');
const cors = require('cors');
require('dotenv').config();

const taskRoutes = require('./routes/taskRoutes');
const { errorHandler } = require('./middleware/errorHandler');
const logger = require('./utils/logger');
const { initDatabase } = require('./config/database');
const { initRedis } = require('./config/redis');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'tasks-service' });
});

app.use('/api/tasks', taskRoutes);
app.use(errorHandler);

async function startServer() {
  try {
    await initDatabase();
    await initRedis();
    app.listen(PORT, () => {
      logger.info(`Tasks Service running on port ${PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
module.exports = app;
