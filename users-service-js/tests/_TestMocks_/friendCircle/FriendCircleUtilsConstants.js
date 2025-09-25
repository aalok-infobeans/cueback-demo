const mockCreateCircleRequest = {
  circleName: 'Company',
  creatorUid: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
};

const mockCreateCircleResponse = {
  cognito_uid: '5bfb6c05-95ba-4145-bc60-9a28c30d536f',
};

const mockCreateCircleMapResponse = {
  id: 1,
  name: 'Company',
  creator: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
  updated_at: '2022-08-03T12:45:26.566Z',
  created_at: '2022-08-03T12:45:26.566Z',
};

const mockUpdateCircleRequest = {
  circleName: 'Company',
  params: {
    collectionID: 1,
  },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  headers: {
    apptype: 0,
  },
};
const mockUpdateCircleResponse = [1];

const mockGetCircleRequest = {
  query: {
    pageIndex: 1,
    pageSize: 1,
  },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  body: {},
  params: {
    creator: 'f358c09d-dbf4-44b6-b3e1-9bc6b6021f00',
  },
  headers: {
    apptype: 0,
  },
};

const mockGetCircleResponse = {
  data: [
    {
      id: 1,
      name: 'Tour',
      creator: 'f358c09d-dbf4-44b6-b3e1-9bc6b6021f00',
      updated_at: '2022-08-03T12:45:26.566Z',
      created_at: '2022-08-03T12:45:26.566Z',
    },
  ],
  message: 'Data fetched successfully.',
  code: 200,
};

const mockCreateFriendInCircleRequest = {
  friendCircleID: 1,
  friendID: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
};

const mockCreateFriendInCircleResponseOne = {
  id: 1,
  name: 'Company',
  creator: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  created_at: '2022-09-20T08:17:11.000Z',
  updated_at: '2022-09-20T08:17:11.000Z',
};

const mockCreateFriendInCircleResponseTwo = {
  id: 1,
  requester_id: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  requestee_id: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
  is_approved: 2,
  created_at: '2022-09-20T07:58:06.000Z',
  updated_at: '2022-09-20T08:13:39.000Z',
};

const mockCreateFriendInCircleResponseThree = {
  data: {},
  msgCode: 'FRIEND_ADDED_INTO_CIRCLE',
};

const mockDeleteCircleRequest = {
  params: {
    circleID: 1,
  },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  headers: {
    apptype: 0,
  },
};

const mockRemoveFriendFromCircleRequest = {
  body: {
    friendCircleID: 1,
    friendID: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
  },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
};

const mockRemoveFriendFromCircleResponse = {
  id: 1,
  creator: '71f11116-db38-4cc5-8d41-fa349792d675',
  'FriendInCircles.friend_circle_id': 1,
  'FriendInCircles.user_id': '71f11116-db38-4cc5-8d41-fa349792d677',
};
const mockRemoveFriendFromCircleResponseOne = 1;

const mockRemoveCircleResponse = 1;
const mockRemoveCircleResponseOne = 0;

const mockGetFriendFromCircleRequest = {
  query: {
    pageIndex: 1,
    pageSize: 1,
  },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  body: {},
  params: {
    circleID: 1,
  },
  headers: {
    apptype: 0,
  },
};
const mockGetFriendFromCircleResponse = {
  data: [
    {
      id: 1,
      friend_circle_id: 10,
      user_id: '71f11116-db38-4cc5-8d41-fa349792d679',
      created_at: '2022-08-03T12:45:26.566Z',
      updated_at: '2022-08-03T12:45:26.566Z',
    },
  ],
};
const mockGetFriendFromCircleResponseOne = {
  id: 1,
  name: 'Diwali2022',
  creator: '71f11116-db38-4cc5-8d41-fa349792d675',
  created_at: '2022-11-04T07:22:23.000Z',
  updated_at: '2022-11-04T07:22:23.000Z',
};

module.exports = {
  mockCreateCircleRequest,
  mockCreateCircleResponse,
  mockCreateCircleMapResponse,
  mockUpdateCircleRequest,
  mockUpdateCircleResponse,
  mockGetCircleRequest,
  mockGetCircleResponse,
  mockCreateFriendInCircleRequest,
  mockCreateFriendInCircleResponseOne,
  mockCreateFriendInCircleResponseTwo,
  mockCreateFriendInCircleResponseThree,
  mockDeleteCircleRequest,
  mockRemoveFriendFromCircleRequest,
  mockRemoveFriendFromCircleResponse,
  mockRemoveFriendFromCircleResponseOne,
  mockRemoveCircleResponse,
  mockRemoveCircleResponseOne,
  mockGetFriendFromCircleRequest,
  mockGetFriendFromCircleResponse,
  mockGetFriendFromCircleResponseOne,
};
