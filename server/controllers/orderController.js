import asyncHandler from '../utils/asyncHandler.js';
import Order from '../models/Order.js';
import Book from '../models/Book.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { bookId, buyerName, buyerEmail, address, paymentMethod } = req.body;

  const book = await Book.findById(bookId);
  if (!book) {
    const error = new Error('Book not found');
    error.status = 404;
    throw error;
  }

  if (book.status !== 'available') {
    const error = new Error('Book is no longer available');
    error.status = 400;
    throw error;
  }

  const order = await Order.create({
    book: bookId,
    buyer: req.user._id,
    buyerName,
    buyerEmail,
    address,
    paymentMethod,
    totalPrice: book.price,
    status: paymentMethod === 'cod' ? 'pending' : 'paid'
  });

  book.status = 'sold';
  await book.save();

  res.status(201).json(order);
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ buyer: req.user._id })
    .populate('book', 'title author price')
    .sort({ createdAt: -1 });

  res.json(orders);
});

