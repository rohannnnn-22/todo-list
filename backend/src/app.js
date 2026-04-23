const express = require('express');
const cors = require('cors');
const authRoute = require('./routes/auth.routes');
const taskRoute = require('./routes/task.routes');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoute);
app.use('/api/tasks', taskRoute);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

app.use(errorHandler);

module.exports = app;
