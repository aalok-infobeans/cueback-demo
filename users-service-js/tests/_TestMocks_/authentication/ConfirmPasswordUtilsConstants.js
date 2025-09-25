const apiConfirmPasswordResponse = {
  data: 'SUCCESS',
  message: 'Password confirmed successfully.',
  code: 200,
};

const mockConfirmPaswordRequest = {
  email: 'madhav.singh@infobeans.com',
  verificationCode: '480958',
  newPassword: 'Madhav@123',
};

const mockConfirmPasswordResponse = {
  data: 'SUCCESS',
};

const mockConfirmPasswordResponseOne = {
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

const mockConfirmPasswordResponseTwo = {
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
  apiConfirmPasswordResponse,
  mockConfirmPaswordRequest,
  mockConfirmPasswordResponse,
  mockConfirmPasswordResponseOne,
  mockConfirmPasswordResponseTwo,
};
