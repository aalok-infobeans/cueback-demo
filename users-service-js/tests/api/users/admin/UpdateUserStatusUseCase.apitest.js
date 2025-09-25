// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  userStatusUpdateRequestObject,
  commonHeaders,
} = require('../../../_TestMocks_/Admin');

const apiEndPoint = '/api/v1/users/admin/update-status/enable';
const apiEndPoint1 = '/api/v1/users/admin/update-status/disable';

const userStatusEnableSuccessResponse = {
  data: {},
  message: 'User account enabled successfully',
  code: 200,
};

const userStatusDisableSuccessResponse = {
  data: {},
  message: 'User account disabled successfully',
  code: 200,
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

describe('Authentications Update User Status Endpoint', () => {
  it('should be able to enable the user status at cognito user pool', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(userStatusUpdateRequestObject);
    expect(res.body).toMatchObject(userStatusEnableSuccessResponse);
  });

  it('should be able to disable the user status at cognito user pool', async () => {
    const res = await request(app)
      .put(apiEndPoint1)
      .set(commonHeaders)
      .send(userStatusUpdateRequestObject);
    expect(res.body).toMatchObject(userStatusDisableSuccessResponse);
  });

  it('should fail when pass invalid user pool client details', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(userStatusUpdateRequestObject);
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });

  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(userStatusUpdateRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
});
