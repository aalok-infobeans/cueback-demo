// ***************Joi validation input data set start here ********************

// Joi validation for friends

const friendsDataSetTwo = {
  requesteeID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendsDataSetThree = {
  requesterID: 111,
  requesteeID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendsDataSetFour = {
  requesterID: 'c56a4180-65aa',
  requesteeID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendsDataSetSix = {
  requesterID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
  requesteeID: '',
};
const friendsDataSetSeven = {
  requesterID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
  requesteeID: 111,
};
const friendsDataSetEight = {
  requesterID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
  requesteeID: 'c56a4180-65aa',
};
const friendsDataSetNine = {
  requesterID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
  requesteeID: 'c56a4180-65aa-42ec-a945-5fd21dec0566',
};
const friendsRequesterEmptyValidation =
  'requesterID is not allowed to be empty';
const friendsRequesterStringValidation = 'requesterID must be a string';
const friendsRequesterCreatorValidation = 'requesterID must be a valid GUID';
const friendsRequesteeEmptyValidation =
  'requesteeID is not allowed to be empty';
const friendsRequesteeStringValidation = 'requesteeID must be a string';
const friendsRequesteeCreatorValidation = 'requesteeID must be a valid GUID';

module.exports = {
  friendsDataSetTwo,
  friendsDataSetThree,
  friendsDataSetFour,
  friendsDataSetSix,
  friendsDataSetSeven,
  friendsDataSetEight,
  friendsDataSetNine,
  friendsRequesterEmptyValidation,
  friendsRequesterStringValidation,
  friendsRequesterCreatorValidation,
  friendsRequesteeEmptyValidation,
  friendsRequesteeStringValidation,
  friendsRequesteeCreatorValidation,
};
