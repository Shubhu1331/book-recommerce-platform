import asyncHandler from '../utils/asyncHandler.js';
import Book from '../models/Book.js';
import { calculateConditionRating } from '../utils/conditionScore.js';

export const getBooks = asyncHandler(async (req, res) => {
  const books = await Book.find().populate('seller', 'name email');
  res.json(books);
});

export const getBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id).populate('seller', 'name email');

  if (!book) {
    const error = new Error('Book not found');
    error.status = 404;
    throw error;
  }

  res.json(book);
});

export const createBook = asyncHandler(async (req, res) => {
  const { title, author, description, genre, condition, price, imageUrl } = req.body;

  // Sanitize and validate inputs
  if (price && (isNaN(price) || price < 0 || price > 100000)) {
    const error = new Error('Invalid price');
    error.status = 400;
    throw error;
  }

  // Calculate condition rating from the 5 condition questions
  const calculatedCondition = calculateConditionRating(condition || {});

  const book = await Book.create({
    title: title?.trim(),
    author: author?.trim(),
    description: description?.trim() || '',
    genre: genre?.trim() || 'General',
    condition: calculatedCondition,
    price: Number(price),
    imageUrl: imageUrl?.trim() || '',
    seller: req.user._id
  });

  res.status(201).json(book);
});

export const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    const error = new Error('Book not found');
    error.status = 404;
    throw error;
  }

  if (book.seller.toString() !== req.user._id.toString()) {
    const error = new Error('Not authorized to update this listing');
    error.status = 403;
    throw error;
  }

  // Validate price if provided
  if (req.body.price !== undefined) {
    const price = Number(req.body.price);
    if (isNaN(price) || price < 0 || price > 100000) {
      const error = new Error('Invalid price');
      error.status = 400;
      throw error;
    }
    book.price = price;
  }

  // Sanitize string fields
  const stringFields = ['title', 'author', 'description', 'genre', 'imageUrl'];
  stringFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      book[field] = typeof req.body[field] === 'string' ? req.body[field].trim() : req.body[field];
    }
  });

  // Validate status if provided
  if (req.body.status !== undefined) {
    const validStatuses = ['available', 'reserved', 'sold'];
    if (!validStatuses.includes(req.body.status)) {
      const error = new Error('Invalid status');
      error.status = 400;
      throw error;
    }
    book.status = req.body.status;
  }

  // If condition is being updated, recalculate the rating
  if (req.body.condition) {
    book.condition = calculateConditionRating(req.body.condition);
  }

  await book.save();
  res.json(book);
});

export const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    const error = new Error('Book not found');
    error.status = 404;
    throw error;
  }

  if (book.seller.toString() !== req.user._id.toString()) {
    const error = new Error('Not authorized to delete this listing');
    error.status = 403;
    throw error;
  }

  await book.deleteOne();
  res.json({ message: 'Book removed' });
});

