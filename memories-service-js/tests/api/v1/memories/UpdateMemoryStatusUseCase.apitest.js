// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  UpdateMemoryStatusRequestObject,
  commonHeaders,
  tokens,
} = require('../../../_TestMocks_/MemoryService');

const apiEndPoint = '/api/v1/memories/1/update-status';
const UpdateMemoryStatusSuccessResponse = {
  data: expect.any(Object),
  message: 'Memory status updated successfully.',
  code: 200,
};
const UpdateMemoryStatusNotFoundResponse = {
  message: 'Memory not found.',
  code: 200,
};

const missingHeaderFields = {
  message: 'Id Token or Refresh Token or Platform is missing from header',
  code: 401,
};

const inValidRefreshToken = {
  code: 401,
  message: 'invalid refresh token.',
  customErrorCode: 'NotAuthorizedException',
};
const unauthorized = {
  code: 401,
  message: 'Unauthorized',
};

const invalidCognitoClientID = {
  code: 400,
  message: expect.any(String),
  customErrorCode: 'ResourceNotFoundException',
};

const idTokenExpired = {
  code: 401,
  message: 'Unauthorized',
  customErrorCode: 'TokenExpiredError',
};

const validationErrors = [
  'ownerId is required',
  'ownerId is not allowed to be empty',
  'ownerId must be a string',
  'status is not allowed to be empty',
  'status must be a number',
  'status must be one of [1, 2, 3]',
];

describe('UpdateMemoryStatusUseCase Endpoint', () => {
  it('should update memory status', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryStatusRequestObject);
    expect(res.body).toMatchObject(UpdateMemoryStatusSuccessResponse);
  });
  it('should fail if memory not found', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryStatusRequestObject);
    expect(res.body).toMatchObject(UpdateMemoryStatusNotFoundResponse);
  });
  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryStatusRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
  it('should fail when unauthorized', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryStatusRequestObject);
    expect(res.body).toMatchObject(unauthorized);
  });
  it('should fail when not set authorization and refresh token in header', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .send(UpdateMemoryStatusRequestObject);
    expect(res.body).toMatchObject(missingHeaderFields);
  });
  it('should fail when pass invalid refresh token', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryStatusRequestObject);
    expect(res.body).toMatchObject(inValidRefreshToken);
  });
  it('should fail when pass invalid id token', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryStatusRequestObject);
    expect(res.body).toMatchObject(idTokenExpired);
  });
  it('should fail when congnito pass invalid user pool client', async () => {
    const res = await request(app)
      .put(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryStatusRequestObject);
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });
});
