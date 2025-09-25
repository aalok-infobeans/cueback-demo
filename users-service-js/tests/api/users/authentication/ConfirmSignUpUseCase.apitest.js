// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  confirmSignUpRequestObject,
  commonHeaders,
} = require('../../../_TestMocks_/AuthenticationService');

const apiEndPoint = '/api/v1/users/authentication/confirm';
const userSugnInSuccessResponse = {
  data: 'SUCCESS',
  message: 'Account activated successfully',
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

const validationErrors = [
  'email is required',
  'email is not allowed to be empty',
  'email must be a string',
  'email must be a valid email',
  'code is required',
  'code is not allowed to be empty',
  'code must be a string',
];

describe('Authentications ConfirmSignUpUseCase Endpoint', () => {
  it('should be able to activate the account at cognito user pool', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(confirmSignUpRequestObject);
    expect(res.body).toMatchObject(userSugnInSuccessResponse);
  });

  it('should fail when pass expired account confirmation code', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(confirmSignUpRequestObject);
    expect(res.body).toMatchObject(codeExpired);
  });
  it('should fail when pass invalid account confirmation code', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(confirmSignUpRequestObject);
    expect(res.body).toMatchObject(codeMismatch);
  });

  it('should fail when pass invalid user pool client details', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(confirmSignUpRequestObject);
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });

  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(confirmSignUpRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
});
