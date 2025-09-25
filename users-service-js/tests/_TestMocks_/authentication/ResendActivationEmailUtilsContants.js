const mockResendActivationEmailRequest = {
  email: 'madhav.singh@infobeans.com',
  params: { userID: '71f11116-db38-4cc5-8d41-fa349792d675' },
  headers: { origin: 'httpL//localhost' },
};
const mockResendActivationEmailResponse = {
  data: {},
  message: 'An activation email sent to your registered email id',
  code: 200,
};
const cognitoGetUserDetailsResponse = {
  Username: '1beae3ac-354e-4e48-acb2-7e7ea8d5bee3',
  UserAttributes: [
    { Name: 'custom:birthyear', Value: '1998' },
    { Name: 'sub', Value: '1beae3ac-354e-4e48-acb2-7e7ea8d5bee3' },
    { Name: 'email_verified', Value: 'false' },
    { Name: 'name', Value: 'Madhav Singh' },
    { Name: 'given_name', Value: 'Madhav' },
    { Name: 'family_name', Value: 'Singh' },
    { Name: 'email', Value: 'madhav.singh@infobeans.com' },
  ],
  UserCreateDate: '2022-10-14T06:41:35.746Z',
  UserLastModifiedDate: '2022-10-14T06:41:35.746Z',
  Enabled: false,
  UserStatus: 'UNCONFIRMED',
};

module.exports = {
  mockResendActivationEmailRequest,
  mockResendActivationEmailResponse,
  cognitoGetUserDetailsResponse,
};
