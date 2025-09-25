const mockGetReactionForMemoryRequest = {
  params: {
    memoryID: 1,
  },
  headers: {},
};

const userObj = {
  'custom:birthyear': '1980',
  sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
  'cognito:groups': ['members'],
  email_verified: true,
  given_name: 'Santosh',
  event_id: '15414742-8114-4bd8-b9ce-7612244d71a2',
  token_use: 'id',
  auth_time: 1662532020,
  name: 'Santosh Parate',
  exp: 1662671295,
  iat: 1662667696,
  family_name: 'Parate',
  jti: 'ad899a7a-2c14-4efe-8b63-673430206fbe',
  email: 'santosh.parate@infobeans.com',
};

const mockDeleteReactionRequest = {
  params: {
    reactionID: 1,
  },
  user: userObj,
};

const mockGetReactionForMemoryResponse = [
  {
    reactionID: 1,
    memoryID: 4,
    userID: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
    reactionType: 'heart',
    reactionEmoji: 'U+2764 U+FE0F',
    createdAt: '2023-03-24T17:31:12.000Z',
    updatedAt: '2023-03-24T17:31:12.000Z',
  },
];

module.exports = {
  mockGetReactionForMemoryRequest,
  mockGetReactionForMemoryResponse,
  mockDeleteReactionRequest,
};
