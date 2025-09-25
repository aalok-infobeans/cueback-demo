const jwt = require('jsonwebtoken');
const CognitoExpress = require('../services/cognito/CognitoExpress');
const PlatformType = require('../common/enumerations/PlatformType');
const Cognito = require('../services/cognito/CognitoAuthControls');
const logger = require('../core/logger');
const { envData } = require('../config/config');
const { User } = require('../models');

const {
  AWS_COGNITO_POOL_ID,
  AWS_REGION,
  AWS_COGNITO_TOKEN_ID,
  AWS_COGNITO_TOKEN_EXPIRATION_TIME,
} = envData;

const cognitoExpress = new CognitoExpress({
  region: AWS_REGION,
  cognitoUserPoolId: AWS_COGNITO_POOL_ID,
  tokenUse: AWS_COGNITO_TOKEN_ID,
  tokenExpiration: parseInt(AWS_COGNITO_TOKEN_EXPIRATION_TIME, 10), // Up to default expiration of 1 hour (3600000 ms)
});

const middleware = async (req, res, next) => {
  logger.info(req.headers.cookie);
  if (req.headers.cookie) {
    const cookies = req.headers.cookie.split('; ');
    req.cookies = {};
    cookies.forEach((cookie) => {
      const [name, value] = cookie.split('=');
      if (name === 'authorization') {
        req.cookies.authorization = value;
      }
      if (name === 'refreshtoken') {
        req.cookies.refreshtoken = value;
      }
      if (name === 'platform') {
        req.cookies.platform = value;
      }
    });

    const { authorization, platform, refreshtoken } = req.cookies;
    logger.info(req.cookies);
    let authToken;
    if (
      !authorization ||
      !refreshtoken ||
      !PlatformType.getList().includes(+platform)
    ) {
      logger.error(
        `Error occurred in authorize :: ${req.t('ID_OR_REFRESH_TOKEN_EMPTY')}`
      );
      return res.status(req.t('UNAUTHORIZED_ERROR')).send({
        code: req.t('UNAUTHORIZED_ERROR'),
        message: req.t('ID_OR_REFRESH_TOKEN_EMPTY'),
      });
    }
    if (authorization.startsWith('Bearer')) {
      authToken = authorization.substring(7, authorization.length);
    } else {
      authToken = authorization;
    }
    const decodedJwt = jwt.decode(authToken.trim(), {
      complete: true,
    });

    try {
      const response = await cognitoExpress.validate(authToken);
      req.user = response;
      await User.update(
        {
          last_active_time: new Date(),
          cognito_meta_data: JSON.stringify(response),
        },
        {
          where: {
            cognito_uid: response.sub,
          },
        }
      );
      next();
    } catch (error) {
      req.user = undefined;
      logger.error('Error occurred in Token Authentication ::');
      logger.error(error.stack);
      if (error.name === req.t('TOKENEXPIRED_ERROR')) {
        try {
          const { sub } = decodedJwt.payload;
          const renewedTokens = await Cognito.renewToken(refreshtoken, sub);
          if (renewedTokens && renewedTokens.access_token) {
            return res.status(req.t('UNAUTHORIZED_ERROR')).send({
              data: { tokens: renewedTokens },
              message: req.t('TOKENEXPIRED'),
              code: req.t('UNAUTHORIZED_ERROR'),
            });
          }
          return res.status(req.t('UNAUTHORIZED_ERROR')).send({
            code: req.t('UNAUTHORIZED_ERROR'),
            message: renewedTokens.message,
            customErrorCode: renewedTokens.code,
          });
        } catch (err) {
          logger.error('Error occurred in Renew Token ::');
          logger.error(err.stack);
        }
      }

      return res.status(req.t('UNAUTHORIZED_ERROR')).send({
        code: req.t('UNAUTHORIZED_ERROR'),
        message: req.t('UNAUTHORIZED'),
        customErrorCode: req.t('TOKENEXPIRED_ERROR'),
      });
    }
  } else {
    logger.error(
      `Error occurred in authorize :: ${req.t('ID_OR_REFRESH_TOKEN_EMPTY')}`
    );
    return res.status(req.t('UNAUTHORIZED_ERROR')).send({
      code: req.t('UNAUTHORIZED_ERROR'),
      message: req.t('ID_OR_REFRESH_TOKEN_EMPTY'),
    });
  }
};

module.exports = middleware;
