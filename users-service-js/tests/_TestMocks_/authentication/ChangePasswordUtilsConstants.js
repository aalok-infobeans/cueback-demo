const apiChangePasswordResponse = {
  data: 'SUCCESS',
  message: 'User Password changed successfully.',
  code: 200,
};
const mockChangePasswordRequest = {
  password: 'Madhav@123',
  newPassword: 'Madhav@2384',
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
    email: 'madhav.singh@infobeans.com',
  },
};

const mockChangePasswordResponse = {
  data: 'SUCCESS',
};

const mockChangePasswordResponseOne = {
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
const mockChangePasswordResponseTwo = {
  cognito_uid: '71f11116-db38-4cc5-8d41-fa349792d675',
  registered_at: '2022-09-28T07:13:43.717Z',
  status: 1,
  referral_code: 'cognito_06277',
  first_name: 'Madhav',
  last_name: 'Singh',
  primary_email: 'madhav.singh@infobeans.com',
  role_id: 1,
  password: '$2b$10$cxCIkMdF68/AbfWn2jJhkuAWwlTAwjbg5yUmOhudA.Bfq2SqDgtau',
};

module.exports = {
  apiChangePasswordResponse,
  mockChangePasswordRequest,
  mockChangePasswordResponse,
  mockChangePasswordResponseOne,
  mockChangePasswordResponseTwo,
};
