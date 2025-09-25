const {
  friendCircleDataSetOne,
  friendCircleDataSetTwo,
  friendCircleDataSetThree,
  friendCircleRequiredValidation,
  friendCircleEmptyValidation,
  friendCircleStringValidation,
} = require('../../../_TestMocks_/friendCircleConstants');
const joiSchemas = require('../../../../api/v1/users/friendcircle/joiSchemas');

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for friend circle', () => {
  test('through an error when circleName field is not provided', () => {
    const result = validateData(
      joiSchemas.FriendCircleSchema,
      friendCircleDataSetOne
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendCircleRequiredValidation).toContain(joiValidationResult);
  });
  test('through an error when circleName value is empty', () => {
    const result = validateData(
      joiSchemas.FriendCircleSchema,
      friendCircleDataSetTwo
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendCircleEmptyValidation).toContain(joiValidationResult);
  });
  test('through an error when circleName is not string', () => {
    const result = validateData(
      joiSchemas.FriendCircleSchema,
      friendCircleDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(friendCircleStringValidation).toContain(joiValidationResult);
  });
});
