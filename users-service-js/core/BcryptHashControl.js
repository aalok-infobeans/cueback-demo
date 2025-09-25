const bcrypt = require('bcrypt');
const HttpError = require('standard-http-error');

const hashPassword = async (password) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
  } catch (error) {
    throw new HttpError(500, 'InternalServerError');
  }
};

module.exports = {
  hashPassword,
};
