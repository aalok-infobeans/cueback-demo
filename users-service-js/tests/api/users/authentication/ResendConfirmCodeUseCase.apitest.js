// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  resendCodeRequestObject,
  commonHeaders,
} = require('../../../_TestMocks_/AuthenticationService');

const apiEndPoint = '/api/v1/users/authentication/resend-code';
const resendCodeSuccessResponse = {
  data: {
    CodeDeliveryDetails: {
      AttributeName: 'email',
      DeliveryMedium: 'EMAIL',
      Destination: expect.any(String),
    },
  },
  message: 'Confirmation code resent successfully',
  code: 200,
};
const attemptLimitExceed = {
  code: 400,
  message: 'Attempt limit exceeded, please try after some time.',
  customErrorCode: 'LimitExceededException',
};
const invalidCognitoClientID = {
  code: 400,
  message: expect.any(String),
  customErrorCode: 'ResourceNotFoundException',
};

const validationErrors = [
  'email is required',
  'email is not allowed to be empty',
  'email must be a string',
  'email must be a valid email',
];

describe('Authentications ResendConfirmUseCase Endpoint', () => {
  it('should be able to resend the confirmation code on email', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(resendCodeRequestObject);
    expect(res.body).toMatchObject(resendCodeSuccessResponse);
  });

  it('should fail when pass invalid user pool client details', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(resendCodeRequestObject);
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });

  it('should fail when attempt limit exceeds from 5', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(resendCodeRequestObject);
    expect(res.body).toMatchObject(attemptLimitExceed);
  });
  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .send(resendCodeRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
});
