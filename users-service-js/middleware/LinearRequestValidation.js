const contextLogger = require('../core/logger');
const {
  feedbackDto,
  feedbackValidationDTO,
  credentialsSchema,
} = require('../api/v1/linear/joiSchema');

const logger = contextLogger.getContext('', {
  file: 'feedbackValidation.js',
});

// eslint-disable-next-line consistent-return
const validateFeedback = async (req, res, next) => {
  const hasCredentials = req.headers.username && req.headers.password;
  const hasCaptcha = req.body.captcha;

  // Check if auth is provided
  if (!hasCredentials && !hasCaptcha) {
    logger.error(
      'Authentication required - no captcha or credentials provided'
    );
    return res.status(401).json({
      code: 401,
      message: req.t('UNAUTHORIZED'),
    });
  }

  let bodySchema;
  let authValid = true;
  let authError = null;

  if (hasCredentials) {
    // Validate credentials in headers
    try {
      await credentialsSchema.validateAsync({
        username: req.headers.username,
        password: req.headers.password,
      });
      bodySchema = feedbackDto;
    } catch (error) {
      authValid = false;
      authError = error;
    }
  } else {
    bodySchema = feedbackValidationDTO;
  }

  if (!authValid) {
    const message = authError.details
      .map((i) => i.context.message || i.message)
      .join(',');
    logger.error(`Credentials validation error :: ${message}`);

    return res.status(401).json({
      code: 401,
      message: req.t('UNAUTHORIZED'),
      customErrorCode: req.t(message),
    });
  }
  // Validate body
  try {
    const response = await bodySchema.validateAsync(req.body, {
      errors: { language: req.language },
    });
    req.body = response;

    next();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(
      'linear request body validation failed',
      JSON.stringify(error, null, 4)
    );
    return res.status(400).json({
      code: 400,
      message: req.t('BAD_REQUEST'),
      customErrorCode: req.t(error.message),
    });
  }
};

module.exports = validateFeedback;
