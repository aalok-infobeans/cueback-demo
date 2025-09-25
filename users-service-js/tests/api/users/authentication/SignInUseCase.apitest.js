// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  userSignInRequestObject,
  commonHeaders,
} = require('../../../_TestMocks_/AuthenticationService');

const apiEndPoint = '/api/v1/users/authentication/authenticate';
const userSugnInSuccessResponse = {
  data: {
    token: {
      accessToken: expect.any(String),
      idToken: expect.any(String),
      refreshToken: expect.any(String),
    },
    email: userSignInRequestObject.email,
    exp: expect.any(Number),
    uid: expect.any(String),
    auth_time: expect.any(Number),
    token_use: 'id',
  },
  message: 'User signed in successfully',
  code: 200,
};

const invalidCognitoClientID = {
  code: 400,
  message: expect.any(String),
  customErrorCode: 'ResourceNotFoundException',
};

const notAuthorized = {
  code: 400,
  message: 'Incorrect username or password.',
  customErrorCode: 'NotAuthorizedException',
};

const attemptLimitExceed = {
  code: 400,
  message: 'Password attempts exceeded',
  customErrorCode: 'NotAuthorizedException',
};
const validationErrors = [
  'email is required',
  'email is not allowed to be empty',
  'email must be a string',
  'email must be a valid email',
  'password is required',
  'password is not allowed to be empty',
  'password must be a string',
];

describe('Authentications SignInUseCase Endpoint', () => {
  it('should be able to signIn on the cognito user pool', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignInRequestObject);
    expect(res.body).toMatchObject(userSugnInSuccessResponse);
  });

  it('should fail when pass invalid user name or password', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignInRequestObject);
    expect(res.body).toMatchObject(notAuthorized);
  });
  it('should fail when Password attempts limit exceeds from 5', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignInRequestObject);
    expect(res.body).toMatchObject(attemptLimitExceed);
  });
  it('should fail when pass invalid user pool client details', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignInRequestObject);
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });

  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignInRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
});
