const {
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
} = require('../../../_TestMocks_/friendInCircleConstants');
const joiSchemas = require('../../../../api/v1/users/friendcircle/joiSchemas');

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for add friend in circle', () => {
  test('through an error when friendCircleID value is empty', () => {
    const result = validateData(
      joiSchemas.AddFriendIntoCircleSchema,
      friendInCircleDataSetOne
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendInCircleIDEmptyValidation).toContain(joiValidationResult);
  });
  test('through an error when friendCircleID is not a number', () => {
    const result = validateData(
      joiSchemas.AddFriendIntoCircleSchema,
      friendInCircleDataSetTwo
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendInCircleIDNumberValidation).toContain(joiValidationResult);
  });
  test('through an error when friendCircleID is not a postive number', () => {
    const result = validateData(
      joiSchemas.AddFriendIntoCircleSchema,
      friendInCircleDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendInCircleIDNegativeValidation).toContain(joiValidationResult);
  });
  test('through an error when friendID value is empty', () => {
    const result = validateData(
      joiSchemas.AddFriendIntoCircleSchema,
      friendInCircleDataSetFour
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendInCircleFriendIDEmptyValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when friendID is not string', () => {
    const result = validateData(
      joiSchemas.AddFriendIntoCircleSchema,
      friendInCircleDataSetFive
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendInCircleFriendIDStringValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when friendID is not a valid GUID', () => {
    const result = validateData(
      joiSchemas.AddFriendIntoCircleSchema,
      friendInCircleDataSetSix
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendInCircleFriendIDValidation).toContain(joiValidationResult);
  });
});
