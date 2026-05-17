const router = require('express').Router();
const { body } = require('express-validator');
const { handleValidationErrors, validateObjectId } = require('../middleware/validate');
const { getAll, getOne, create, update, remove } = require('../controllers/notificationsController');

router.get('/', getAll);

router.get('/:id', validateObjectId, getOne);

router.post(
  '/',
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required')
  ],
  handleValidationErrors,
  create
);

router.put(
  '/:id',
  validateObjectId,
  [
    body('title').optional().notEmpty().withMessage('Title cannot be empty'),
    body('description').optional().notEmpty().withMessage('Description cannot be empty')
  ],
  handleValidationErrors,
  update
);

router.delete('/:id', validateObjectId, remove);

module.exports = router;
