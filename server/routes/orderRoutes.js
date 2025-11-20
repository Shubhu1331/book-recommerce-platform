import { Router } from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/authMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';
import { createOrder, getOrders } from '../controllers/orderController.js';
import { createLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.use(protect);

router.get('/', getOrders);

router.post(
  '/',
  createLimiter,
  [
    body('bookId').isMongoId().withMessage('Valid bookId is required'),
    body('buyerName')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ max: 100 })
      .withMessage('Name is too long')
      .escape(),
    body('buyerEmail')
      .isEmail()
      .withMessage('Valid email is required')
      .normalizeEmail()
      .isLength({ max: 100 })
      .withMessage('Email is too long'),
    body('address')
      .trim()
      .notEmpty()
      .withMessage('Address is required')
      .isLength({ max: 500 })
      .withMessage('Address is too long')
      .escape(),
    body('paymentMethod')
      .isIn(['card', 'upi', 'cod'])
      .withMessage('Invalid payment method')
  ],
  validateRequest,
  createOrder
);

export default router;

