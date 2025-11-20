import mongoose from 'mongoose';

// Condition assessment schema with auto-calculated rating
const conditionSchema = new mongoose.Schema(
  {
    tornPages: {
      type: Number,
      min: 0,
      max: 3,
      default: 0
    },
    markings: {
      type: Number,
      min: 0,
      max: 3,
      default: 0
    },
    coverCondition: {
      type: Number,
      min: 0,
      max: 3,
      default: 0
    },
    bindingCondition: {
      type: Number,
      min: 0,
      max: 3,
      default: 0
    },
    stains: {
      type: Number,
      min: 0,
      max: 3,
      default: 0
    },
    totalScore: {
      type: Number,
      default: 0
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5
    }
  },
  { _id: false }
);

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    author: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ''
    },
    genre: {
      type: String,
      default: 'General'
    },
    condition: {
      type: conditionSchema,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    imageUrl: {
      type: String,
      default: ''
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['available', 'reserved', 'sold'],
      default: 'available'
    }
  },
  { timestamps: true }
);

const Book = mongoose.model('Book', bookSchema);

export default Book;

