const {
  friendsDataSetOne,
  friendsDataSetTwo,
  friendsDataSetThree,
  friendsDataSetSeven,
  friendsRequesterEmptyValidation,
  friendsRequesterStringValidation,
  friendsRequesterCreatorValidation,
  friendsRequestNumberValidation,
} = require('../../../_TestMocks_/approveDeclineFriendConstants');
const joiSchemas = require('../../../../api/v1/users/friends/joiSchemas');

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for friends', () => {
  test('through an error when Requester value is empty', () => {
    const result = validateData(
      joiSchemas.ApproveDeclineFriendRequestSchema,
      friendsDataSetOne
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendsRequesterEmptyValidation).toContain(joiValidationResult);
  });
  test('through an error when Requester is not string', () => {
    const result = validateData(
      joiSchemas.ApproveDeclineFriendRequestSchema,
      friendsDataSetTwo
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendsRequesterStringValidation).toContain(joiValidationResult);
  });
  test('through an error when Requester is not a valid GUID', () => {
    const result = validateData(
      joiSchemas.ApproveDeclineFriendRequestSchema,
      friendsDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendsRequesterCreatorValidation).toContain(joiValidationResult);
  });
  test('through an error when isApproved value is not either 1,2,3', () => {
    const result = validateData(
      joiSchemas.ApproveDeclineFriendRequestSchema,
      friendsDataSetSeven
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendsRequestNumberValidation).toContain(joiValidationResult);
  });
});
