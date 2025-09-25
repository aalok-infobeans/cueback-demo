const memoryDescription = {
  type: 'doc',
  content: [
    {
      type: 'heading',
      attrs: {
        level: 1,
      },
      content: [
        {
          type: 'text',
          marks: [
            {
              type: 'highlight',
              attrs: {
                color: '#e8dcd7',
              },
            },
          ],
          text: 'This is a title of memory',
        },
        {
          type: 'hardBreak',
          marks: [
            {
              type: 'highlight',
              attrs: {
                color: '#e8dcd7',
              },
            },
          ],
        },
      ],
    },
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          marks: [
            {
              type: 'highlight',
              attrs: {
                color: '#e8dcd7',
              },
            },
          ],
          text: 'This is the content/body of memory',
        },
        {
          type: 'hardBreak',
          marks: [
            {
              type: 'highlight',
              attrs: {
                color: '#e8dcd7',
              },
            },
          ],
        },
        {
          type: 'hardBreak',
          marks: [
            {
              type: 'highlight',
              attrs: {
                color: '#e8dcd7',
              },
            },
          ],
        },
        {
          type: 'text',
          marks: [
            {
              type: 'highlight',
              attrs: {
                color: '#e8dcd7',
              },
            },
          ],
          text: 'below this line we have an inline image',
        },
        {
          type: 'hardBreak',
          marks: [
            {
              type: 'highlight',
              attrs: {
                color: '#e8dcd7',
              },
            },
          ],
        },
        {
          type: 'hardBreak',
          marks: [
            {
              type: 'highlight',
              attrs: {
                color: '#e8dcd7',
              },
            },
          ],
        },
      ],
    },
  ],
};

const createMemoryObject = {
  title: 'Kite Ride 6',
  content: memoryDescription,
  isImage: false,
  isDigitalArchive: false,
  visibility: 2,
  whoElseWasThere: [
    '506e4f2d-0da7-493f-82ca-00f123c57368',
    '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
  ],
  location: 'Indore',
  hasTag: false,
  tags: [],
  allowComment: true,
  isCollaborative: false,
  collaborators: [],
  previewImage: '',
  media: [],
  imageCount: 2,
  promptType: 2,
  promptID: 1245,
  status: 2,
  mindpopID: 123,
  author: '506e4f2d-0da7-493f-82ca-00f123c57368',
  occurred: '2020-08-10',
  selectedFriends: [
    '506e4f2d-0da7-493f-82ca-00f123c57368',
    '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
  ],
  collectionID: [5, 7],
  commentCount: 0,
};
const memoryId = 10;
const selectedFriends = [
  '506e4f2d-0da7-493f-82ca-00f123c57368',
  '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
];
const selectedFriendsAndMemoryIdObject = [
  { user_id: '506e4f2d-0da7-493f-82ca-00f123c57368', memory_id: memoryId },
  { user_id: '3b0e5363-e90e-4bd7-bfa4-65135f2843b3', memory_id: memoryId },
];

const whoElseWasThere = [
  '506e4f2d-0da7-493f-82ca-00f123c57368',
  '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
];
const selectedwhoElseWasThereAndMemoryIdObject = [
  { user_id: '506e4f2d-0da7-493f-82ca-00f123c57368', memory_id: memoryId },
  { user_id: '3b0e5363-e90e-4bd7-bfa4-65135f2843b3', memory_id: memoryId },
];
const collaborators = [
  '506e4f2d-0da7-493f-82ca-00f123c57368',
  '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
];
const collaboratorsAndMemoryIdObject = [
  { user_id: '506e4f2d-0da7-493f-82ca-00f123c57368', memory_id: memoryId },
  { user_id: '3b0e5363-e90e-4bd7-bfa4-65135f2843b3', memory_id: memoryId },
];
const createMemoryMappedObject = {
  subject: 'Kite Ride 6',
  description: JSON.stringify(memoryDescription),
  is_image: false,
  is_digital_archive: false,
  whocansee: 2,
  whoelsewasthere: true,
  location: 'Indore',
  is_tag: false,
  allow_comment: true,
  is_collaborator: false,
  prompt_type: 2,
  prompt_id: 1245,
  status: 2,
  mindpop_id: 123,
  owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
  date: '2020-08-10',
};
const createAndUpdateMemoryMappedObject = {
  id: memoryId,
  subject: 'Kite Ride 6',
  description: JSON.stringify(memoryDescription),
  is_image: true,
  is_digital_archive: false,
  whocansee: 2,
  MemoryWhoElseWasTheres: [
    {
      user_id: '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
    },
  ],
  location: 'Indore',
  is_tag: false,
  tags: [],
  allow_comment: true,
  is_collaborator: false,
  previewImage: '',
  media: [],
  imageCount: 0,
  prompt_type: 2,
  prompt_id: 1245,
  status: 2,
  mindpop_id: 123,
  owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
  date: '2020-08-10T00:00:00.000Z',
  published_at: '',
  updated_at: '2022-08-01T11:10:04.636Z',
  created_at: '2022-08-01T11:10:04.636Z',
  latitude: 1234,
  longitude: -3456,
  MemoryShares: [
    {
      user_id: '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
    },
  ],
  MemoryIntoCollections: [
    {
      collection_id: 5,
      memory_id: 10,
    },
    {
      collection_id: 7,
      memory_id: 10,
    },
  ],
  commentCount: 0,
  oldCueNID: '',
};

