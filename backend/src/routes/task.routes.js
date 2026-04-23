const express = require('express');
const { body, param } = require('express-validator');
const taskController = require('../controllers/task.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(authMiddleware.requireAuth);

router.get('/', taskController.getTasks);
router.get('/:id', [param('id').isUUID().withMessage('Invalid task ID')], taskController.getTask);

router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').optional().trim(),
    body('status')
      .optional()
      .isIn(['Pending', 'In-Progress', 'Completed'])
      .withMessage('Status must be Pending, In-Progress, or Completed'),
    body('dueDate').optional().isISO8601().toDate().withMessage('Due date must be a valid date'),
  ],
  taskController.createTask
);

router.put(
  '/:id',
  [
    param('id').isUUID().withMessage('Invalid task ID'),
    body('title').optional().trim().notEmpty().withMessage('Title must not be empty'),
    body('status')
      .optional()
      .isIn(['Pending', 'In-Progress', 'Completed'])
      .withMessage('Status must be Pending, In-Progress, or Completed'),
    body('dueDate').optional().isISO8601().toDate().withMessage('Due date must be a valid date'),
  ],
  taskController.updateTask
);

router.delete('/:id', [param('id').isUUID().withMessage('Invalid task ID')], taskController.deleteTask);

module.exports = router;
