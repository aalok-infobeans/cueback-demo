const jwt = require('jsonwebtoken');
const { getAuth } = require('@clerk/express');
const CognitoExpress = require('../services/cognito/CognitoExpress');
const PlatformType = require('../common/enumerations/PlatformType');
const AppType = require('../common/enumerations/AppType');
const Cognito = require('../services/cognito/CognitoAuthControls');
const logger = require('../core/logger');
const { envData } = require('../config/config');
const { User } = require('../models');

const {
  AWS_COGNITO_POOL_ID,
  AWS_REGION,
  AWS_COGNITO_TOKEN_ID,
  AWS_COGNITO_TOKEN_EXPIRATION_TIME,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
} = envData;

const cognitoExpress = new CognitoExpress({
  region: AWS_REGION,
  cognitoUserPoolId: AWS_COGNITO_POOL_ID,
  tokenUse: AWS_COGNITO_TOKEN_ID,
  tokenExpiration: parseInt(AWS_COGNITO_TOKEN_EXPIRATION_TIME, 10), // Up to default expiration of 1 hour (3600000 ms)
});

const middleware = async (req, res, next) => {
  const { authorization, platform, refreshtoken, apptype } = req.headers;
  if (apptype == AppType.MicroService) {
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

  const clerkAuth = getAuth(req);

  const clerkCogId = clerkAuth?.sessionClaims?.userId;

  let authToken;
  if (
    (!authorization ||
      !refreshtoken ||
      !PlatformType.getList().includes(+platform)) &&
    !clerkCogId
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

  logger.log(`CLERK LOG  ${JSON.stringify({ clerkCogId, clerkAuth })}`);

  try {
    if (!clerkCogId) {
      const response = await cognitoExpress.validate(authToken);

      req.user = response;
    } else {
      req.user = { sub: clerkCogId };
    }

    await User.update(
      {
        last_active_time: new Date(),
        cognito_meta_data: JSON.stringify(req.user),
      },
      {
        where: {
          cognito_uid: req.user.sub,
        },
      }
    );

    next();
  } catch (error) {
    req.user = undefined;
    logger.error('Error occurred in Token Authentication ::');
    logger.error(error.stack);
    if (error.name === req.t('TOKEN_EXPIRED_ERROR')) {
      try {
        const { sub } = decodedJwt.payload;
        const renewedTokens = await Cognito.renewToken(refreshtoken, sub);
        if (renewedTokens && renewedTokens.access_token) {
          return res.status(req.t('UNAUTHORIZED_ERROR')).send({
            data: { tokens: renewedTokens },
            message: req.t('TOKEN_EXPIRED'),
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
      customErrorCode: req.t('TOKEN_EXPIRED_ERROR'),
    });
  }
  return null;
};

module.exports = middleware;
