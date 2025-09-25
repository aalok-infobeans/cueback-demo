const apiUpdateUserStatusMockResponse = {
  data: 'SUCCESS',
  message: 'User account enabled successfully',
  code: 200,
};

const mockUpdateUserStatusRequest = {
  email: 'madhav.singh@infobeans.com',
  params: {
    action: 'enable',
  },
  body: {
    email: 'madhav.singh@infobeans.com',
  },
};

const mockUpdateUserStatusResponse = {
  data: 'SUCCESS',
};

const mockAdminConfirmSignupRequest = {
  body: {
    token: 'ZWEzMmY2ZWMtNWY1Ny00NDRiLWIxODctZDBhNWY2YmZhZDZlOjE2NzU4NTkzNDQ=',
  },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
};
const mockAdminConfirmSignupResponse = {};

const mockAdminConfirmSignupResponseOne = {
  Username: '71f11116-db38-4cc5-8d41-fa349792d675',
  UserAttributes: [
    { Name: 'custom:birthyear', Value: '1998' },
    { Name: 'sub', Value: '71f11116-db38-4cc5-8d41-fa349792d675' },
    { Name: 'email_verified', Value: 'true' },
    { Name: 'name', Value: 'Madhav Singh' },
    { Name: 'given_name', Value: 'Madhav' },
    { Name: 'family_name', Value: 'Singh' },
    { Name: 'email', Value: 'madhav.singh@infobeans.com' },
  ],
  UserCreateDate: '2022-09-28T07:13:43.717Z',
  UserLastModifiedDate: '2022-10-07T07:03:26.498Z',
  Enabled: true,
  UserStatus: 'CONFIRMED',
};

const mockAdminConfirmSignupResponseTwo = {
  userID: '779946f2-70d1-415a-937f-fccd30b59640',
  authRedirectURL: 'http://locahost:8000/accounts',
  email: 'arjun10@gmail.com',
};

const mockAdminConfirmSignupResponseThree = [1];

module.exports = {
  apiUpdateUserStatusMockResponse,
  mockUpdateUserStatusRequest,
  mockUpdateUserStatusResponse,
  mockAdminConfirmSignupRequest,
  mockAdminConfirmSignupResponse,
  mockAdminConfirmSignupResponseOne,
  mockAdminConfirmSignupResponseTwo,
  mockAdminConfirmSignupResponseThree,
};
