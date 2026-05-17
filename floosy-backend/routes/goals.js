const router = require('express').Router();
const { body } = require('express-validator');
const { handleValidationErrors, validateObjectId } = require('../middleware/validate');
const { getAll, getOne, create, update, remove } = require('../controllers/goalsController');

router.get('/', getAll);

router.get('/:id', validateObjectId, getOne);

router.post(
  '/',
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('goalTitle').notEmpty().withMessage('Goal title is required'),
    body('targetAmount').isNumeric().withMessage('Target amount must be a number'),
    body('targetDate').isISO8601().withMessage('Valid target date is required'),
    body('category').notEmpty().withMessage('Category is required')
  ],
  handleValidationErrors,
  create
);

router.put(
  '/:id',
  validateObjectId,
  [
    body('targetAmount').optional().isNumeric().withMessage('Target amount must be a number'),
    body('targetDate').optional().isISO8601().withMessage('Valid target date is required'),
    body('currentAmount').optional().isNumeric().withMessage('Current amount must be a number')
  ],
  handleValidationErrors,
  update
);

router.delete('/:id', validateObjectId, remove);

module.exports = router;
