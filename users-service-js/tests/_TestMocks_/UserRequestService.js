const AmazonCognitoIdentity = require('amazon-cognito-identity-js');
const jwtDecode = require('jwt-decode');
const {
  poolData,
  userRequestData,
  cognitoIdentityServiceProvider,
  UserPoolId,
} = require('./cognitoConstants');

const UserStatus = require('../../common/enumerations/UserStatus');

function getUserPool() {
  return new AmazonCognitoIdentity.CognitoUserPool(poolData);
}

function getCognitoUser() {
  const userData = {
    Username: userRequestData.email,
    Pool: getUserPool(),
  };
  return new AmazonCognitoIdentity.CognitoUser(userData);
}

function getAuthDetails() {
  const authenticationData = {
    Username: userRequestData.email,
    Password: userRequestData.password,
  };
  return new AmazonCognitoIdentity.AuthenticationDetails(authenticationData);
}

function decodeJWTToken(token) {
  // eslint-disable-next-line camelcase
  const { email, exp, auth_time, token_use, sub } = jwtDecode(token.idToken);
  // eslint-disable-next-line camelcase
  return { token, email, exp, uid: sub, auth_time, token_use };
}

function confirmPassword(body) {
  const { email, verificationCode, newPassword } = body;
  return new Promise((resolve, reject) => {
    getCognitoUser(email).confirmPassword(verificationCode, newPassword, {
      onSuccess: (result) => {
        return resolve(result);
      },
      onFailure: (err) => {
        reject(err);
      },
    });
  });
}
function resetPassword(body) {
  const { email, password, newPassword } = body;
  const cognitoUser = getCognitoUser(email);
  return new Promise((resolve, reject) => {
    cognitoUser.authenticateUser(getAuthDetails(email, password), {
      onSuccess() {
        cognitoUser.changePassword(password, newPassword, (err, cpresult) => {
          if (err) {
            reject(err);
            return;
          }
          resolve(cpresult);
        });
      },
      onFailure(err) {
        reject(err);
      },
    });
  });
}
function forgotPassword(body) {
  const { email } = body;
  return new Promise((resolve, reject) => {
    getCognitoUser(email).forgotPassword({
      onSuccess: (result) => {
        return resolve(result);
      },

      onFailure: (err) => {
        reject(err);
      },
    });
  });
}
const resendConfirmCode = function (body) {
  const { email } = body;
  return new Promise((resolve, reject) => {
    getCognitoUser(email).resendConfirmationCode((err, result) => {
      if (err) {
        reject(err);
        return;
      }

      resolve(result);
    });
  });
};

const confirmSignUpByCode = function (body) {
  const { email, code } = body;
  return new Promise((resolve, reject) => {
    getCognitoUser(email).confirmRegistration(code, true, (err, result) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(result);
    });
  });
};
function signIn(body) {
  const { email, password } = body;
  return new Promise((resolve, reject) => {
    getCognitoUser(email).authenticateUser(getAuthDetails(email, password), {
      onSuccess: (session) => {
        const token = {
          accessToken: session.getAccessToken().getJwtToken(),
          idToken: session.getIdToken().getJwtToken(),
          refreshToken: session.getRefreshToken().getToken(),
        };
        const response = decodeJWTToken(token);
        return resolve(response);
      },

      onFailure: (err) => {
        reject(err);
      },
    });
  });
}

const signUp = function (body) {
  const { email, password, firstName, lastName, birthYear } = body;
  const attributeList = [];
  attributeList.push(
    new AmazonCognitoIdentity.CognitoUserAttribute({
      Name: 'name',
      Value: `${firstName} ${lastName}`,
    })
  );

  attributeList.push(
    new AmazonCognitoIdentity.CognitoUserAttribute({
      Name: 'email',
      Value: email,
    })
  );
  attributeList.push(
    new AmazonCognitoIdentity.CognitoUserAttribute({
      Name: 'given_name',
      Value: firstName,
    })
  );
  attributeList.push(
    new AmazonCognitoIdentity.CognitoUserAttribute({
      Name: 'family_name',
      Value: lastName,
    })
  );
  attributeList.push(
    new AmazonCognitoIdentity.CognitoUserAttribute({
      Name: 'custom:birthyear',
      Value: birthYear,
    })
  );

  return new Promise((resolve, reject) => {
    getUserPool().signUp(
      email,
      password,
      attributeList,
      null,
      (err, result) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(result);
      }
    );
  });
};

function updateUserStatus(body, action = 'disable') {
  const { email } = body;
  return new Promise((resolve, reject) => {
    const param = {
      UserPoolId,
      Username: email,
    };
    if (action === UserStatus.Disable) {
      cognitoIdentityServiceProvider.adminDisableUser(param, (err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(data);
        }
      });
    } else {
      cognitoIdentityServiceProvider.adminEnableUser(param, (err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(data);
        }
      });
    }
  });
}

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
  getCognitoUser,
  getAuthDetails,
  confirmPassword,
  resetPassword,
  forgotPassword,
  resendConfirmCode,
  confirmSignUpByCode,
  signIn,
  signUp,
  updateUserStatus,
  getUserDetails,
};
