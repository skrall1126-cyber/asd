const AppError = require('../utils/appError');

module.exports = (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
};