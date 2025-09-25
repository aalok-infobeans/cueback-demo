const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'joiValidation.js',
});
const middleware = (schema, property) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      errors: { language: req.language },
    });
    req[property] = value;
    const valid = error == null;
    if (valid) {
      next();
    } else {
      logger.error(`Joi Validation error :: ${error}`);
      const { details } = error;
      const message = details.map((i) => i.message).join(',');
      res.status(400).json({
        code: 400,
        message: req.t('BAD_REQUEST'),
        customErrorCode: req.t(message),
      });
    }
  };
};
module.exports = middleware;
