const Role = require('../common/enumerations/Role');
const UserStatusType = require('../common/enumerations/UserStatusType');
const CognitoAccountStatus = require('../common/enumerations/CognitoUserstatus');
const IdentityProvider = require('../common/enumerations/IdentityProvider');
const MigratedUser = require('../common/enumerations/MigratedUser');
const SignUpUserWithDefaultPassword = require('../common/enumerations/SignUpUserWithDefaultPassword');
const { envData } = require('../config/config');
const EmailService = require('../services/email/SendgridEmailByDynamicTemplate');
const { generateUnsubscribeToken } = require('./jwtUtils');

const {
  MIGRATED_USER_DEFAULT_PASSWORD,
  USER_SERVICE_API_HOSTNAME,
  WEBAPP_BASE_URL,
} = envData;

const {
  getPreSignedUrlForBgImage,
  getPreSignedUrlForProfilePic,
} = require('../services/S3/s3');
const WritingRemindersFrequency = require('../common/enumerations/WritingRemindersFrequency');
const Notification = require('../common/enumerations/Notification');

const mapResponseData = (usersData) => {
  const memoryList = usersData.map((item) => {
    return {
      name: { first: item.first_name, last: item.last_name },
      userID: item.cognito_uid,
      roleID: item.role_id,
      status: item.status,
      email: item.primary_email,
      bio: item.bio,
      profilePicture: item.profile_picture.upload
        ? `${USER_SERVICE_API_HOSTNAME}/api/v1/users/profilepicture/${item.cognito_uid}`
        : '',
      createdAt: item.created_at || null,
      updatedAt: item.updated_at || null,
      lastLogin: item.last_login_at || null,
      verifiedAt: item.verified_at || null,
      config: {
        ...item.config,
      },
      referralCode: item.referral_code || '-',
      referredBy: item.referred_by || '', // This will be the user object
      address: {
        line1: item.address1 || '-',
        line2: item.address2 || '-',
        city: item.city || '-',
        state: item.state_id || '-',
        country: item.country_id || '-',
        zip: item.zip_code || '-',
        coordinates: { x: item.latitude || 0, y: item.longitude || 0 },
      },
      birthYear: item.birth_year,
      lastActiveTime: item.last_active_time || null,
      loginCount: item.login_count,
      providerName: item.provider_name,
      changePasswordForcefully: !!item.is_password_changed_forcefully,
      isCollectionShared: !!item.is_collection_shared,
      changeEmailRequest: {
        status: !!item.change_email_request,
        newEmail: item.new_email,
      },
      isMsmUser: !!item.is_msm_user,
    };
  });
  return memoryList;
};

const mapForgotPasswordData = (body) => {
  const { email } = body;
  return {
    email,
  };
};

const mapResetPasswordData = (body, userEmail) => {
  const { password, newPassword } = body;
  return {
    email: userEmail,
    password,
    newPassword,
  };
};

const mapConfirmSignUpRequestData = (body) => {
  const { email, code } = body;
  return {
    email,
    code,
  };
};

const mapConfirmSignupData = (cognitoUser) => {
  let userStatusToUpdate;
  const { Username, UserStatus } = cognitoUser;

  switch (UserStatus) {
    case CognitoAccountStatus.Confirmed:
      userStatusToUpdate = UserStatusType.Active;
      break;
    case CognitoAccountStatus.UnConfirmed:
      userStatusToUpdate = UserStatusType.InActive;
      break;
    default:
      userStatusToUpdate = UserStatusType.InActive;
  }
  return {
    cognito_uid: Username,
    status: userStatusToUpdate,
  };
};

const mapConfirmPasswordData = (body) => {
  const { email, verificationCode, newPassword, linkExpirationTime } = body;
  return {
    email,
    verificationCode,
    newPassword,
    linkExpirationTime,
  };
};

const mapResendConfirmCodeData = (body) => {
  const { email } = body;
  return {
    email,
  };
};

