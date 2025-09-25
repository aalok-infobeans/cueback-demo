// Joi validation for change password

const changePasswordDataSetOne = {};
const changePasswordDataSetTwo = {
  email: '',
};
const changePasswordDataSetThree = {
  email: 111,
};
const changePasswordDataSetFour = {
  email: 'madhav.com',
};
const changePasswordDataSetFive = {
  email: 'madhav.singh@infobeans.com',
  newPassword: 'Madhav@1234',
};
const changePasswordDataSetSix = {
  email: 'madhav.singh@infobeans.com',
  password: 'Madhav@1234',
};
const changePasswordDataSetSeven = {
  email: 'madhav.singh@infobeans.com',
  password: '',
  newPassword: 'Madhav@1234',
};
const changePasswordDataSetEight = {
  email: 'madhav.singh@infobeans.com',
  password: 'Madhav@1234',
  newPassword: '',
};
const changePasswordDataSetNine = {
  email: 'madhav.singh@infobeans.com',
  password: 111,
  newPassword: 'Madhav@1234',
};
const changePasswordDataSetTen = {
  email: 'madhav.singh@infobeans.com',
  password: 'Madhav@1234',
  newPassword: 111,
};

const changePasswordRequiredEmailValidation = 'email is required';
const changePasswordEmptyEmailValidation = 'email is not allowed to be empty';
const changePasswordStringEmailValidation = 'email must be a string';
const changePasswordEmailValidation = 'email must be a valid email';
const changePasswordRequiredPasswordValidation = 'password is required';
const changePasswordEmptyPasswordValidation =
  'password is not allowed to be empty';
const changePasswordRequirednewPasswordValidation = 'newPassword is required';
const changePasswordEmptynewPasswordValidation =
  'newPassword is not allowed to be empty';
const changePasswordStringPasswordValidation = 'password must be a string';
const changePasswordStringnewPassowordValidation =
  'newPassword must be a string';

module.exports = {
  changePasswordDataSetOne,
  changePasswordDataSetTwo,
  changePasswordDataSetThree,
  changePasswordDataSetFour,
  changePasswordDataSetFive,
  changePasswordDataSetSix,
  changePasswordDataSetSeven,
  changePasswordDataSetEight,
  changePasswordDataSetNine,
  changePasswordDataSetTen,
  changePasswordRequiredEmailValidation,
  changePasswordEmptyEmailValidation,
  changePasswordStringEmailValidation,
  changePasswordEmailValidation,
  changePasswordRequiredPasswordValidation,
  changePasswordRequirednewPasswordValidation,
  changePasswordEmptyPasswordValidation,
  changePasswordEmptynewPasswordValidation,
  changePasswordStringPasswordValidation,
  changePasswordStringnewPassowordValidation,
};
