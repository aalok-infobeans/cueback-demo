const mockSignInRequest = {
  email: 'madhav.singh@infobeans.com',
  password: 'Madhav@123',
};

const mockSignInResponse = {
  data: {
    token: {
      accessToken: 'jwt string',
      idToken: 'jwt string',
      refreshToken: 'jwt string',
    },
    email: 'madhav.singh@infobeans.com',
    exp: 1655121403,
    uid: 'f358c09d-dbf4-44b6-b3e1-9bc6b6021f00',
    auth_time: 1655117803,
    token_use: 'id',
  },
  message: 'User signed In successfully.',
  code: 200,
};

module.exports = {
  mockSignInRequest,
  mockSignInResponse,
};
