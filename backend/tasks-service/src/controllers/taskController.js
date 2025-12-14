const Task = require('../models/Task');
const { redisClient } = require('../config/redis');

exports.getAllTasks = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const cacheKey = `tasks:user:${userId}`;
    
    const cached = await redisClient.get(cacheKey);
    if (cached) {
      return res.json({ source: 'cache', data: JSON.parse(cached) });
    }
    
    const tasks = await Task.findAll(userId);
    await redisClient.setEx(cacheKey, 60, JSON.stringify(tasks));
    res.json({ source: 'database', data: tasks });
  } catch (error) {
    next(error);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id, req.user.id);
    if (!task) return res.status(404).json({ error: 'Not found' });
    res.json(task);
  } catch (error) {
    next(error);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, user_id: req.user.id });
    await redisClient.del(`tasks:user:${req.user.id}`);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.update(req.params.id, req.user.id, req.body);
    if (!task) return res.status(404).json({ error: 'Not found' });
    await redisClient.del(`tasks:user:${req.user.id}`);
    res.json(task);
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.delete(req.params.id, req.user.id);
    if (!task) return res.status(404).json({ error: 'Not found' });
    await redisClient.del(`tasks:user:${req.user.id}`);
    res.json({ message: 'Deleted' });
  } catch (error) {
    next(error);
  }
};
