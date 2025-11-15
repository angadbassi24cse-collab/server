const Joi = require('joi');

function validateBody(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    console.log('Validation result', { error, value });
    /*if (error) {
      const err = new Error('Validation failed');
      err.status = 400;
      err.details = error.details.map((d) => d.message);
      return next(err);
    }*/
    req.body = value;
    return next();
  };
}

module.exports = { validateBody };