const mapAddCognitoUserData = (body) => {
  let userStatusToUpdate;
  const {
    cognitoUid,
    status,
    firstName,
    lastName,
    primaryEmail,
    authRedirectURL,
    birthYear,
    providerName,
    inviteeUserID,
    inviteeReferralCode,
    userId,
  } = body;

  switch (status) {
    case CognitoAccountStatus.Confirmed:
      userStatusToUpdate = UserStatusType.Active;
      break;
    case CognitoAccountStatus.UnConfirmed:
      userStatusToUpdate = UserStatusType.InActive;
      break;
    case CognitoAccountStatus.External:
      userStatusToUpdate = UserStatusType.Active;
      break;
    default:
      userStatusToUpdate = UserStatusType.InActive;
  }

  let inviteeReferralCodeValue = false;
  if (inviteeReferralCode) {
    inviteeReferralCodeValue = true;
  }

  return {
    cognito_uid: cognitoUid,
    status: userStatusToUpdate,
    first_name: firstName,
    last_name: lastName,
    primary_email: primaryEmail,
    role_id: Role.Alumni,
    auth_redirect_url: authRedirectURL,
    birth_year: birthYear,
    provider_name: providerName,
    is_reffered: inviteeReferralCodeValue,
    referred_by: inviteeUserID,
    identity_provider_user_id: userId,
    config: {
      introductoryData: true,
      onboardingSeries: true,
      welcomePopup: true,
      emailPreferences: {
        writingReminders: {
          frequency: WritingRemindersFrequency.Monthly,
          startDate: new Date(),
        },
        memoryActivities: true,
        generalUpdates: true,
        newOffers: true,
      },
    },
    is_summer_update_sent: true,
  };
};

const mapSignInData = (body) => {
  const { email, password } = body;
  return {
    email,
    password,
  };
};

const mapSignUpRequestData = (body) => {
  const {
    email,
    password,
    firstName,
    lastName,
    birthYear,
    authRedirectURL,
    inviteToken,
    isVerified,
  } = body;
  return {
    email,
    password,
    firstName,
    lastName,
    birthYear,
    authRedirectURL,
    inviteToken,
    isVerified,
  };
};

const mapSignUpResponseData = (responseData) => {
  const { username, confirmStatus, uid } = responseData;
  return {
    username,
    userConfirmed: confirmStatus,
    userSub: uid,
  };
};

const mapUserSignUpData = (
  cognitoUser,
  encryptedPassword,
  authRedirectURL,
  referralCode,
  inviteeUserID,
  inviteeReferralCode
) => {
  let userStatusToUpdate;
  const { Username, UserAttributes, UserCreateDate, UserStatus } = cognitoUser;

  const UserAttribute = UserAttributes.reduce(function (preVal, curVal) {
    const obj = preVal;
    const keyName = curVal.Name.includes(':')
      ? curVal.Name.replace(':', '_')
      : curVal.Name;
    obj[keyName] = curVal.Value;
    return obj;
  }, Object.create(null));

  /* eslint-disable camelcase */
  const { given_name, family_name, email, custom_birthyear } = UserAttribute;

  switch (UserStatus) {
    case CognitoAccountStatus.Confirmed:
      userStatusToUpdate = UserStatusType.ActiveWithLimitedAccess;
      break;
    case CognitoAccountStatus.UnConfirmed:
      userStatusToUpdate = UserStatusType.InActive;
      break;
    default:
      userStatusToUpdate = UserStatusType.InActive;
  }

  let inviteeReferralCodeValue = false;
  if (inviteeReferralCode) {
    inviteeReferralCodeValue = true;
  }

  return {
    cognito_uid: Username,
    registered_at: UserCreateDate,
    status: userStatusToUpdate,
    referral_code: referralCode,
    /* eslint-disable camelcase */
    first_name: given_name,
    /* eslint-disable camelcase */
    last_name: family_name,
    primary_email: email,
    role_id: Role.Alumni,
    password: encryptedPassword,
    birth_year: custom_birthyear,
    auth_redirect_url: authRedirectURL,
    provider_name: IdentityProvider.Cognito,
    is_reffered: inviteeReferralCodeValue,
    referred_by: inviteeUserID,
    config: {
      introductoryData: true,
      onboardingSeries: true,
      welcomePopup: true,
      emailPreferences: {
        writingReminders: {
          frequency: WritingRemindersFrequency.Monthly,
          startDate: new Date(),
        },
        memoryActivities: true,
        generalUpdates: true,
        newOffers: true,
      },
    },
    // remove after we send the
    is_summer_update_sent: true,
  };
};

const mapUpdateUserStatusData = (body) => {
  const { email } = body;
  return {
    email,
  };
};

const mapUpdateUserPasswordData = (cognitoUser, encryptedPassword) => {
  const { Username } = cognitoUser;
  return {
    cognito_uid: Username,
    password: encryptedPassword,
    is_verification_code_used: true,
    is_migrated: false,
    status: true,
  };
};

