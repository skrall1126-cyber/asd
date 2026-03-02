const AppError = require('../utils/appError');

const handlePrismaError = (err) => {
  if (err.code === 'P2002') {
    return new AppError(`Duplicate field value: ${err.meta.target}`, 400);
  }
  return new AppError('Database error', 500);
};

module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
      stack: err.stack,
      error: err
    });
  } else {
    let error = { ...err };
    if (err.code && err.code.startsWith('P')) error = handlePrismaError(err);

    res.status(error.statusCode || 500).json({
      status: error.status || 'error',
      message: error.message || 'Something went wrong'
    });
  }
};