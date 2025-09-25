// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  confirmPasswordRequestObject,
  commonHeaders,
} = require('../../../_TestMocks_/AuthenticationService');

const apiEndPoint = '/api/v1/users/authentication/confirm-password';
const userSugnInSuccessResponse = {
  data: 'SUCCESS',
  message: 'Password confirmed successfully',
  code: 200,
};

const invalidCognitoClientID = {
  code: 400,
  message: expect.any(String),
  customErrorCode: 'ResourceNotFoundException',
};

const codeExpired = {
  code: 400,
  message: 'Invalid code provided, please request a code again.',
  customErrorCode: 'ExpiredCodeException',
};
const codeMismatch = {
  code: 400,
  message: 'Invalid verification code provided, please try again.',
  customErrorCode: 'CodeMismatchException',
};
const attemptLimitExceed = {
  code: 400,
  message: 'Attempt limit exceeded, please try after some time.',
  customErrorCode: 'LimitExceededException',
};

const validationErrors = [
  'email is required',
  'email is not allowed to be empty',
  'email must be a string',
  'email must be a valid email',
  'newPassword is required',
  'newPassword is not allowed to be empty',
  'newPassword must be a string',
  'verificationCode is required',
  'verificationCode is not allowed to be empty',
  'verificationCode must be a string',
];

describe('Authentications ConfirmPasswordUseCase Endpoint', () => {
  it('should be able to update the user password at cognito user pool', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(confirmPasswordRequestObject);
    expect(res.body).toMatchObject(userSugnInSuccessResponse);
  });

  it('should fail when pass expired account confirmation code', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(confirmPasswordRequestObject);
    expect(res.body).toMatchObject(codeExpired);
  });

  it('should fail when pass invalid account confirmation code', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(confirmPasswordRequestObject);
    expect(res.body).toMatchObject(codeMismatch);
  });

  it('should fail when attempt limit exceeds from 5', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(confirmPasswordRequestObject);
    expect(res.body).toMatchObject(attemptLimitExceed);
  });

  it('should fail when pass invalid user pool client details', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(confirmPasswordRequestObject);
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });

  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(confirmPasswordRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
});
