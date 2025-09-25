// eslint-disable-next-line import/no-extraneous-dependencies
const request = require('supertest');
const app = require('../../../../app');
const {
  commonHeaders,
  tokens,
} = require('../../../_TestMocks_/AuthenticationService');

const apiEndPoint = '/api/v1/users/';
const apiEndPointWithStatus = '/api/v1/users/?status=1';
const apiEndPointByUserId =
  '/api/v1/users/78a2be4b-786c-4199-9103-e6c3d1d0ee51';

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
const responseData = {
  code: 200,
  message: 'Data fetched successfully.',
  data: expect.any(Object),
};
const doDataFound = {
  code: 200,
  message: 'No data found.',
  data: expect.any(Object),
};

describe('GetAccountUseCase Endpoint', () => {
  it('should get all the registered user', async () => {
    const res = await request(app)
      .get(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(responseData);
  });
  it('should fail when no data found', async () => {
    const res = await request(app)
      .get(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(doDataFound);
  });
  it('should get user data by active status', async () => {
    const res = await request(app)
      .get(apiEndPointWithStatus)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(responseData);
  });
  it('should get user data by userId', async () => {
    const res = await request(app)
      .get(apiEndPointByUserId)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(responseData);
  });
  it('should fail when no data found for userId', async () => {
    const res = await request(app)
      .get(apiEndPointByUserId)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(doDataFound);
  });
  it('should fail when unauthorized', async () => {
    const res = await request(app)
      .get(apiEndPointByUserId)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(unauthorized);
  });
  it('should fail when not set authorization and refresh token in header', async () => {
    const res = await request(app).get(apiEndPoint).set(commonHeaders).send();
    expect(res.body).toMatchObject(missingHeaderFields);
  });
  it('should fail when pass invalid refresh token', async () => {
    const res = await request(app)
      .get(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(inValidRefreshToken);
  });
  it('should fail when pass invalid id token', async () => {
    const res = await request(app)
      .get(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(idTokenExpired);
  });
  it('should fail when congnito pass invalid user pool client', async () => {
    const res = await request(app)
      .get(apiEndPoint)
      .set(commonHeaders)
      .auth(tokens.idToken, { type: 'bearer' })
      .send();
    expect(res.body).toMatchObject(invalidCognitoClientID);
  });
});