const mapUserPasswordData = (encryptedPassword) => {
  return {
    password: encryptedPassword,
    is_migrated: false,
    is_password_changed_forcefully: false,
  };
};

async function replaceBgUrlsWithPresignedUrls(contents) {
  const value = await getPreSignedUrlForBgImage(contents);
  return value;
}

async function replaceProfilePicUrlsWithPresignedUrls(contents) {
  const value = await getPreSignedUrlForProfilePic(contents);
  return value;
}

async function mapUserDetailObjectForFriendList(response, usersArrData) {
  // For each user in the response, match with the status from usersArrData
  const userDetails = response.rows.map(async (item) => {
    // Find the corresponding status for the userID
    const users = usersArrData.find((user) => user.userID === item.cognito_uid);
    return {
      name: {
        first: item.first_name,
        last: item.last_name,
      },
      bio: item.bio,
      userID: item.cognito_uid,
      profilePicture: item.profile_picture.upload
        ? `${USER_SERVICE_API_HOSTNAME}/api/v1/users/profilepicture/${item.cognito_uid}`
        : '',
      status: users.status, // Assign status from usersArrData ::Akshay Sharma
    };
  });

  return Promise.all(userDetails);
}

async function mapUserObjectForFriendList(response) {
  const userDetails = response.rows.map(async (item) => ({
    name: {
      first: item.User.first_name,
      last: item.User.last_name,
    },
    bio: item.User.bio,
    userID: item.User.cognito_uid,
    profilePicture: item.User.profile_picture.upload
      ? `${USER_SERVICE_API_HOSTNAME}/api/v1/users/profilepicture/${item.User.cognito_uid}`
      : '',
  }));
  return Promise.all(userDetails);
}

const mapUpdateUserProfileData = (body) => {
  const { firstName, lastName, birthYear } = body;
  return {
    first_name: firstName,
    last_name: lastName,
    birth_year: birthYear,
  };
};

const mapResendConfirmEmail = (body) => {
  const { email } = body;
  return {
    email,
  };
};

const mapResendActivationEmailData = (cognitoUser) => {
  let userStatusToUpdate;
  const { Username, UserAttributes, UserStatus } = cognitoUser;

  const UserAttribute = UserAttributes.reduce(function (preVal, curVal) {
    const obj = preVal;
    const keyName = curVal.Name.includes(':')
      ? curVal.Name.replace(':', '_')
      : curVal.Name;
    obj[keyName] = curVal.Value;
    return obj;
  }, Object.create(null));

  /* eslint-disable camelcase */
  const { email } = UserAttribute;

  switch (UserStatus) {
    case CognitoAccountStatus.Confirmed:
      userStatusToUpdate = UserStatusType.Active;
      break;
    case CognitoAccountStatus.UnConfirmed:
      userStatusToUpdate = UserStatusType.InActive;
      break;
    default:
      userStatusToUpdate = UserStatusType.InActive;
  }
  return {
    cognito_uid: Username,
    status: userStatusToUpdate,
    primary_email: email,
  };
};

const filterResponseData = (usersData) => {
  const filterData = usersData.map((item) => ({
    name: item.name,
    userID: item.userID,
    bio: item.bio,
    profilePicture: item.profilePicture,
    roleID: item.roleID,
  }));
  return filterData;
};

const mapChangeEmailData = (username, newEmail) => {
  return {
    cognito_uid: username,
    primary_email: newEmail,
    change_email_request: false,
    new_email: null,
  };
};

const mapUserConfigData = (userConfig) => {
  return {
    firstName: userConfig.first_name,
    lastName: userConfig.last_name,
    email: userConfig.primary_email,
    config: userConfig.config,
    id: userConfig.id,
    userID: userConfig.cognito_uid,
  };
};

const createDataForSubscription = (response) => {
  const userDetails = response.map((item) => ({
    cognitoUid: item.userID,
    email: item.email,
    firstName: item.name.first,
    lastName: item.name.last,
    birthYear: item.birthYear,
    providerName: item.providerName,
  }));
  return userDetails;
};

const cognitoUserDataForSubscription = (response) => {
  const userDetails = response.map((item) => ({
    email: item.email,
    firstName: item.first_name,
    lastName: item.last_name,
  }));
  return userDetails;
};

const mapBackgroungImageData = (urlPath) => {
  return {
    invite_background_image: urlPath,
  };
};

