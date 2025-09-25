const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const { envData } = require('../config/config');
const contextLogger = require('../core/logger');

const { INTERNAL_CALL_PASSWORD, INTERNAL_CALL_USERNAME, RECAPTCHA_API_KEY } =
  envData;

const logger = contextLogger.getContext('', {
  file: 'CaptchaValidation.js',
});

const verifyCaptcha = async (token) => {
  const captchaUrl = `https://recaptchaenterprise.googleapis.com/v1/projects/my-stories-matter/assessments?key=${RECAPTCHA_API_KEY}`;

  const request = {
    event: {
      token,
      expectedAction: 'LINEAR_API',
      siteKey: '6LfS51YoAAAAADZNm7Xf9Txm0e7oZyNt1qXMeEXu',
    },
  };

  const response = await fetch(captchaUrl, {
    method: 'POST',
    body: JSON.stringify(request),
  }).then((res) => res.json());
  logger.info(`Captcha Verified and score is ${response.riskAnalysis.score}`);
  if (
    response.riskAnalysis.score >= 0.5 &&
    response.tokenProperties.action === 'LINEAR_API'
  ) {
    return true;
  }
  return false;
};

const validateCaptchaAndInternalRequest = async (req, res, next) => {
  if (
    !AppType.getList().includes(+req.headers.apptype) ||
    !Platform.getList().includes(+req.headers.platform)
  ) {
    return res.status(req.t('UNAUTHORIZED_ERROR')).send({
      code: req.t('UNAUTHORIZED_ERROR'),
      message: req.t('ID_OR_REFRESH_TOKEN_EMPTY'),
    });
  }
  if (+req.headers.apptype === AppType.MicroService) {
    // expect username and password
    const { username, password } = req.headers;

    if (
      username === INTERNAL_CALL_USERNAME &&
      password === INTERNAL_CALL_PASSWORD
    ) {
      return next();
    }
    return res.status(req.t('UNAUTHORIZED_ERROR')).send({
      code: req.t('UNAUTHORIZED_ERROR'),
      message: req.t('INTERNAL_AUTH_ERROR'),
    });
  }

  // captcha validation
  const isValidCaptcha = await verifyCaptcha(req.body.captcha);
  if (!isValidCaptcha) {
    return res.status(req.t('UNAUTHORIZED_ERROR')).send({
      code: req.t('UNAUTHORIZED_ERROR'),
      message: req.t('INVALID_CAPTCHA'),
    });
  }
  return next();
};
module.exports = validateCaptchaAndInternalRequest;
