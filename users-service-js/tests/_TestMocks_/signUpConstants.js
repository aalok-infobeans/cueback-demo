// Joi validation for sign up

const signUpDataSetOne = {
  password: 'Infobeans@2383',
  firstName: 'Madhav',
  lastName: 'Singh',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetTwo = {
  email: '',
  password: 'Infobeans@2383',
  firstName: 'Madhav',
  lastName: 'Singh',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetThree = {
  email: 111,
  password: 'Infobeans@2383',
  firstName: 'Madhav',
  lastName: 'Singh',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetFour = {
  email: 'madhav.com',
  password: 'Infobeans@2383',
  firstName: 'Madhav',
  lastName: 'Singh',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetFive = {
  email: 'madhav.singh@infobeans.com',
  firstName: 'Madhav',
  lastName: 'Singh',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetSix = {
  email: 'madhav.singh@infobeans.com',
  password: '',
  firstName: 'Madhav',
  lastName: 'Singh',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetSeven = {
  email: 'madhav.singh@infobeans.com',
  password: 111,
  firstName: 'Madhav',
  lastName: 'Singh',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetNine = {
  email: 'madhav.singh@infobeans.com',
  password: 'Infobeans@2383',
  firstName: '',
  lastName: 'Singh',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetTen = {
  email: 'madhav.singh@infobeans.com',
  password: 'Infobeans@2383',
  firstName: 111,
  lastName: 'Singh',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetTwelve = {
  email: 'madhav.singh@infobeans.com',
  password: 'Infobeans@2383',
  firstName: 'Madhav',
  lastName: '',
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetThirteen = {
  email: 'madhav.singh@infobeans.com',
  password: 'Infobeans@2383',
  firstName: 'Madhav',
  lastName: 111,
  birthYear: '1996',
  authRedirectURL: 'http://locahost:8000/accounts',
};
const signUpDataSetFifteen = {
  email: 'madhav.singh@infobeans.com',
  password: 'Infobeans@2383',
  firstName: 'Madhav',
  lastName: 'Singh',
  birthYear: '',
  authRedirectURL: 'http://locahost:8000/accounts',
};

const signUpRequiredEmailValidation = 'email is required';
const signUpEmptyEmailValidation = 'email is not allowed to be empty';
const signUpStringEmailValidation = 'email must be a string';
const signUpEmailValidation = 'email must be a valid email';
const signUpRequiredPasswordValidation = 'password is required';
const signUpEmptyPasswordValidation = 'password is not allowed to be empty';
const signUpStringPasswordValidation = 'password must be a string';
const signUpEmptyfirstNameValidation = 'firstName is not allowed to be empty';
const signUpStringfirstNameValidation = 'firstName must be a string';
const signUpEmptylastNameValidation = 'lastName is not allowed to be empty';
const signUpStringlastNameValidation = 'lastName must be a string';
const signUpEmptybirthYearValidation = 'birthYear must be a number';
const signUpStringbirthYearValidation = 'birthYear is not allowed ';

module.exports = {
  signUpDataSetOne,
  signUpDataSetTwo,
  signUpDataSetThree,
  signUpDataSetFour,
  signUpDataSetFive,
  signUpDataSetSix,
  signUpDataSetSeven,
  signUpDataSetNine,
  signUpDataSetTen,
  signUpDataSetTwelve,
  signUpDataSetThirteen,
  signUpDataSetFifteen,
  signUpRequiredEmailValidation,
  signUpEmptyEmailValidation,
  signUpStringEmailValidation,
  signUpEmailValidation,
  signUpRequiredPasswordValidation,
  signUpEmptyPasswordValidation,
  signUpStringPasswordValidation,
  signUpEmptyfirstNameValidation,
  signUpStringfirstNameValidation,
  signUpEmptylastNameValidation,
  signUpStringlastNameValidation,
  signUpEmptybirthYearValidation,
  signUpStringbirthYearValidation,
};