const mapInviteImageData = (userData) => {
  return {
    inviteImageUrl: userData.invite_background_image,
  };
};
const mapMigratedUserSignUpData = (
  cognitoUser,
  encryptedPassword,
  referralCode,
  status
) => {
  const { Username, UserAttributes, UserCreateDate } = cognitoUser;

  const UserAttribute = UserAttributes.reduce(function (preVal, curVal) {
    const obj = preVal;
    const keyName = curVal.Name.includes(':')
      ? curVal.Name.replace(':', '_')
      : curVal.Name;
    obj[keyName] = curVal.Value;
    return obj;
  }, Object.create(null));

  /* eslint-disable camelcase */
  const { given_name, family_name, email, custom_birthyear } = UserAttribute;
  return {
    cognito_uid: Username,
    registered_at: UserCreateDate,
    status,
    referral_code: referralCode,
    /* eslint-disable camelcase */
    first_name: given_name,
    /* eslint-disable camelcase */
    last_name: family_name,
    primary_email: email,
    role_id: Role.Alumni,
    password: encryptedPassword,
    birth_year: custom_birthyear,
    provider_name: IdentityProvider.Cognito,
    is_migrated: MigratedUser.OldAppUser,
    is_msm_user: MigratedUser.OldAppUser,
  };
};

const mapDataForUserAlreadyExistOnCognito = (userData) => {
  return [
    {
      cognitoUid: userData.cognito_uid,
      email: userData.primary_email,
      firsName: userData.first_name,
      lastName: userData.last_name,
      birthYear: userData.birth_year,
      providerName: userData.provider_name,
    },
  ];
};

const customErrorMessagesHandler = (code, errMessage, customError) => {
  return {
    code,
    message: errMessage,
    customErrorCode: customError,
  };
};

const mapReferralInvitationUserData = (userData) => {
  return {
    fullName: `${userData.first_name} ${userData.last_name}` || null,
    referralCode: userData.referral_code || null,
    backgroundImageUrlPath: userData.invite_background_image,
    referralID: userData.cognito_uid,
  };
};

const mapUserData = (userData) => {
  return {
    identityProviderType: userData.provider_name,
    isMigrated: !!userData.is_migrated,
    isDeleted: userData.status === UserStatusType.Deleted,
  };
};

const mapExistingAddCognitoUserData = (body) => {
  const { sub, providerName, userId } = body;
  return {
    cognito_uid: sub,
    provider_name: providerName,
    is_migrated: false,
    identity_provider_user_id: userId,
  };
};

const mapResetPasswordForMigratedUser = (body) => {
  const { email, newPassword, isMigrated } = body;
  return {
    email,
    isMigrated,
    password: MIGRATED_USER_DEFAULT_PASSWORD,
    newPassword,
  };
};

const mapSignInDataForMigratedUser = (body) => {
  const { email, newPassword } = body;
  return {
    email,
    password: newPassword,
  };
};

const mapExistingUserData = (userID) => {
  return {
    cognito_uid: userID,
    provider_name: IdentityProvider.Cognito,
    is_migrated: false,
    identity_provider_user_id: null,
  };
};

const mapSignUpWithDefaultPasswordData = (
  cognitoUser,
  encryptedPassword,
  referralCode
) => {
  let userStatusToUpdate;
  const { Username, UserAttributes, UserCreateDate, UserStatus } = cognitoUser;

  const UserAttribute = UserAttributes.reduce(function (preVal, curVal) {
    const obj = preVal;
    const keyName = curVal.Name.includes(':')
      ? curVal.Name.replace(':', '_')
      : curVal.Name;
    obj[keyName] = curVal.Value;
    return obj;
  }, Object.create(null));

  /* eslint-disable camelcase */
  const { given_name, family_name, email, custom_birthyear } = UserAttribute;

  if (UserStatus) {
    userStatusToUpdate = UserStatusType.Active;
  } else {
    userStatusToUpdate = UserStatusType.InActive;
  }

  return {
    cognito_uid: Username,
    registered_at: UserCreateDate,
    status: userStatusToUpdate,
    referral_code: referralCode,
    /* eslint-disable camelcase */
    first_name: given_name,
    /* eslint-disable camelcase */
    last_name: family_name,
    primary_email: email,
    role_id: Role.Alumni,
    password: encryptedPassword,
    birth_year: custom_birthyear,
    provider_name: IdentityProvider.Cognito,
    is_password_changed_forcefully:
      SignUpUserWithDefaultPassword.ForcePasswordChange,
    config: {
      introductoryData: true,
      onboardingSeries: true,
      welcomePopup: true,
      emailPreferences: {
        writingReminders: {
          frequency: WritingRemindersFrequency.Monthly,
          startDate: new Date(),
        },
        memoryActivities: true,
        generalUpdates: true,
        newOffers: true,
      },
    },
    verified_at: new Date(),
  };
};

