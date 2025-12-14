const redis = require('redis');
const logger = require('../utils/logger');

const redisClient = redis.createClient({
  socket: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379
  }
});

redisClient.on('error', (err) => logger.error('Redis:', err));
redisClient.on('connect', () => logger.info('Redis connected'));

async function initRedis() {
  await redisClient.connect();
}

module.exports = { redisClient, initRedis };
