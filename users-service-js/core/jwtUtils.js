const jwt = require('jsonwebtoken');
const { envData } = require('../config/config');

const { JWT_SECRET_CODE, TOKEN_EXPIRE_TIME } = envData;

// Token expires in seven day
const generateUnsubscribeToken = (userID) => {
  return jwt.sign({ userID }, JWT_SECRET_CODE, {
    algorithm: 'HS256',
    expiresIn: TOKEN_EXPIRE_TIME,
  });
};

module.exports = { generateUnsubscribeToken };
