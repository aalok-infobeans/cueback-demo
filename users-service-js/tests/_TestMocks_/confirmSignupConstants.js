// Joi validation

const confirmSignupDataSetOne = {};
const confirmSignupDataSetTwo = {
  email: '',
};
const confirmSignupDataSetThree = {
  email: 111,
};
const confirmSignupDataSetFour = {
  email: 'madhav.com',
};

const confirmSignupDataSetFive = {
  email: 'madhav.singh@infobeans.com',
};
const confirmSignupDataSetSix = {
  email: 'madhav.singh@infobeans.com',
  code: '',
};
const confirmSignupDataSetSeven = {
  email: 'madhav.singh@infobeans.com',
  code: 111,
};

const confirmSignupRequiredEmailValidation = 'email is required';
const confirmSignupEmptyEmailValidation = 'email is not allowed to be empty';
const confirmSignupStringEmailValidation = 'email must be a string';
const confirmSignupEmailValidation = 'email must be a valid email';
const confirmSignupRequiredcodeValidation = 'code is required';
const confirmSignupEmptycodeValidation = 'code is not allowed to be empty';
const confirmSignupStringcodeValidation = 'code must be a string';

module.exports = {
  confirmSignupDataSetOne,
  confirmSignupDataSetTwo,
  confirmSignupDataSetThree,
  confirmSignupDataSetFour,
  confirmSignupDataSetFive,
  confirmSignupDataSetSix,
  confirmSignupDataSetSeven,
  confirmSignupRequiredEmailValidation,
  confirmSignupEmptyEmailValidation,
  confirmSignupStringEmailValidation,
  confirmSignupEmailValidation,
  confirmSignupRequiredcodeValidation,
  confirmSignupEmptycodeValidation,
  confirmSignupStringcodeValidation,
};
