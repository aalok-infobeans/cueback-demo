const mockSignUpRequest = {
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

const createUserResponseData = {
  id: 1,
  cognito_uid: '4072d7ab-a4ad-4a77-960a-5f04e839251c',
  registered_at: '2022-09-28T13:30:25.742Z',
  status: 0,
  referral_code: 'cognito_y115o',
  first_name: 'Madhav',
  last_name: 'Singh',
  primary_email: 'madhav.singh@infobeans.com',
  role_id: 1,
  password: '$2b$10$K6VQaMUp4HkWCFY/6wI6EO6jUWSEjzGkklfceuTBIFkrNsqLC3YxS',
  updated_at: '2022-09-28T13:30:26.384Z',
  created_at: '2022-09-28T13:30:26.384Z',
};

const cognitoSignupResponse = {
  userConfirmed: false,
  userSub: '1beae3ac-354e-4e48-acb2-7e7ea8d5bee3',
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
  Enabled: true,
  UserStatus: 'UNCONFIRMED',
};

const cognitoAddUserIntoGroupResponse = {};

module.exports = {
  mockSignUpRequest,
  createUserResponseData,
  cognitoSignupResponse,
  cognitoGetUserDetailsResponse,
  cognitoAddUserIntoGroupResponse,
};
