const AmazonCognitoIdentity = require('amazon-cognito-identity-js');
const AWS = require('aws-sdk');
const { envData } = require('../../config/config');

const {
  AWS_COGNITO_POOL_ID,
  AWS_COGNITO_CLIENT_ID,
  AWS_REGION,
  AWS_API_VERSION,
  ENVIRONMENT,
} = envData;

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;
  AWS.config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    accessSecretKey: AWS_SECRET_ACCESS_KEY,
  });
}
const poolData = {
  UserPoolId: AWS_COGNITO_POOL_ID, // Your user pool id here
  ClientId: AWS_COGNITO_CLIENT_ID, // Your client id here
};

const cognitoIdentityServiceProvider = new AWS.CognitoIdentityServiceProvider({
  apiVersion: AWS_API_VERSION,
  region: AWS_REGION,
});
const UserPoolId = AWS_COGNITO_POOL_ID;
function getUserPool() {
  return new AmazonCognitoIdentity.CognitoUserPool(poolData);
}

function getCognitoUser(email) {
  const userData = {
    Username: email,
    Pool: getUserPool(),
  };
  return new AmazonCognitoIdentity.CognitoUser(userData);
}

const renewToken = function (previousLoginRefreshToken, email) {
  const refreshToken = new AmazonCognitoIdentity.CognitoRefreshToken({
    RefreshToken: previousLoginRefreshToken,
  });
  return new Promise((resolve) => {
    getCognitoUser(email).refreshSession(refreshToken, (err, session) => {
      if (err) {
        return resolve(err);
      }
      const tokens = {
        access_token: session.accessToken.jwtToken,
        id_token: session.idToken.jwtToken,
        refresh_token: session.refreshToken.token,
      };
      return resolve(tokens);
    });
  });
};

function getUserDetails(userName) {
  return new Promise((resolve, reject) => {
    const param = {
      UserPoolId,
      Username: userName,
    };

    cognitoIdentityServiceProvider.adminGetUser(param, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

module.exports = {
  renewToken,
  getUserDetails,
};
