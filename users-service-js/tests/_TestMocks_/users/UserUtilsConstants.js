const mockGetUsersRequest = {
  params: {
    userId: 'f358c09d-dbf4-44b6-b3e1-9bc6b6021f00',
  },
  query: {
    status: 'CONFIRMED',
  },
  user: {
    sub: 'f358c09d-dbf4-44b6-b3e1-9bc6b6021f00',
  },
  headers: {
    apptype: 0,
  },
};

const mockGetUsersResponse = {
  count: 1,
  rows: [
    {
      id: 1,
      cognito_uid: '71f11116-db38-4cc5-8d41-fa349792d681',
      first_name: 'Madhav',
      middle_name: null,
      last_name: 'Singh',
      mobile: null,
      primary_email: 'madhav.singh@infobeans.com',
      secondary_email: null,
      registered_at: null,
      last_login_at: null,
      dormetory_id: null,
      state_id: null,
      country_id: null,
      role_id: 1,
      referral_code: 'cognito_fsvko',
      is_reffered: null,
      address1: null,
      address2: null,
      status: 1,
      zip_code: null,
      device_id: null,
      created_at: '2022-09-30T06:29:12.000Z',
      updated_at: '2022-09-30T06:29:12.000Z',
    },
  ],
};

const mockGetUsersRequest2 = {
  params: {
    userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
  },
  body: {
    introductoryData: true,
  },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  headers: {
    apptype: 0,
  },
};

const mockGetUserConfigResponse = { config: { introductoryData: true } };

const mockEditUserProfileRequest = {
  params: {
    userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
  },
  body: {
    email: 'madhav.singh@infobeans.com',
    firstName: 'sawan',
    lastName: 'singh',
    birthYear: '2023',
    profilePicture: {
      providerName: 'upload',
      path: '/aws/s3/bucket/profile/test2.img',
    },
  },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
};

const mockEditUserProfileResponse = [1];

const mockSaveBackgroundImageRequest = {
  file: {
    fieldname: 'inviteBackgroundImage',
    originalname: 'ne.jpg',
    encoding: '7bit',
    mimetype: 'image/jpeg',
    destination: 'uploads/raw/',
    filename: 'inviteBackgroundImage-1686310964547-202224753.jpg',
    path: 'uploads/raw/inviteBackgroundImage-1686310964547-202224753.jpg',
    size: 67914,
  },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
};

const mockGetBackgroundImageRequest = {
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  params: {
    userId: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  file: {
    fieldname: 'inviteBackgroundImage',
    originalname: 'ne.jpg',
    encoding: '7bit',
    mimetype: 'image/jpeg',
    destination: 'uploads/raw/',
    filename: 'inviteBackgroundImage-1686310964547-202224753.jpg',
    path: 'uploads/raw/inviteBackgroundImage-1686310964547-202224753.jpg',
    size: 67914,
  },
};
const mockRemoveUserFromUnsubscribeGroupRequest = {
  body: {
    emailID: 'oldappuser@mailinator.com',
    notificationName: 'writingReminder',
  },
  user: {
    email: 'oldappuser@mailinator.com',
  },
};

const mockResetInviteBackgroundImageRequest = {
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
};

const getReferralInviteDetailRequest = {
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  params: {
    token:
      'ZmExMDFiOTgtNzk0OS00MmNiLWIwN2QtMjIxZDNjMzI5OWJkOnJhamF0QG1haWxpbmF0b3IuY29tOjE2ODM3MjYzNTI=',
  },
};

module.exports = {
  mockGetUsersRequest,
  mockGetUsersResponse,
  mockGetUserConfigResponse,
  mockGetUsersRequest2,
  mockEditUserProfileRequest,
  mockEditUserProfileResponse,
  mockSaveBackgroundImageRequest,
  mockGetBackgroundImageRequest,
  mockRemoveUserFromUnsubscribeGroupRequest,
  mockResetInviteBackgroundImageRequest,
  getReferralInviteDetailRequest,
};
