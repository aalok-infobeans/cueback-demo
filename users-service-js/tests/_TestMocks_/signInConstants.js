// Joi validation for sign-in

const signInDataSetOne = {};
const signInDataSetTwo = {
  email: '',
};
const signInDataSetThree = {
  email: 111,
};
const signInDataSetFour = {
  email: 'madhav.com',
};
const signInDataSetFive = {
  email: 'madhav.singh@infobeans.com',
};
const signInDataSetSix = {
  email: 'madhav.singh@infobeans.com',
  password: '',
};
const signInDataSetSeven = {
  email: 'madhav.singh@infobeans.com',
  password: 111,
};

const signInRequiredEmailValidation = 'email is required';
const signInEmptyEmailValidation = 'email is not allowed to be empty';
const signInStringEmailValidation = 'email must be a string';
const signInEmailValidation = 'email must be a valid email';
const signInRequiredPasswordValidation = 'password is required';
const signInEmptyPasswordValidation = 'password is not allowed to be empty';
const signInStringPasswordValidation = 'password must be a string';

module.exports = {
  signInDataSetOne,
  signInDataSetTwo,
  signInDataSetThree,
  signInDataSetFour,
  signInDataSetFive,
  signInDataSetSix,
  signInDataSetSeven,
  signInRequiredEmailValidation,
  signInEmptyEmailValidation,
  signInStringEmailValidation,
  signInEmailValidation,
  signInRequiredPasswordValidation,
  signInEmptyPasswordValidation,
  signInStringPasswordValidation,
};
