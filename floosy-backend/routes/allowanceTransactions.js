const router = require('express').Router();
const { body } = require('express-validator');
const { handleValidationErrors, validateObjectId } = require('../middleware/validate');
const { getAll, getOne, create, update, remove } = require('../controllers/allowanceTransactionsController');

router.get('/', getAll);

router.get('/:id', validateObjectId, getOne);

router.post(
  '/',
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('amount').isNumeric().withMessage('Amount must be a number')
  ],
  handleValidationErrors,
  create
);

router.put(
  '/:id',
  validateObjectId,
  [
    body('description').optional().notEmpty().withMessage('Description cannot be empty'),
    body('amount').optional().isNumeric().withMessage('Amount must be a number')
  ],
  handleValidationErrors,
  update
);

router.delete('/:id', validateObjectId, remove);

module.exports = router;
