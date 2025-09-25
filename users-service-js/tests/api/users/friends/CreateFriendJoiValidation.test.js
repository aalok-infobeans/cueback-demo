const {
  friendsDataSetSix,
  friendsDataSetSeven,
  friendsDataSetEight,
  friendsRequesteeEmptyValidation,
  friendsRequesteeStringValidation,
  friendsRequesteeCreatorValidation,
} = require('../../../_TestMocks_/createFriendConstants');
const joiSchemas = require('../../../../api/v1/users/friends/joiSchemas');

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for friends', () => {
  test('through an error when Requestee value is empty', () => {
    const result = validateData(
      joiSchemas.CreateFriendsSchema,
      friendsDataSetSix
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendsRequesteeEmptyValidation).toContain(joiValidationResult);
  });
  test('through an error when Requestee is not string', () => {
    const result = validateData(
      joiSchemas.CreateFriendsSchema,
      friendsDataSetSeven
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendsRequesteeStringValidation).toContain(joiValidationResult);
  });
  test('through an error when Requestee is not a valid GUID', () => {
    const result = validateData(
      joiSchemas.CreateFriendsSchema,
      friendsDataSetEight
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendsRequesteeCreatorValidation).toContain(joiValidationResult);
  });
});
