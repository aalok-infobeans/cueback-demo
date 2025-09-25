// ***************Joi validation input data set start here ********************

// Joi validation for approve decline friends

const friendsDataSetOne = {
  requesterID: '',

  isApproved: 2,
};
const friendsDataSetTwo = {
  requesterID: 111,

  isApproved: 2,
};
const friendsDataSetThree = {
  requesterID: 'c56a4180-65aa',

  isApproved: 2,
};
const friendsDataSetFour = {
  requesterID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',

  isApproved: 2,
};
const friendsDataSetFive = {
  requesterID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',

  isApproved: 2,
};
const friendsDataSetSix = {
  requesterID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',

  isApproved: 2,
};

const friendsDataSetSeven = {
  requesterID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',

  isApproved: 4,
};

const friendsRequesterEmptyValidation =
  'requesterID is not allowed to be empty';
const friendsRequesterStringValidation = 'requesterID must be a string';
const friendsRequesterCreatorValidation = 'requesterID must be a valid GUID';
const friendsRequesteeEmptyValidation =
  'requesteeID is not allowed to be empty';
const friendsRequesteeStringValidation = 'requesteeID must be a string';
const friendsRequesteeCreatorValidation = 'requesteeID must be a valid GUID';
const friendsRequestNumberValidation = 'isApproved must be one of [1, 2, 3]';
const mappedUtils = {
  requesterID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',

  isApproved: 2,
};

const mappedResponse = {
  is_approved: 2,
};
const validateResponse = 'Requester and requestee cannot be same';
module.exports = {
  friendsDataSetOne,
  friendsDataSetTwo,
  friendsDataSetThree,
  friendsDataSetFour,
  friendsDataSetFive,
  friendsDataSetSix,
  friendsDataSetSeven,
  friendsRequesterEmptyValidation,
  friendsRequesterStringValidation,
  friendsRequesterCreatorValidation,
  friendsRequesteeEmptyValidation,
  friendsRequesteeStringValidation,
  friendsRequesteeCreatorValidation,
  friendsRequestNumberValidation,
  mappedUtils,
  mappedResponse,
  validateResponse,
};
