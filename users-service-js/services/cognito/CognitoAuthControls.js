/* eslint-disable camelcase */
const AmazonCognitoIdentity = require('amazon-cognito-identity-js');
const jwtDecode = require('jwt-decode');
const AWS = require('aws-sdk');
const moment = require('moment');
const UserStatus = require('../../common/enumerations/UserStatus');
const { envData } = require('../../config/config');

const {
  AWS_COGNITO_POOL_ID,
  AWS_COGNITO_CLIENT_ID,
  AWS_REGION,
  AWS_COGNITO_DEFAULT_USER_GROUP,
  AWS_API_VERSION,
  ENVIRONMENT,
} = envData;

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;
  AWS.config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    accessSecretKey: AWS_SECRET_ACCESS_KEY,
    region: AWS_REGION,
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

function getAuthDetails(email, password) {
  const authenticationData = {
    Username: email,
    Password: password,
  };
  return new AmazonCognitoIdentity.AuthenticationDetails(authenticationData);
}

function decodeJWTToken(token) {
  const { email, exp, auth_time, token_use, sub, name } = jwtDecode(
    token.idToken
  );

  return {
    token,
    email,
    exp: moment.unix(exp).toISOString() || null,
    uid: sub,
    auth_time: moment.unix(auth_time).toISOString() || null,
    token_use,
    fullName: name,
  };
}

function getUserName(cognitoUser) {
  const { sub, identities } = cognitoUser;
  const userName =
    (identities &&
      `${identities[0].providerName.toLowerCase()}_${identities[0].userId}`) ||
    sub;
  return userName;
}

function confirmUserAccountByAdmin(username, result) {
  return new Promise((resolve, reject) => {
    const confirmParams = {
      UserPoolId,
      Username: username,
    };
    cognitoIdentityServiceProvider.adminConfirmSignUp(
      confirmParams,
      (err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(result);
        }
      }
    );
  });
}

