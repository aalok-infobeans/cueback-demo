// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  userChangePasswordRequestObject,
  commonHeaders,
} = require('../../../_TestMocks_/AuthenticationService');

const apiEndPoint = '/api/v1/users/authentication/change-password';
const userChangePasswordSuccessResponse = {
  data: 'SUCCESS',
  message: 'User Password Changed successfully',
  code: 200,
};

const userNotExists = {
  code: 400,
  message: 'Incorrect username or password.',
  customErrorCode: 'NotAuthorizedException',
};

const invalidCognitoClientID = {
  code: 400,
  message: expect.any(String),
  customErrorCode: 'ResourceNotFoundException',
};

const userNotFound = {
  code: 400,
  message: expect.any(String),
  customErrorCode: 'UserNotFoundException',
};

const validationErrors = [
  'email is required',
  'email is not allowed to be empty',
  'email must be a string',
  'email must be a valid email',
  'password is required',
  'password is not allowed to be empty',
  'password must be a string',
  'newPassword is required',
  'newPassword is not allowed to be empty',
  'newPassword must be a string',
];
describe('Authentications ChangePasswordUseCase Endpoint', () => {
  it('should change user password', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(userChangePasswordRequestObject);
    expect(res.body).toMatchObject(userChangePasswordSuccessResponse);
  });

  it('should fail when Incorrect username or password', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(userChangePasswordRequestObject);
    expect(res.body).toMatchObject(userNotExists);
  });

  it('should fail when user not found', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(userChangePasswordRequestObject);
    expect(res.body).toMatchObject(userNotFound);
  });

  it('should fail when congnito pass invalid user pool client', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(userChangePasswordRequestObject);
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });

  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(userChangePasswordRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
});
