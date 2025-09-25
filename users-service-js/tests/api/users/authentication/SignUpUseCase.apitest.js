// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  userSignUpRequestObject,
  commonHeaders,
} = require('../../../_TestMocks_/AuthenticationService');

const apiEndPoint = '/api/v1/users/authentication/register';
const userSignUpSuccessResponse = {
  data: {
    username: userSignUpRequestObject.email,
    confirmStatus: false,
    uid: expect.any(String),
  },
  message: 'Account registered successfully',
  code: 200,
};

const userAlreadyExists = {
  code: 400,
  message: 'An account with the given email already exists.',
  customErrorCode: 'UsernameExistsException',
};

const invalidCognitoClientID = {
  code: 400,
  message: expect.any(String),
  customErrorCode: 'ResourceNotFoundException',
};
const passwordPolicy = {
  code: 400,
  message: expect.any(String),
  customErrorCode: 'InvalidPasswordException',
};
const validationErrors = [
  'email is required',
  'email is not allowed to be empty',
  'email must be a string',
  'email must be a valid email',
  'birthYear is required',
  'birthYear is not allowed to be empty',
  'birthYear must be a string',
  'birthYear must be greater than or equal to 1900',
  'password is required',
  'password is not allowed to be empty',
  'password must be a string',
  'firstName is required',
  'firstName is not allowed to be empty',
  'firstName must be a string',
  'lastName is required',
  'lastName is not allowed to be empty',
  'lastName must be a string',
];

describe('Authentications SignUpUseCase Endpoint', () => {
  it('should create a new user in cognito user pool', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignUpRequestObject);
    expect(res.body).toMatchObject(userSignUpSuccessResponse);
  });

  it('should fail when user already exists in cognito user pool', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignUpRequestObject);
    expect(res.body).toMatchObject(userAlreadyExists);
  });

  it('should fail when congnito pass invalid user pool client', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignUpRequestObject);
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });

  it('should fail when Password did not conform with policy', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignUpRequestObject);
    expect(res.body).toMatchObject(passwordPolicy);
  });

  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(userSignUpRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
});
