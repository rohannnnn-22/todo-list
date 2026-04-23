const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const User = require('./user.model');
const Task = require('./task.model');

User.initialize(sequelize);
Task.initialize(sequelize);

Task.belongsTo(User, { foreignKey: 'userId', as: 'owner' });
User.hasMany(Task, { foreignKey: 'userId', as: 'tasks' });

module.exports = {
  sequelize,
  User,
  Task,
};
