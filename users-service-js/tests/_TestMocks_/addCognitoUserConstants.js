// Joi validation

const addCognitoUserDataSetTwo = {};
const addCognitoUserDataSetThree = {
  jwtToken: '',
};

const addCognitoUserRequiredstatusValidation = 'jwtToken is required';
const addCognitoUserEmptystatusValidation =
  'jwtToken is not allowed to be empty';

module.exports = {
  addCognitoUserDataSetTwo,
  addCognitoUserDataSetThree,
  addCognitoUserRequiredstatusValidation,
  addCognitoUserEmptystatusValidation,
};