// With no WhoElsewasThere and MemoryShares(Selected firends)

const createAndUpdateMemoryMappedObject2 = {
  id: memoryId,
  subject: 'Kite Ride 6',
  description: JSON.stringify(memoryDescription),
  is_image: true,
  is_digital_archive: false,
  whocansee: 2,
  MemoryWhoElseWasTheres: [],
  location: 'Indore',
  is_tag: false,
  tags: [],
  allow_comment: true,
  is_collaborator: false,
  previewImage: '',
  media: [],
  imageCount: 0,
  prompt_type: 2,
  prompt_id: 1245,
  status: 2,
  mindpop_id: 123,
  owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
  date: '2020-08-10T00:00:00.000Z',
  published_at: '',
  updated_at: '2022-08-01T11:10:04.636Z',
  created_at: '2022-08-01T11:10:04.636Z',
  latitude: 1234,
  longitude: -3456,
  MemoryShares: [],
  MemoryIntoCollections: [],
  commentCount: 0,
  oldCueNID: '',
};

const mapResponseDataObject = [
  {
    memoryID: '9x834x0347',
    title: 'Kite Ride 6',
    body: {
      content: memoryDescription,
      preview:
        'This is the content/body of memorybelow this line we have an inline image.',
    },
    isImage: true,
    isDigitalArchive: false,
    visibility: 2,
    whoElseWasThere: [
      {
        user_id: '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
      },
    ],
    location: {
      name: 'Indore',
      coordinates: {
        x: 1234,
        y: -3456,
      },
    },
    hasTag: false,
    tags: [],
    allowComment: true,
    isCollaborative: false,
    previewImage: '-',
    media: [],
    imageCount: 0,
    promptType: 2,
    season: '',
    promptID: '7639z59x39',
    prompt: {},
    status: 2,
    mindpopID: 123,
    author: '506e4f2d-0da7-493f-82ca-00f123c57368',
    date: {
      occurred: '2020-08-10T00:00:00.000Z',
      published: null,
      updated: '2022-08-01T11:10:04.636Z',
      created: '2022-08-01T11:10:04.636Z',
    },
    selectedFriends: [
      {
        user_id: '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
      },
    ],
    collections: [
      {
        collection_id: 5,
        memory_id: 10,
      },
      {
        collection_id: 7,
        memory_id: 10,
      },
    ],
    commentCount: 0,
    oldCueNID: '',
  },
];

const mapResponseDataObject2 = [
  {
    memoryID: '9x834x0347',
    title: 'Kite Ride 6',
    body: {
      content: memoryDescription,
      preview:
        'This is the content/body of memorybelow this line we have an inline image.',
    },
    isImage: true,
    isDigitalArchive: false,
    visibility: 2,
    whoElseWasThere: [],
    location: {
      name: 'Indore',
      coordinates: {
        x: 1234,
        y: -3456,
      },
    },
    hasTag: false,
    tags: [],
    allowComment: true,
    isCollaborative: false,
    previewImage: '-',
    media: [],
    imageCount: 0,
    promptType: 2,
    season: '',
    prompt: {},
    promptID: '7639z59x39',
    status: 2,
    mindpopID: 123,
    author: '506e4f2d-0da7-493f-82ca-00f123c57368',
    date: {
      occurred: '2020-08-10T00:00:00.000Z',
      published: null,
      updated: '2022-08-01T11:10:04.636Z',
      created: '2022-08-01T11:10:04.636Z',
    },
    selectedFriends: [],
    collections: [],
    commentCount: 0,
    oldCueNID: '',
  },
];

