export const notFoundHandler = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || err.statusCode || 500;
  
  // Don't leak sensitive error information in production
  let message = 'Something went wrong';
  
  if (process.env.NODE_ENV === 'development') {
    message = err.message || 'Something went wrong';
  } else {
    // In production, only show safe error messages
    if (statusCode < 500) {
      // Client errors (4xx) are safe to show
      message = err.message || 'Invalid request';
    }
    // Server errors (5xx) always show generic message
  }

  const response = {
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  };

  // Only include validation errors in development or if they're safe
  if (err.errors && (process.env.NODE_ENV === 'development' || statusCode === 422)) {
    response.errors = err.errors;
  }

  res.status(statusCode).json(response);
};

