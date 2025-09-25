// ***************Joi validation input data set start here ********************

// Joi validation for add friend in circle

const friendInCircleDataSetOne = {
  friendID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendInCircleDataSetTwo = {
  friendCircleID: 'number',
  friendID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendInCircleDataSetThree = {
  friendCircleID: -1,
  friendID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendInCircleDataSetFour = {
  friendCircleID: 1,
  friendID: '',
};
const friendInCircleDataSetFive = {
  friendCircleID: 1,
  friendID: 111,
};
const friendInCircleDataSetSix = {
  friendCircleID: 1,
  friendID: 'c56a4180-65aa',
};

const friendInCircleIDEmptyValidation = 'friendCircleID is required';
const friendInCircleIDNumberValidation = 'friendCircleID must be a number';
const friendInCircleIDNegativeValidation =
  'friendCircleID must be a positive number';
const friendInCircleFriendIDEmptyValidation =
  'friendID is not allowed to be empty';
const friendInCircleFriendIDStringValidation = 'friendID must be a string';
const friendInCircleFriendIDValidation = 'friendID must be a valid GUID';

module.exports = {
  friendInCircleDataSetOne,
  friendInCircleDataSetTwo,
  friendInCircleDataSetThree,
  friendInCircleDataSetFour,
  friendInCircleDataSetFive,
  friendInCircleDataSetSix,
  friendInCircleIDEmptyValidation,
  friendInCircleIDNumberValidation,
  friendInCircleIDNegativeValidation,
  friendInCircleFriendIDEmptyValidation,
  friendInCircleFriendIDStringValidation,
  friendInCircleFriendIDValidation,
};
