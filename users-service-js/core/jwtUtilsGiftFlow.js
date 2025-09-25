const jwt = require('jsonwebtoken');
const { envData } = require('../config/config');

const { JWT_SECRET_CODE_GIFT_FLOW, TOKEN_EXPIRE_TIME_GIFT_FLOW } = envData;

// Token expires in ONE day
const generateUnsubscribeTokenGiftFlow = (giftId) => {
  return jwt.sign({ giftId }, JWT_SECRET_CODE_GIFT_FLOW, {
    algorithm: 'HS256',
    expiresIn: TOKEN_EXPIRE_TIME_GIFT_FLOW,
  });
};

module.exports = { generateUnsubscribeTokenGiftFlow };
