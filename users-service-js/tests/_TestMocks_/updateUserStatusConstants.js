// ***************Joi validation input data set start here ********************

// Joi validation

const updateUserStatusDataSetOne = {};
const updateUserStatusDataSetTwo = {
  email: '',
};
const updateUserStatusDataSetThree = {
  email: 111,
};
const updateUserStatusDataSetFour = {
  email: 'madhav.com',
};

const updateUserStatusRequiredValidation = 'email is required';
const updateUserStatusEmptyValidation = 'email is not allowed to be empty';
const updateUserStatusStringValidation = 'email must be a string';
const updateUserStatusEmailValidation = 'email must be a valid email';

module.exports = {
  updateUserStatusDataSetOne,
  updateUserStatusDataSetTwo,
  updateUserStatusDataSetThree,
  updateUserStatusDataSetFour,
  updateUserStatusRequiredValidation,
  updateUserStatusEmptyValidation,
  updateUserStatusStringValidation,
  updateUserStatusEmailValidation,
};
