// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  UpdateMemoryRequestObject,
  commonHeaders,
  tokens,
} = require('../../../_TestMocks_/MemoryService');

const apiEndPoint = '/api/v1/memories/3/update';
const UpdateMemorySuccessResponse = {
  data: expect.any(Object),
  message: 'Memory updated successfully.',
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
const UpdateMemoryNotFoundResponse = {
  message: 'Memory not found.',
  code: 200,
};
const validationErrors = [
  'subject is required',
  'subject is not allowed to be empty',
  'subject must be a string',
  'description is not allowed to be empty',
  'description must be a string',
  'isImage is not allowed to be empty',
  'isImage must be a boolean',
  'isDigitalArchive is not allowed to be empty',
  'isDigitalArchive must be a boolean',
  'whoCanSee is not allowed to be empty',
  'whoCanSee must be a number',
  'whoElseWasThere is not allowed to be empty',
  'whoElseWasThere must be a boolean',
  'isTag is not allowed to be empty',
  'isTag must be a boolean',
  'allowComment is not allowed to be empty',
  'allowComment must be a boolean',
  'isCollaborator is not allowed to be empty',
  'isCollaborator must be a boolean',
  'promptId is not allowed to be empty',
  'promptId must be a number',
  'mindpopId is not allowed to be empty',
  'mindpopId must be a number',
  'ownerId is required',
  'ownerId is not allowed to be empty',
  'ownerId must be a string',
  'location is not allowed to be empty',
  'location must be a string',
  'promptType is not allowed to be empty',
  'promptType must be a number',
  'promptType must be one of [1, 2]',
  'status is not allowed to be empty',
  'status must be a number',
  'status must be one of [1, 2, 3]',
  'date is required',
  'date is not allowed to be empty',
  'date must be a valid date',
  'date must be greater than 1899-12-31T18:38:50.000Z',
];

describe('UpdateMemoryUseCase Endpoint', () => {
  it('should update memory', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryRequestObject);
    expect(res.body).toMatchObject(UpdateMemorySuccessResponse);
  });
  it('should fail if memory not found', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryRequestObject);
    expect(res.body).toMatchObject(UpdateMemoryNotFoundResponse);
  });
  it('should fail when missing required fields and supply invalid data', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send(UpdateMemoryRequestObject);
    expect(validationErrors).toContain(res.body.error.replace(/"/g, ''));
  });
  it('should fail when unauthorized', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(unauthorized);
  });
  it('should fail when not set authorization and refresh token in header', async () => {
    const res = await request(app).post(apiEndPoint).set(commonHeaders).send();
    expect(res.body).toMatchObject(missingHeaderFields);
  });
  it('should fail when pass invalid refresh token', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(inValidRefreshToken);
  });
  it('should fail when pass invalid id token', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(idTokenExpired);
  });
  it('should fail when congnito pass invalid user pool client', async () => {
    const res = await request(app)
      .post(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });
});
