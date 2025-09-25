const mockPatchNotificationRequest = {
  body: {
    notificationType: 2,
    notificationFlag: 3,
  },
  params: {
    id: 'y683568356',
  },
  headers: {
    apptype: 2,
    platform: '1',
    username: 'admin',
    password: 'admin',
  },
  user: {
    'custom:birthyear': '1980',
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
    'cognito:groups': ['members'],
    email_verified: true,
    given_name: 'Santosh',
    event_id: '15414742-8114-4bd8-b9ce-7612244d71a2',
    token_use: 'id',
    auth_time: 1662532020,
    name: 'Santosh Parate',
    exp: 1662671295,
    iat: 1662667696,
    family_name: 'Parate',
    jti: 'ad899a7a-2c14-4efe-8b63-673430206fbe',
    email: 'santosh.parate@infobeans.com',
  },
  t: () => {
    return 'Notifications updated successfully';
  },
};

const mockGetNotificationsRequest = {
  headers: {
    apptype: 0,
    platform: '1',
  },
  query: {
    pageIndex: 0,
    pageSize: 20,
  },
  user: {
    'custom:birthyear': '1980',
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
    'cognito:groups': ['members'],
    email_verified: true,
    given_name: 'Santosh',
    event_id: '15414742-8114-4bd8-b9ce-7612244d71a2',
    token_use: 'id',
    auth_time: 1662532020,
    name: 'Santosh Parate',
    exp: 1662671295,
    iat: 1662667696,
    family_name: 'Parate',
    jti: 'ad899a7a-2c14-4efe-8b63-673430206fbe',
    email: 'santosh.parate@infobeans.com',
  },
  t: () => {
    return 'Notifications fetched successfully';
  },
  allNotification: [],
};

const mockPostNotificationRequest = {
  body: {
    fromUserId: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
    toUserId: 'eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2',
    notificationType: 2,
  },
  headers: {
    apptype: 2,
    platform: '1',
    username: 'admin',
    password: 'admin',
  },
  user: {
    'custom:birthyear': '1980',
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
    'cognito:groups': ['members'],
    email_verified: true,
    given_name: 'Santosh',
    event_id: '15414742-8114-4bd8-b9ce-7612244d71a2',
    token_use: 'id',
    auth_time: 1662532020,
    name: 'Santosh Parate',
    exp: 1662671295,
    iat: 1662667696,
    family_name: 'Parate',
    jti: 'ad899a7a-2c14-4efe-8b63-673430206fbe',
    email: 'santosh.parate@infobeans.com',
  },
  t: () => {
    return 'Notifications created successfully';
  },
};

const mockCreateNotificationResponse = {
  to_user_id: 'eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2',
  from_user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
  created_at: '2023-07-17T19:40:23.414Z',
  updated_at: '2023-07-17T19:40:23.414Z',
};

const mockFindNotificationsResponse = [
  {
    dataValues: {
      id: 4,
      memory_id: null,
      notification_type_id: 2,
      from_user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
      to_user_id: 'eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2',
      mail_status: false,
      flag_id: 1,
      created_at: '2023-07-17T19:40:23.000Z',
      updated_at: '2023-07-17T19:40:23.000Z',
      NotificationType: {
        dataValues: {
          id: 2,
          title: 'FriendRequestAccepted',
          status: true,
          template:
            '{fromUser} accepted your friend request! You can now begin sharing memories with one another.',
          created_at: '2023-07-12T17:19:32.000Z',
          updated_at: '2023-07-12T17:19:32.000Z',
        },
      },
    },
  },
];

const mockGetUserByCognitoIdResponse = {
  data: [
    {
      name: {
        first: 'Santosh2',
        last: 'Parate',
      },
      userID: 'eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2',
      bio: 'Example bio',
      profilePicture: {
        upload:
          'https://msm-dev-profile-pics.s3.amazonaws.com/eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2-1689192866440.jpg',
      },
      roleID: 1,
    },
  ],
};

module.exports = {
  mockGetNotificationsRequest,
  mockFindNotificationsResponse,
  mockGetUserByCognitoIdResponse,
  mockPostNotificationRequest,
  mockCreateNotificationResponse,
  mockPatchNotificationRequest,
};
