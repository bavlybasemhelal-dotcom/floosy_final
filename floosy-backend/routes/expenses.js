const router = require('express').Router();
const { body } = require('express-validator');
const { handleValidationErrors, validateObjectId } = require('../middleware/validate');
const { getAll, getOne, create, update, remove } = require('../controllers/expensesController');

router.get('/', getAll);

router.get('/:id', validateObjectId, getOne);

router.post(
  '/',
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('amount').isNumeric().withMessage('Amount must be a number'),
    body('category').notEmpty().withMessage('Category is required'),
    body('date').isISO8601().withMessage('Valid date is required')
  ],
  handleValidationErrors,
  create
);

router.put(
  '/:id',
  validateObjectId,
  [
    body('amount').optional().isNumeric().withMessage('Amount must be a number'),
    body('date').optional().isISO8601().withMessage('Valid date is required')
  ],
  handleValidationErrors,
  update
);

router.delete('/:id', validateObjectId, remove);

module.exports = router;
