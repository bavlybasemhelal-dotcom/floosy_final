const router = require('express').Router();
const { body } = require('express-validator');
const { handleValidationErrors, validateObjectId } = require('../middleware/validate');
const { getAll, getOne, create, update, remove } = require('../controllers/usersController');

router.get('/', getAll);

router.get('/:id', validateObjectId, getOne);

router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
  ],
  handleValidationErrors,
  create
);

router.put(
  '/:id',
  validateObjectId,
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().withMessage('Valid email is required')
  ],
  handleValidationErrors,
  update
);

router.delete('/:id', validateObjectId, remove);

module.exports = router;