function confirmUserAccount(username) {
  return new Promise((resolve, reject) => {
    const confirmParams = {
      UserPoolId,
      Username: username,
    };
    cognitoIdentityServiceProvider.adminConfirmSignUp(
      confirmParams,
      (err, data) => {
        if (err) {
          resolve(err);
        } else {
          resolve(data);
        }
      }
    );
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
      Value: birthYear.toString(),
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
        resolve(confirmUserAccountByAdmin(email, result));
      }
    );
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

function updateUserStatus(action, body) {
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

function addUserIntoGroup(userName) {
  return new Promise((resolve, reject) => {
    const param = {
      UserPoolId,
      Username: userName,
      GroupName: AWS_COGNITO_DEFAULT_USER_GROUP,
    };

    cognitoIdentityServiceProvider.adminAddUserToGroup(param, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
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

function adminUpdateUserProfile(body, loggedInUser) {
  const userName = getUserName(loggedInUser);
  const { firstName, lastName, birthYear } = body;
  const attributeList = [];
  if (firstName) {
    attributeList.push(
      new AmazonCognitoIdentity.CognitoUserAttribute({
        Name: 'given_name',
        Value: firstName,
      })
    );
  }
  if (lastName) {
    attributeList.push(
      new AmazonCognitoIdentity.CognitoUserAttribute({
        Name: 'family_name',
        Value: lastName,
      })
    );
  }
  if (birthYear) {
    attributeList.push(
      new AmazonCognitoIdentity.CognitoUserAttribute({
        Name: 'custom:birthyear',
        Value: birthYear.toString(),
      })
    );
  }
  if (firstName && lastName) {
    attributeList.push(
      new AmazonCognitoIdentity.CognitoUserAttribute({
        Name: 'name',
        Value: `${firstName} ${lastName}`,
      })
    );
  }

  return new Promise((resolve, reject) => {
    const params = {
      UserAttributes: attributeList,
      UserPoolId,
      Username: userName,
    };
    cognitoIdentityServiceProvider.adminUpdateUserAttributes(
      params,
      (err, data) => {
        if (err) {
          reject(err);
        } else if (Object.keys(data).length === 0) {
          resolve(true);
        } else {
          const error = { code: 'SomeThingWentWrong' };
          reject(error);
        }
      }
    );
  });
}

function resetUserPasswordByAdmin(requestData) {
  const { email, newPassword } = requestData;
  return new Promise((resolve, reject) => {
    const confirmParams = {
      UserPoolId,
      Username: email,
      Permanent: true,
      Password: newPassword,
    };
    cognitoIdentityServiceProvider.adminSetUserPassword(
      confirmParams,
      (err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(data);
        }
      }
    );
  });
}

function verifyEmail(user) {
  const userName = getUserName(user);
  const attributeList = [];

  attributeList.push(
    new AmazonCognitoIdentity.CognitoUserAttribute({
      Name: 'email_verified',
      Value: 'true',
    })
  );

  return new Promise((resolve, reject) => {
    const params = {
      UserAttributes: attributeList,
      UserPoolId,
      Username: userName,
    };
    cognitoIdentityServiceProvider.adminUpdateUserAttributes(
      params,
      (err, data) => {
        if (err) {
          reject(err);
        } else if (Object.keys(data).length === 0) {
          resolve(true);
        } else {
          const error = { code: 'SomeThingWentWrong' };
          reject(error);
        }
      }
    );
  });
}

function changePrimaryEmail(newEmail, loggedInUser) {
  const userName = getUserName(loggedInUser);
  const attributeList = [];

  attributeList.push(
    new AmazonCognitoIdentity.CognitoUserAttribute({
      Name: 'email',
      Value: newEmail,
    })
  );

  attributeList.push(
    new AmazonCognitoIdentity.CognitoUserAttribute({
      Name: 'email_verified',
      Value: 'true',
    })
  );

  return new Promise((resolve, reject) => {
    const params = {
      UserAttributes: attributeList,
      UserPoolId,
      Username: userName,
    };
    cognitoIdentityServiceProvider.adminUpdateUserAttributes(
      params,
      (err, data) => {
        if (err) {
          reject(err);
        } else if (Object.keys(data).length === 0) {
          resolve(true);
        } else {
          const error = { code: 'SomeThingWentWrong' };
          reject(error);
        }
      }
    );
  });
}

function getUserByEmail(email) {
  return new Promise((resolve, reject) => {
    const param = {
      UserPoolId,
      AttributesToGet: ['sub', 'email'],
      Filter: `email = "${email}"`,
    };
    cognitoIdentityServiceProvider.listUsers(param, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

function deleteUserFromCognito(cognitoID) {
  return new Promise((resolve, reject) => {
    const param = {
      Username: cognitoID,
      UserPoolId,
    };
    cognitoIdentityServiceProvider.adminDeleteUser(param, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

function invalidateUserSession(cognitoID) {
  return new Promise((resolve, reject) => {
    const params = {
      UserPoolId,
      Username: cognitoID,
    };
    cognitoIdentityServiceProvider.adminUserGlobalSignOut(
      params,
      (err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(data);
        }
      }
    );
  });
}

function disableUser(cognitoID) {
  return new Promise((resolve, reject) => {
    const params = {
      UserPoolId,
      Username: cognitoID,
    };
    cognitoIdentityServiceProvider.adminDisableUser(params, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

module.exports = {
  signUp,
  confirmSignUpByCode,
  signIn,
  resendConfirmCode,
  forgotPassword,
  resetPassword,
  confirmPassword,
  updateUserStatus,
  addUserIntoGroup,
  renewToken,
  getUserDetails,
  confirmUserAccountByAdmin,
  adminUpdateUserProfile,
  resetUserPasswordByAdmin,
  verifyEmail,
  getCognitoUser,
  getUserName,
  changePrimaryEmail,
  getUserByEmail,
  deleteUserFromCognito,
  invalidateUserSession,
  disableUser,
  confirmUserAccount,
};
