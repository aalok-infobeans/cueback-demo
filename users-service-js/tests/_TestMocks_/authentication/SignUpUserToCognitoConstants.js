const mockSignUpUserToCognitoRequest = {
  body: {
    email: 'madhav.singh@infobeans.com',
    password: 'Madhav@123',
    firstName: 'Madhav',
    lastName: 'Singh',
    birthYear: '1998',
    authRedirectURL: 'http://locahost:8000/accounts',
  },
  headers: { origin: 'http://localhost' },
};

module.exports = {
  mockSignUpUserToCognitoRequest,
};
