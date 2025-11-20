import { validationResult } from 'express-validator';

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const error = new Error('Validation failed');
    error.status = 422;
    error.errors = errors.array();
    return next(error);
  }

  return next();
};

export default validateRequest;

