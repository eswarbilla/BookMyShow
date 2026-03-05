import ApiError from '../utils/ApiError.js';

export const notFound = (req, res, next) => {
  next(new ApiError(404, `Route ${req.originalUrl} not found`));
};

export const errorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
  const status = err.statusCode || 500;
  const payload = {
    error: {
      message: err.message || 'Internal Server Error',
      code: err.code,
      details: err.details,
    },
  };
  if (process.env.NODE_ENV !== 'production') {
    payload.error.stack = err.stack;
  }
  res.status(status).json(payload);
};
