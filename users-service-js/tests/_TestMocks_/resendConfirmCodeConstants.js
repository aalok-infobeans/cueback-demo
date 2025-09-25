// ***************Joi validation input data set start here ********************

const resendConfirmCodeDataSetOne = {};
const resendConfirmCodeDataSetTwo = {
  email: '',
};
const resendConfirmCodeDataSetThree = {
  email: 111,
};
const resendConfirmCodeDataSetFour = {
  email: 'madhav.com',
};

const resendConfirmCodeRequiredValidation = 'email is required';
const resendConfirmCodeEmptyValidation = 'email is not allowed to be empty';
const resendConfirmCodeStringValidation = 'email must be a string';
const resendConfirmCodeEmailValidation = 'email must be a valid email';

module.exports = {
  resendConfirmCodeDataSetOne,
  resendConfirmCodeDataSetTwo,
  resendConfirmCodeDataSetThree,
  resendConfirmCodeDataSetFour,
  resendConfirmCodeRequiredValidation,
  resendConfirmCodeEmptyValidation,
  resendConfirmCodeStringValidation,
  resendConfirmCodeEmailValidation,
};
