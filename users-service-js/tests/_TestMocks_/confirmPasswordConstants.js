// Joi validation

const confirmPasswordDataSetOne = {};
const confirmPasswordDataSetTwo = {
  email: '',
};
const confirmPasswordDataSetThree = {
  email: 111,
};
const confirmPasswordDataSetFour = {
  email: 'madhav.com',
};
const confirmPasswordDataSetFive = {
  email: 'madhav.singh@infobeans.com',
  newPassword: 'Madhav@1234',
};
const confirmPasswordDataSetSix = {
  email: 'madhav.singh@infobeans.com',
  verificationCode: 1234,
};
const confirmPasswordDataSetSeven = {
  email: 'madhav.singh@infobeans.com',
  verificationCode: 'Madhav@1234',
  newPassword: 'Madhav@1234',
};
const confirmPasswordDataSetEight = {
  email: 'madhav.singh@infobeans.com',
  verificationCode: 1234,
  newPassword: '',
};
const confirmPasswordDataSetNine = {
  email: 'madhav.singh@infobeans.com',
  verificationCode: 111,
  newPassword: 'Madhav@1234',
};
const confirmPasswordDataSetTen = {
  email: 'madhav.singh@infobeans.com',
  verificationCode: 1234,
  newPassword: 111,
};

const confirmPasswordRequiredEmailValidation = 'email is required';
const confirmPasswordEmptyEmailValidation = 'email is not allowed to be empty';
const confirmPasswordStringEmailValidation = 'email must be a string';
const confirmPasswordEmailValidation = 'email must be a valid email';
const confirmPasswordRequiredverificationCodeValidation =
  'verificationCode is required';
const confirmPasswordEmptyverificationCodeValidation =
  'verificationCode must be a number';
const confirmPasswordRequirednewPasswordValidation = 'newPassword is required';
const confirmPasswordEmptynewPasswordValidation =
  'newPassword is not allowed to be empty';
const confirmPasswordStringverificationCodeValidation =
  'linkExpirationTime is required';
const confirmPasswordStringnewPassowordValidation =
  'newPassword must be a string';

module.exports = {
  confirmPasswordDataSetOne,
  confirmPasswordDataSetTwo,
  confirmPasswordDataSetThree,
  confirmPasswordDataSetFour,
  confirmPasswordDataSetFive,
  confirmPasswordDataSetSix,
  confirmPasswordDataSetSeven,
  confirmPasswordDataSetEight,
  confirmPasswordDataSetNine,
  confirmPasswordDataSetTen,
  confirmPasswordRequiredEmailValidation,
  confirmPasswordEmptyEmailValidation,
  confirmPasswordStringEmailValidation,
  confirmPasswordEmailValidation,
  confirmPasswordRequiredverificationCodeValidation,
  confirmPasswordRequirednewPasswordValidation,
  confirmPasswordEmptyverificationCodeValidation,
  confirmPasswordEmptynewPasswordValidation,
  confirmPasswordStringverificationCodeValidation,
  confirmPasswordStringnewPassowordValidation,
};
