const logger = require('../utils/logger');

module.exports = (err, req, res, next) => {
  const status = err.status || 500;
  const payload = {
    message: err.message || 'Internal Server Error',
  };

  // add stack trace only in non-production
  if (process.env.NODE_ENV !== 'production') payload.stack = err.stack;

  logger.error(err.message, { status, stack: err.stack });

  res.status(status).json(payload);
};
