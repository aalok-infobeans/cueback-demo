// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  addCognitoUserRequestObject,
  commonHeaders,
} = require('../../../_TestMocks_/AuthenticationService');

const apiEndPoint = '/api/v1/users/authentication/add-cognito-user';
const addCognitoUserSuccessResponse = {
  message: 'Cognito user added to database successfully',
  code: 200,
};

const validationErrors = [
  'primaryEmail is required',
  'primaryEmail is not allowed to be empty',
  'primaryEmail must be a string',
  'primaryEmail must be a valid email',
  'cognitoUid is required',
  'cognitoUid is not allowed to be empty',
  'cognitoUid must be a valid uuid of type string',
  'cognitoUid must be unique',
  'status is required',
  'status is not allowed to be empty',
  'status must be a string',
  'firstName is required',
  'firstName is not allowed to be empty',
  'firstName must be a string',
  'lastName is required',
  'lastName is not allowed to be empty',
  'lastName must be a string',
];

describe('Authentications AddCognitoUserUseCase Endpoint', () => {
  it('should be able to store data into database', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(addCognitoUserRequestObject);
    expect(res.body).toMatchObject(addCognitoUserSuccessResponse);
  });

  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(addCognitoUserRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
});
