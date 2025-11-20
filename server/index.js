import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import bookRoutes from './routes/bookRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import { validateEnv } from './middleware/validateEnv.js';
import { apiLimiter } from './middleware/rateLimiter.js';

dotenv.config();

// Validate environment variables before starting
try {
  validateEnv();
} catch (error) {
  console.error('Environment validation failed:', error.message);
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URLS = process.env.CLIENT_URL?.split(',').map((url) => url.trim());
const mongoURL = process.env.MONGODB_URL;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:']
    }
  },
  crossOriginEmbedderPolicy: false
}));

app.use(
  cors({
    origin: CLIENT_URLS || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Prevent NoSQL injection
app.use(mongoSanitize());

// Body parser with size limits
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
app.use('/api/', apiLimiter);

// Logging - skip sensitive routes in production
const skipSensitive = (req) => {
  if (process.env.NODE_ENV === 'production') {
    return req.path.includes('/auth');
  }
  return false;
};

app.use(morgan('dev', { skip: skipSensitive }));

app.get('/', (req, res) => {
  res.json({
    message: 'Book Marketplace API is running',
    endpoints: ['/api/auth', '/api/books', '/api/orders']
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/orders', orderRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server', error);
    process.exit(1);
  }
};

startServer();

