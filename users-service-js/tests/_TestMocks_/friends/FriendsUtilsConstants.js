const mockSentFriendRequest = {
  query: {
    pageIndex: 1,
    pageSize: 1,
  },
  params: { userID: '71f11116-db38-4cc5-8d41-fa349792d675' },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  headers: {
    apptype: 0,
  },
};
const mockSentFriendResponse = {
  data: [{ requestee_id: 'b2afde25-d0ff-4b7b-8b9f-178aae762466' }],
  message: 'Data fetched successfully.',
  code: 200,
  count: 1,
};

const mockReceiveFriendRequest = {
  query: {
    pageIndex: 1,
    pageSize: 1,
  },
  params: { userID: '71f11116-db38-4cc5-8d41-fa349792d675' },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  headers: {
    apptype: 0,
  },
};
const mockReceiveFriendResponse = {
  data: [{ requester_id: 'b2afde25-d0ff-4b7b-8b9f-178aae762466' }],
  message: 'Data fetched successfully.',
  code: 200,
  count: 1,
};
const mockGetFriendRequest = {
  query: {
    pageIndex: 1,
    pageSize: 1,
  },
  params: { userID: '71f11116-db38-4cc5-8d41-fa349792d675' },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
  headers: {
    apptype: 0,
  },
};

const mockGetFriendResponse = {
  data: [
    {
      name: {
        first: 'Madhav',
        last: 'Singh',
      },
      bio: null,
      userID: '71f11116-db38-4cc5-8d41-fa349792d677',
      profilePictures: {
        apple: '',
        google: '',
        upload: '',
      },
    },
  ],
  message: 'Data fetched successfully.',
  code: 200,
  response: { count: 2 },
};
const mockGetFriendResponseOne = {
  name: {
    first: 'madhav',
    last: 'singh',
  },
  bio: '',
  userID: '71f11116-db38-4cc5-8d41-fa349792d675',
  profilePictures: '',
};

const mockCreateFriendRequest = {
  user: { sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624' },
  requesteeID: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
};

const mockCreateFriendResponse = [
  {
    requester_id: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
    requestee_id: 'b2afde25-d0ff-4b7b-8b9f-178aae762466',
    is_approved: 0,
    created_at: '2022-09-22T13:29:33.000Z',
    updated_at: '2022-09-22T13:29:33.000Z',
  },

  true,
];
const mockCreateFriendSuccessResponse = {
  data: {},
  msgCode: 'FRIEND_REQUEST_SENT',
};

const mockApproveDeclineFriendRequest = {
  body: {
    requesterID: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
    isApproved: 2,
  },
  user: { sub: '71f11116-db38-4cc5-8d41-fa349792d681' },
};

const mockApproveDeclineFriendRequestOne = {
  body: {
    requesterID: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
    isApproved: 1,
  },
  user: { sub: '71f11116-db38-4cc5-8d41-fa349792d681' },
};

const mockApproveDeclineFriendRequestTwo = {
  body: {
    requesterID: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
    isApproved: 3,
  },
  user: { sub: '71f11116-db38-4cc5-8d41-fa349792d681' },
};

const mockApproveDeclineFriendResponse = [
  {
    id: 1,
    requester_id: '71f11116-db38-4cc5-8d41-fa349792d675',
    requestee_id: '71f11116-db38-4cc5-8d41-fa349792d681',
    is_approved: 0,
    created_at: '2022-09-30T06:30:15.000Z',
    updated_at: '2022-10-12T06:57:45.000Z',
  },
];

const mockApproveDeclineFriendResponseOne = [
  {
    id: 1,
    requester_id: '71f11116-db38-4cc5-8d41-fa349792d675',
    requestee_id: '71f11116-db38-4cc5-8d41-fa349792d681',
    is_approved: 2,
    created_at: '2022-09-30T06:30:15.000Z',
    updated_at: '2022-10-12T06:57:45.000Z',
  },
];

const mockApproveDeclineFriendResponseTwo = [
  {
    id: 1,
    requester_id: '71f11116-db38-4cc5-8d41-fa349792d675',
    requestee_id: '71f11116-db38-4cc5-8d41-fa349792d681',
    is_approved: 1,
    created_at: '2022-09-30T06:30:15.000Z',
    updated_at: '2022-10-12T06:57:45.000Z',
  },
];

const mockApproveDeclineFriendResponseThree = [1];
const mockApproveDeclineFriendResponseFour = [0];

const mockApproveDeclineFriendResponseFive = 1;
const mockApproveDeclineFriendResponseSix = 0;

const mockApproveDeclineFriendResponseSeven = [
  {
    id: 1,
    requester_id: '71f11116-db38-4cc5-8d41-fa349792d675',
    requestee_id: '71f11116-db38-4cc5-8d41-fa349792d681',
    is_approved: 3,
    created_at: '2022-09-30T06:30:15.000Z',
    updated_at: '2022-10-12T06:57:45.000Z',
  },
];

const mapToArrayResponse = [
  {
    requester_id: '71f11116-db38-4cc5-8d41-fa349792d675',
    requestee_id: '71f11116-db38-4cc5-8d41-fa349792d681',
  },
];

const mockSearchFriendRequest = {
  query: {
    searchTerm: 'bob',
  },
  params: { userID: '71f11116-db38-4cc5-8d41-fa349792d675' },
  user: {
    sub: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
  },
};

const mockSearchFriendResponse = {
  data: [
    {
      name: {
        first: 'Madhav',
        last: 'Singh',
      },
      bio: null,
      userID: '71f11116-db38-4cc5-8d41-fa349792d677',
      profilePictures: '',
    },
  ],
  message: 'Data fetched successfully.',
  code: 200,
};

const mockSearchFriendResponseOne = {
  mappedData: [
    {
      name: {
        first: 'Madhav',
        last: 'Singh',
      },
      bio: null,
      userID: '71f11116-db38-4cc5-8d41-fa349792d677',
      profilePictures: '',
    },
  ],
  userResultData: { count: 1 },
};

module.exports = {
  mockSentFriendRequest,
  mockSentFriendResponse,
  mockReceiveFriendRequest,
  mockReceiveFriendResponse,
  mockGetFriendRequest,
  mockGetFriendResponse,
  mockGetFriendResponseOne,
  mockCreateFriendRequest,
  mockCreateFriendResponse,
  mockCreateFriendSuccessResponse,
  mockApproveDeclineFriendRequest,
  mockApproveDeclineFriendRequestOne,
  mockApproveDeclineFriendRequestTwo,
  mockApproveDeclineFriendResponse,
  mockApproveDeclineFriendResponseOne,
  mockApproveDeclineFriendResponseTwo,
  mockApproveDeclineFriendResponseThree,
  mockApproveDeclineFriendResponseFour,
  mockApproveDeclineFriendResponseFive,
  mockApproveDeclineFriendResponseSix,
  mockApproveDeclineFriendResponseSeven,
  mapToArrayResponse,
  mockSearchFriendRequest,
  mockSearchFriendResponse,
  mockSearchFriendResponseOne,
};
