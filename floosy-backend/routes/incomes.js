const router = require('express').Router();
const { body } = require('express-validator');
const { handleValidationErrors, validateObjectId } = require('../middleware/validate');
const { getAll, getOne, create, update, remove } = require('../controllers/incomesController');

router.get('/', getAll);

router.get('/:id', validateObjectId, getOne);

router.post(
  '/',
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('date').isISO8601().withMessage('Valid date is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('income').isNumeric().withMessage('Income must be a number')
  ],
  handleValidationErrors,
  create
);

router.put(
  '/:id',
  validateObjectId,
  [
    body('date').optional().isISO8601().withMessage('Valid date is required'),
    body('income').optional().isNumeric().withMessage('Income must be a number')
  ],
  handleValidationErrors,
  update
);

router.delete('/:id', validateObjectId, remove);

module.exports = router;
