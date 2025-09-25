// ***************Joi validation input data set start here ********************

// Joi validation for friend circle

const friendCircleDataSetOne = {
  creatorUid: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendCircleDataSetTwo = {
  circleName: '',
  creatorUid: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendCircleDataSetThree = {
  circleName: 111,
  creatorUid: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendCircleDataSetFour = {
  circleName: 'Company',
  creatorUid: 'c56a4180',
};

const friendCircleRequiredValidation = 'circleName is required';
const friendCircleEmptyValidation = 'circleName is not allowed to be empty';
const friendCircleStringValidation = 'circleName must be a string';
const friendCircleCreatorValidation = 'creatorUid must be a valid GUID';

module.exports = {
  friendCircleDataSetOne,
  friendCircleDataSetTwo,
  friendCircleDataSetThree,
  friendCircleDataSetFour,
  friendCircleRequiredValidation,
  friendCircleEmptyValidation,
  friendCircleStringValidation,
  friendCircleCreatorValidation,
};
