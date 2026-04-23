const { Sequelize } = require('sequelize');
const path = require('path');

const storage = process.env.DATABASE_STORAGE || path.join(__dirname, '..', '..', 'data', 'todo.sqlite');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage,
  logging: false,
});

module.exports = sequelize;