const mapDataToCreateFriend = (userID, friendID) => {
  return {
    requester_id: userID,
    requestee_id: friendID,
    is_approved: 2,
  };
};

const mappedUserCachedData = (response) => {
  const userDetails = response.map((item) => ({
    cognitoUid: item.userID,
    email: item.email,
    firstName: item.name.first,
    lastName: item.name.last,
    birthYear: item.birthYear,
    providerName: item.providerName,
  }));
  return userDetails;
};

const updateIsMigrated = (body) => {
  const { sub } = body;
  return {
    cognito_uid: sub,
    is_migrated: false,
  };
};

const updateIsMigratedAndProviderName = (body) => {
  const { sub, providerName } = body;
  return {
    cognito_uid: sub,
    is_migrated: false,
    provider_name: providerName,
  };
};

const updateIsMigratedValue = () => {
  return {
    is_migrated: false,
  };
};

const mapUserNavigationData = (navigationResult) => {
  const { friendTab, notificationTab } = navigationResult.left_navbar;
  return {
    friendTab,
    notificationTab,
  };
};

const mapExistingAddCognitoUserForAppleUser = (body) => {
  const { sub, providerName, userId, email } = body;
  return {
    cognito_uid: sub,
    provider_name: providerName,
    is_migrated: false,
    identity_provider_user_id: userId,
    primary_email: email,
  };
};

async function sendFirstEmailInWelcomeSeries(userData) {
  try {
    const { email, userID } = userData;
    const token = generateUnsubscribeToken(userID);
    const unsubscribeURL = `${WEBAPP_BASE_URL}/unsubscribe?userID=${userID}&token=${token}&emailtype=ALL`;
    const templateID = Notification.WelcomeSeriesMail1;
    const emailTemplateInfo = {
      data: { unsubscribeURL },
      templateID,
      groupID: undefined, // no group id needed. Internally managing subscriptions
      previewText: '', // would be used from tempalate in sendgrid.
    };
    const from = {
      emailId: 'arnold@mystoriesmatter.com',
      senderId: 'Arnie Papp',
    };
    const emailService = new EmailService();
    await emailService.sendMailWithDynamicTemplate(
      null,
      email,
      '',
      emailTemplateInfo,
      from
    );
  } catch (error) {
    throw new Error(error);
  }
}

module.exports = {
  mapResponseData,
  mapForgotPasswordData,
  mapResetPasswordData,
  mapConfirmSignUpRequestData,
  mapConfirmSignupData,
  mapConfirmPasswordData,
  mapResendConfirmCodeData,
  mapAddCognitoUserData,
  mapSignInData,
  mapSignUpRequestData,
  mapSignUpResponseData,
  mapUserSignUpData,
  mapUpdateUserStatusData,
  mapUpdateUserPasswordData,
  mapUserDetailObjectForFriendList,
  mapUpdateUserProfileData,
  mapResendConfirmEmail,
  mapResendActivationEmailData,
  mapUserObjectForFriendList,
  mapUserPasswordData,
  filterResponseData,
  mapChangeEmailData,
  mapUserConfigData,
  createDataForSubscription,
  cognitoUserDataForSubscription,
  mapBackgroungImageData,
  mapInviteImageData,
  mapMigratedUserSignUpData,
  mapDataForUserAlreadyExistOnCognito,
  customErrorMessagesHandler,
  mapReferralInvitationUserData,
  replaceBgUrlsWithPresignedUrls,
  replaceProfilePicUrlsWithPresignedUrls,
  mapExistingAddCognitoUserData,
  mapUserData,
  mapResetPasswordForMigratedUser,
  mapSignInDataForMigratedUser,
  mapExistingUserData,
  mapSignUpWithDefaultPasswordData,
  mapDataToCreateFriend,
  mappedUserCachedData,
  updateIsMigrated,
  updateIsMigratedValue,
  mapUserNavigationData,
  updateIsMigratedAndProviderName,
  mapExistingAddCognitoUserForAppleUser,
  sendFirstEmailInWelcomeSeries,
};
