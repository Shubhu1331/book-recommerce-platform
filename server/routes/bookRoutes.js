import { Router } from 'express';
import { body, param } from 'express-validator';
import { protect } from '../middleware/authMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';
import { createBook, deleteBook, getBook, getBooks, updateBook } from '../controllers/bookController.js';
import { createLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.get('/', getBooks);
router.get('/:id', [param('id').isMongoId().withMessage('Invalid book id')], validateRequest, getBook);

router.post(
  '/',
  protect,
  createLimiter,
  [
    body('title')
      .trim()
      .notEmpty()
      .withMessage('Title is required')
      .isLength({ max: 200 })
      .withMessage('Title is too long')
      .escape(),
    body('author')
      .trim()
      .notEmpty()
      .withMessage('Author is required')
      .isLength({ max: 100 })
      .withMessage('Author name is too long')
      .escape(),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 2000 })
      .withMessage('Description is too long')
      .escape(),
    body('genre')
      .optional()
      .trim()
      .isLength({ max: 50 })
      .withMessage('Genre is too long')
      .escape(),
    body('condition')
      .optional()
      .isObject()
      .withMessage('Condition must be an object'),
    body('condition.tornPages')
      .optional()
      .isInt({ min: 0, max: 3 })
      .withMessage('Torn pages score must be between 0 and 3'),
    body('condition.markings')
      .optional()
      .isInt({ min: 0, max: 3 })
      .withMessage('Markings score must be between 0 and 3'),
    body('condition.coverCondition')
      .optional()
      .isInt({ min: 0, max: 3 })
      .withMessage('Cover condition score must be between 0 and 3'),
    body('condition.bindingCondition')
      .optional()
      .isInt({ min: 0, max: 3 })
      .withMessage('Binding condition score must be between 0 and 3'),
    body('condition.stains')
      .optional()
      .isInt({ min: 0, max: 3 })
      .withMessage('Stains score must be between 0 and 3'),
    body('price')
      .isFloat({ min: 0, max: 100000 })
      .withMessage('Price must be between 0 and 100000'),
    body('imageUrl')
      .optional()
      .isURL({ protocols: ['http', 'https'] })
      .withMessage('Image must be a valid HTTP/HTTPS URL')
      .isLength({ max: 500 })
      .withMessage('Image URL is too long')
  ],
  validateRequest,
  createBook
);

router.put(
  '/:id',
  protect,
  [
    param('id').isMongoId().withMessage('Invalid book id'),
    body('title')
      .optional()
      .trim()
      .isLength({ max: 200 })
      .withMessage('Title is too long')
      .escape(),
    body('author')
      .optional()
      .trim()
      .isLength({ max: 100 })
      .withMessage('Author name is too long')
      .escape(),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 2000 })
      .withMessage('Description is too long')
      .escape(),
    body('price')
      .optional()
      .isFloat({ min: 0, max: 100000 })
      .withMessage('Price must be between 0 and 100000'),
    body('imageUrl')
      .optional()
      .isURL({ protocols: ['http', 'https'] })
      .withMessage('Image must be a valid HTTP/HTTPS URL')
  ],
  validateRequest,
  updateBook
);

router.delete('/:id', protect, [param('id').isMongoId()], validateRequest, deleteBook);

export default router;

