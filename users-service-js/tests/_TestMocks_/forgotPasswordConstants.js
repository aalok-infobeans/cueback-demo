// ***************Joi validation input data set start here ********************

// Joi validation for forgot password

const forgotPasswordDataSetOne = {};
const forgotPasswordDataSetTwo = {
  email: '',
};
const forgotPasswordDataSetThree = {
  email: 111,
};
const forgotPasswordDataSetFour = {
  email: 'madhav.com',
};

const forgotPasswordRequiredValidation = 'email is required';
const forgotPasswordEmptyValidation = 'email is not allowed to be empty';
const forgotPasswordStringValidation = 'email must be a string';
const forgotPasswordEmailValidation = 'email must be a valid email';

module.exports = {
  forgotPasswordDataSetOne,
  forgotPasswordDataSetTwo,
  forgotPasswordDataSetThree,
  forgotPasswordDataSetFour,
  forgotPasswordRequiredValidation,
  forgotPasswordEmptyValidation,
  forgotPasswordStringValidation,
  forgotPasswordEmailValidation,
};
