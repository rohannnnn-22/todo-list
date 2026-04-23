const { Op } = require('sequelize');
const { validationResult } = require('express-validator');
const { Task } = require('../models');

const ALLOWED_SORT_FIELDS = ['createdAt', 'dueDate', 'status', 'title'];

exports.createTask = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const task = await Task.create({ ...req.body, userId: req.user.id });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 8, 50);
    const offset = (page - 1) * limit;
    const status = req.query.status;
    const search = req.query.search;
    const sortBy = ALLOWED_SORT_FIELDS.includes(req.query.sortBy) ? req.query.sortBy : 'createdAt';
    const order = req.query.order === 'desc' ? 'DESC' : 'ASC';

    const where = { userId: req.user.id };

    if (status && ['Pending', 'In-Progress', 'Completed'].includes(status)) {
      where.status = status;
    }
    if (search) {
      where[Op.or] = [
        { title: { [Op.substring]: search } },
        { description: { [Op.substring]: search } },
      ];
    }

    const { count, rows } = await Task.findAndCountAll({
      where,
      order: [[sortBy, order]],
      limit,
      offset,
    });

    res.json({ items: rows, meta: { total: count, page, limit, pages: Math.ceil(count / limit) } });
  } catch (error) {
    next(error);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    await task.update(req.body);
    res.json(task);
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    await task.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