const previewTextInput =
  '<p>The thought behind to <strong> Kite Ride </strong>was an inspiration to us. We were so exited during the trip planning we were address all the possible cases which will help and support us as an when needed. We almost are ready to kick off the journey but suddenly there was weather change happend. Due to poor visibility we were postponed the trip by 2 days.</p>';
const previewTextOutput =
  'The thought behind to  Kite Ride was an inspiration to us';

const createCollaboratorMappedObject = {
  id: 2,
  memory_id: 51,
  user_id: '6430234c-af4d-4d44-bdac-392f70c44eb0',
  reminded: 0,
  color: 'fefefe',
  action_status: 0,
  last_action_date: '2022-08-22T12:41:17.000Z',
  created_at: '2022-08-22T12:41:17.000Z',
  updated_at: '2022-08-22T12:41:17.000Z',
  user: {
    name: {
      first: 'Raman',
      last: 'Singh',
    },
    bio: 'About me',
    userID: '6430234c-af4d-4d44-bdac-392f70c44eb0',
    roleID: 1,
    status: 1,
    email: 'raman.singh@mailinator.com',
    profilePictures: {
      upload: 'self.png',
      google: 'google.png',
      apple: 'apple.png',
    },
    createdAt: '2022-08-12T12:36:16.000Z',
    updatedAt: '2022-08-12T12:36:16.000Z',
    lastLogin: '2022-08-12T12:36:16.000Z',
    referralCode: 'cognito_19u0m',
    refferedBy: {},
    address: {
      line1: 'A-1',
      line2: 'Street lane',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      zip: '400001',
      coordinates: {
        x: 0,
        y: 0,
      },
    },
  },
};

