const AWS = require('aws-sdk');
// AWS Cognito constants
const poolData = {
  UserPoolId: 'ap-south-1_R48hvi3z7',
  ClientId: '4ufoedd4so0jq9j8fd7k3oroua',
};
const cognitoIdentityServiceProvider = new AWS.CognitoIdentityServiceProvider({
  apiVersion: '2016-04-18',
  region: 'ap-south-1',
});
const UserPoolId = 'ap-south-1_R48hvi3z7';

// User request Data set

const userRequestData = {
  email: 'madhav.singh@infobeans.com',
  password: 'Infobeans@2383',
  newPassword: 'Infobeans@2383',
  verificationCode: expect.any(Number), // forgot password reset code, will change with new code received
  code: expect.any(Number), // account confirmation code, will change with new code after every test
  firstName: 'Madhav',
  lastName: 'Singh',
  birthYear: '1996',
  uid: '5bfb6c05-95ba-4145-bc60-9a28c30d536f',
};

// Success Response Data starts from here.

const AuthenticationDetails = {
  validationData: {},
  authParameters: {},
  clientMetadata: {},
  username: 'madhav.singh@infobeans.com',
  password: 'Infobeans@2383',
};

const successResponse = 'SUCCESS';

// const accountActivationMessage = 'Account activated successfully';

const confirmationResult = {
  CodeDeliveryDetails: {
    AttributeName: 'email',
    DeliveryMedium: 'EMAIL',
    Destination: 'm***@i***',
  },
};

const updateUserStatusResponse = {};

const SigninSuccessResponse = {
  token: {
    accessToken: expect.any(String),
    idToken: expect.any(String),
    refreshToken: expect.any(String),
  },
  email: 'madhav.singh@infobeans.com', // have to change this data with new sign in data
  exp: expect.any(Number),
  uid: '5bfb6c05-95ba-4145-bc60-9a28c30d536f',
  auth_time: expect.any(Number),
  token_use: 'id',
};

const userSignUpSuccessResponse = {
  data: {
    username: 'madhav.singh@infobeans.com',
    confirmStatus: false,
    uid: expect.any(String),
  },
};

// Error codes and messages starts here.

const failedResponse = [
  'LimitExceededException',
  'ExpiredCodeException',
  'CodeMismatchException',
  'InvalidParameterException',
  'NotAuthorizedException',
  'UsernameExistsException',
  'ResourceNotFoundException',
  'InvalidPasswordException',
  'UserNotConfirmedException',
  'UnrecognizedClientException',
  'TooManyRequestsException',
  'UserNotFoundException',
  'SerializationException',
  'AccessDeniedException',
  'CredentialsError',
];

// const limitExceedException =
//   'Attempt limit exceeded, please try after some time.';
// const expiredCodeException =
//   'Invalid code provided, please request a code again.';
// const codeMismatchException =
//   'Invalid verification code provided, please try again.';
// const invalidParameterException = 'InvalidParameterException';
// const notAuthorizedException = 'Incorrect username or password.';
// const usernameExistsException =
//   'An account with the given email already exists.';

// Note: Some code is not in used currently but we kept them, because they may require.

module.exports = {
  poolData,
  cognitoIdentityServiceProvider,
  UserPoolId,
  userRequestData,
  AuthenticationDetails,
  successResponse,
  confirmationResult,
  updateUserStatusResponse,
  SigninSuccessResponse,
  userSignUpSuccessResponse,
  failedResponse,
};