const mapCollaboratorResponseObject = [
  {
    memoryID: 51,
    reminded: 0,
    color: 'fefefe',
    status: 0,
    user: {
      name: {
        first: 'Raman',
        last: 'Singh',
      },
      bio: 'About me',
      userID: '6430234c-af4d-4d44-bdac-392f70c44eb0',
      roleID: 1,
      status: 1,
      email: 'raman.singh@mailinator.com',
      profilePictures: {
        upload: 'self.png',
        google: 'google.png',
        apple: 'apple.png',
      },
      createdAt: '2022-08-12T12:36:16.000Z',
      updatedAt: '2022-08-12T12:36:16.000Z',
      lastLogin: '2022-08-12T12:36:16.000Z',
      referralCode: 'cognito_19u0m',
      refferedBy: {},
      address: {
        line1: 'A-1',
        line2: 'Street lane',
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
        zip: '400001',
        coordinates: {
          x: 0,
          y: 0,
        },
      },
    },
    date: {
      lastActionDate: '2022-08-22T12:41:17.000Z',
      updated: '2022-08-22T12:41:17.000Z',
      created: '2022-08-22T12:41:17.000Z',
    },
  },
];
const userSeriveReq = { userId: '', header: {} };
const userSeriveResponse = [
  {
    name: {
      first: 'Raman',
      last: 'Singh',
    },
    bio: '',
    userID: '6430234c-af4d-4d44-bdac-392f70c44eb0',
    roleID: 1,
    status: 1,
    email: 'raman.singh@mailinator.com',
    profilePictures: {
      upload: '',
      google: '',
      apple: '',
    },
    createdAt: '-',
    updatedAt: '2022-08-12T12:36:16.000Z',
    lastLogin: null,
    referralCode: 'cognito_19u0m',
    refferedBy: {},
    address: {
      line1: '-',
      line2: '-',
      city: '-',
      state: '-',
      country: '-',
      zip: '-',
      coordinates: {
        x: 0,
        y: 0,
      },
    },
  },
];
const mockAddMemoryToCollectionRequest = {
  body: {
    title: 'Kite Ride 6',
    content: 'The thought behind to Kite Ride was an inspiration to us new',
    isImage: true,
    isDigitalArchive: false,
    visibility: 2,
    whoElseWasThere: [
      '506e4f2d-0da7-493f-82ca-00f123c57368',
      '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
    ],
    location: 'Indore',
    hasTag: false,
    tags: [],
    allowComment: true,
    isCollaborative: false,
    collaborators: [],
    previewImage: '',
    media: [],
    imageCount: 2,
    promptType: 2,
    promptID: 1245,
    status: 2,
    mindpopID: 123,
    author: '506e4f2d-0da7-493f-82ca-00f123c57368',
    occurred: '2020-08-10',
    selectedFriends: [
      '506e4f2d-0da7-493f-82ca-00f123c57368',
      '3b0e5363-e90e-4bd7-bfa4-65135f2843b3',
    ],
    collectionID: ['z7639x3904', '6y430430x5'],
  },
  params: {
    memoryID: '05x36734y6',
  },
};
const mockRemoveMemoryToCollectionRequest = {
  params: {
    memoryID: 'y683583504',
  },
  body: {
    collectionID: ['05x36734y6'],
  },
};
const mockGetMemoriesCollectionRequest = {
  query: {
    pageIndex: 1,
    pageSize: 1,
  },
  body: {},
  params: {
    memoryID: '05x36734y6',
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
};
const mockGetMemoryCollaboratorsUseCaseRequest = {
  query: {
    status: 0,
  },
  params: {
    memoryID: 'y683583504',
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
};

const mockGetMemoryCollaboratorFindResponse = [
  {
    memoryID: 51,
    reminded: 0,
    color: 'fefefe',
    status: 0,
    date: {
      lastActionDate: '2022-08-01T11:10:04.636Z',
      updated: '2022-08-01T11:10:04.636Z',
      created: '2022-08-01T11:10:04.636Z',
    },
  },
];

const mockAddMemoryRequest = {
  body: {
    subject: 'Pachmari Tour Part II',
    description: 'Pachmari Trip  Part II was awesome',
    selectedFriends: ['506e4f2d-0da7-493f-82ca-00f123c57368'],
    visibility: 1,
    isImage: true,
    media: [
      'https://cueback-demo/pdf-test.pdf?key=pdf-test.pdf&isBlackAndWhite=true&colorise=true',
    ],
    isDigitalArchive: true,
    whoCanSee: 1,
    whoElseWasThere: true,
    location: 'Indore',
    isTag: true,
    tags: ['happy', 'sad'],
    allowComment: true,
    isCollaborative: false,
    collectionID: ['05x36734y6'],
    promptType: 1,
    promptId: 1245,
    status: 1,
    mindpopId: 123,
    ownerId: '506e4f2d-0da7-493f-82ca-00f123c57368',
    date: '2022-07-08T10:23:50.078Z',
  },
  headers: {
    apptype: 0,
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
    return 'Error occurred while getLatLong of GoogleMapApi for update memory';
  },
};

const mockAddMemoryObject = [
  {
    subject: 'Kite Ride 6',
    description: 'The thought behind to Kite Ride was an inspiration to us new',
    is_image: true,
    is_digital_archive: false,
    whocansee: 2,
    whoelsewasthere: true,
    location: 'Indore',
    is_tag: false,
    allow_comment: true,
    is_collaborator: false,
    prompt_type: 2,
    prompt_id: 1245,
    status: 2,
    mindpop_id: 123,
    owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
    date: '2020-08-10',
  },
];
const mockMemorySharedData = [
  {
    user_id: '1',
    memory_id: '1',
  },
];
const mockUpdateMemoryResponse = {
  subject: 'Pachmari Tour Part II',
  description: 'Pachmari Trip  Part II was awesome',
  selectedFriends: ['506e4f2d-0da7-493f-82ca-00f123c57368'],
  visibility: 1,
  isImage: true,
  media: [
    'https://cueback-demo/pdf-test.pdf?key=pdf-test.pdf&isBlackAndWhite=true&colorise=true',
  ],
  isDigitalArchive: true,
  whoCanSee: 1,
  whoElseWasThere: true,
  location: 'Indore',
  isTag: false,
  allowComment: true,
  isCollaborative: true,
  collaborators: ['506e4f2d-0da7-493f-82ca-00f123c57368'],
  collectionID: [1],
  promptType: 1,
  promptId: 1245,
  status: 1,
  mindpopId: 123,
  ownerId: '506e4f2d-0da7-493f-82ca-00f123c57368',
  date: '2022-07-08T10:23:50.078Z',
};
const mockUpdateMemoryRequest = {
  params: {
    memoryID: 'y683583504',
  },
  headers: {
    apptype: 0,
  },
  body: {
    subject: 'Pachmari Tour Part II',
    description: 'Pachmari Trip  Part II was awesome',
    selectedFriends: ['506e4f2d-0da7-493f-82ca-00f123c57368'],
    visibility: 1,
    isImage: true,
    media: [
      'https://cueback-demo/pdf-test.pdf?key=pdf-test.pdf&isBlackAndWhite=true&colorise=true',
    ],
    isDigitalArchive: true,
    whoCanSee: 1,
    whoElseWasThere: true,
    location: 'Indore',
    isTag: false,
    allowComment: true,
    isCollaborative: true,
    collaborators: ['506e4f2d-0da7-493f-82ca-00f123c57368'],
    collectionID: ['05x36734y6'],
    promptType: 1,
    promptId: 1245,
    status: 1,
    mindpopId: 123,
    ownerId: '506e4f2d-0da7-493f-82ca-00f123c57368',
    date: '2022-07-08T10:23:50.078Z',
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
    return 'Error occurred while getLatLong of GoogleMapApi for update memory';
  },
};
const mockDeleteMemoryRequest = {
  params: {
    memoryID: '9x834x0347',
  },
  headers: {
    apptype: 0,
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
    return 'Deleting memory failed';
  },
};
const mockGetMemoriesRequest = {
  query: {
    pageIndex: 1,
    pageSize: 1,
    userId: '506e4f2d-0da7-493f-82ca-00f123c57368',
    orderBy: 'title',
    searchTerm: '1',
    status: 1,
  },
  body: {},
  params: {
    memoryID: 'y683583504',
  },
  headers: { apptype: 0 },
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
    return 'Error occurred while get memories';
  },
};
const mockFindMemoriesResponse = {
  rows: [createMemoryMappedObject],
  count: 1,
};

const mockGetMemoriesListRequest = {
  query: {
    pageIndex: 1,
    pageSize: 1,
    orderBy: 'title',
    collectionID: '6y4306430x',
  },
  body: {},
};

const mockGetMemoriesListResponse = {
  Title: 'Alpha',
  Status: 1,
};

const mockRecoverMemoryRequest = {
  params: {
    memoryID: '9x834x0347',
    collectionID: 'z76395x390',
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
    return 'Recover memory failed';
  },
};

const mockGetPromptResponseMemoriesRequest = {
  params: {
    promptID: '8x53x4304z',
  },
  t: () => {
    return 'Something went wrong';
  },
};

const mockGetAllPromptResponseMemoriesResponse = {
  data: [
    {
      body: {
        content: [
          {
            content: [{ text: 'Unit testing memory 110', type: 'text' }],
            type: 'paragraph',
          },
        ],
        type: 'doc',
      },
      createdAt: '2023-07-12T20:31:25.000Z',
      memoryDate: '2020-07-12T07:00:00.000Z',
      memoryId: 110,
      title: 'Memory 110',
    },
  ],
  msgCode: 'DATA_SUCCESS',
};

module.exports = {
  createMemoryObject,
  createMemoryMappedObject,
  selectedFriends,
  selectedFriendsAndMemoryIdObject,
  memoryId,
  mapResponseDataObject,
  createAndUpdateMemoryMappedObject,
  previewTextInput,
  previewTextOutput,
  whoElseWasThere,
  selectedwhoElseWasThereAndMemoryIdObject,
  createAndUpdateMemoryMappedObject2,
  mapResponseDataObject2,
  createCollaboratorMappedObject,
  mapCollaboratorResponseObject,
  collaborators,
  collaboratorsAndMemoryIdObject,
  userSeriveReq,
  userSeriveResponse,
  mockAddMemoryToCollectionRequest,
  mockRemoveMemoryToCollectionRequest,
  mockGetMemoriesCollectionRequest,
  mockGetMemoryCollaboratorsUseCaseRequest,
  mockGetMemoryCollaboratorFindResponse,
  mockAddMemoryRequest,
  mockMemorySharedData,
  mockAddMemoryObject,
  mockUpdateMemoryResponse,
  mockUpdateMemoryRequest,
  mockDeleteMemoryRequest,
  mockGetMemoriesRequest,
  mockFindMemoriesResponse,
  mockGetMemoriesListRequest,
  mockGetMemoriesListResponse,
  mockRecoverMemoryRequest,
  mockGetPromptResponseMemoriesRequest,
  mockGetAllPromptResponseMemoriesResponse,
};
