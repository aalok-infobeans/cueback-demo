const createCollectionObject = {
  name: 'College',
  userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
  parentID: null,
  isDefault: true,
};

const mapDataObject = {
  name: 'College',
  user_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
  parent_id: null,
  is_default: true,
};

const dbresponseObject = {
  id: 6,
  name: 'School2 Memories',
  user_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
  is_default: true,
  created_at: '2022-08-24T10:16:18.540Z',
  updated_at: '2022-08-24T10:16:18.540Z',
};

const dbmapDataObject = {
  collectionID: '6y430430x5',
  name: 'School2 Memories',
  userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
  isDefault: true,
  createdAt: '2022-08-24T10:16:18.540Z',
  updatedAt: '2022-08-24T10:16:18.540Z',
};

const apiMockResponse = {
  data: {
    collectionID: 6,
    name: 'School2 Memories',
    userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
    parentID: null,
    isDefault: true,
    createdAt: '2022-08-24T10:16:18.540Z',
    updatedAt: '2022-08-24T10:16:18.540Z',
  },
  message: 'Collection added successfully.',
  code: 200,
};

const collectionsObjects = [
  {
    id: 6,
    name: 'School2 Memories',
    user_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
    is_default: true,
    created_at: '2022-08-24T10:16:18.540Z',
    updated_at: '2022-08-24T10:16:18.540Z',
  },
  {
    id: 5,
    name: 'School2 Memories',
    user_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
    parent_id: null,
    is_default: true,
    created_at: '2022-08-24T10:16:18.540Z',
    updated_at: '2022-08-24T10:16:18.540Z',
  },
];
const collectionsResObjects = [
  {
    collectionID: '6y430430x5',
    name: 'School2 Memories',
    userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
    isDefault: true,
    createdAt: '2022-08-24T10:16:18.540Z',
    updatedAt: '2022-08-24T10:16:18.540Z',
  },
  {
    collectionID: 'z7639x3904',
    name: 'School2 Memories',
    userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
    parentID: null,
    isDefault: true,
    createdAt: '2022-08-24T10:16:18.540Z',
    updatedAt: '2022-08-24T10:16:18.540Z',
  },
];

const mapMemoryCollectionDataObj = { memoryID: 10, collectionID: 5 };
const mapMemoryCollectionDataResObj = { memory_id: 10, collection_id: 5 };
const createMemoryCollectionObjRes = [
  { memory_id: 10, collection_id: 2 },
  { memory_id: 10, collection_id: 3 },
  { memory_id: 10, collection_id: 5 },
];
const mapmemoryIntoCollectionResObj = [
  {
    memory_id: 10,
    collection_id: 2,
    created_at: '2022-08-24T10:16:18.540Z',
    updated_at: '2022-08-24T10:16:18.540Z',
    Collection: { name: 'My Collection', is_system: false },
  },
  {
    memory_id: 10,
    collection_id: 3,
    created_at: '2022-08-24T10:16:18.540Z',
    updated_at: '2022-08-24T10:16:18.540Z',
    Collection: { name: 'My Collection', is_system: false },
  },
];

const mappedmemoryIntoCollectionResObj = [
  {
    memoryID: '9x834x0347',
    collectionID: '05x36734y6',
    createdAt: '2022-08-24T10:16:18.540Z',
    updatedAt: '2022-08-24T10:16:18.540Z',
    name: 'My Collection',
    isSystem: false,
  },
  {
    memoryID: '9x834x0347',
    collectionID: '50z3703769',
    createdAt: '2022-08-24T10:16:18.540Z',
    updatedAt: '2022-08-24T10:16:18.540Z',
    name: 'My Collection',
    isSystem: false,
  },
];
const AddMemoryToCollectionAPIMockRes = {
  data: [
    {
      collectionID: 5,
      memoryID: 61,
      createdAt: '2022-09-01T18:14:07.866Z',
      updatedAt: '2022-09-01T18:14:07.866Z',
    },
    {
      collectionID: 7,
      memoryID: 61,
      createdAt: '2022-09-01T18:14:07.866Z',
      updatedAt: '2022-09-01T18:14:07.866Z',
    },
  ],
  message: 'Memory added in collection successfully.',
  code: 200,
};

const RemoveMemoryToCollectionAPIMockRes = {
  data: [
    {
      collectionID: 5,
      memoryID: 61,
      createdAt: '2022-09-02T12:42:59.095Z',
      updatedAt: '2022-09-02T12:42:59.095Z',
    },
  ],
  message: 'Memory removed from the collections',
  code: 200,
};

const getCollectionMemoriesAPIMockRes = {
  data: [
    {
      collectionID: 2,
      name: 'School3 Memories 2001',
      memoryID: 60,
      memoryTitle: 'New Rock Tracking return 2',
      occured: '2020-08-10T00:00:00.000Z',
      location: {
        name: 'Dhar, M.P',
        coordinates: {
          x: 22.6012917,
          y: 75.3024673,
        },
      },
      status: 2,
    },
  ],
  message: 'Data fetched successfully.',
  code: 200,
  page: {
    totalItems: 4,
    totalPages: 1,
    currentPage: 0,
    pageSize: 20,
  },
};

const mapCollectionMemories = [
  {
    memory_id: 60,
    collection_id: 2,
    is_system: 0,
    is_default: 0,
    Memory: {
      id: 60,
      subject: 'New Rock Tracking return 2',
      date: '2020-08-10T00:00:00.000Z',
      created_at: '2020-08-10T00:00:00.000Z',
      updated_at: '2023-04-03T00:00:00.000Z',
      published_at: '2020-08-10T00:00:00.000Z',
      status: 2,
    },
    Collection: {
      name: 'School3 Memories 2001',
    },
  },
];

const mappedCollectionMemories = [
  {
    collectionID: '05x36734y6',
    name: 'School3 Memories 2001',
    isSystem: undefined,
    isDefault: undefined,
    memoryID: '9x83480347',
    memoryTitle: 'New Rock Tracking return 2',
    status: 2,
    daysLeftToAutoDelete: 0,
    date: {
      occurred: '2020-08-10T00:00:00.000Z',
      published: '2020-08-10T00:00:00.000Z',
      updated: '2023-04-03T00:00:00.000Z',
      created: '2020-08-10T00:00:00.000Z',
    },
  },
];

const getMemoriesCollectionAPIMockRes = {
  data: [
    {
      collectionID: 2,
      name: 'School3 Memories 2001',
      memoryID: 60,
      memoryTitle: 'New Rock Tracking return 2',
      occured: '2020-08-10T00:00:00.000Z',
      location: {
        name: 'Dhar, M.P',
        coordinates: {
          x: 22.6012917,
          y: 75.3024673,
        },
      },
      status: 2,
    },
  ],
  message: 'Data fetched successfully.',
  code: 200,
  page: {
    totalItems: 4,
    totalPages: 1,
    currentPage: 0,
    pageSize: 20,
  },
};

const mockCreateCollectionRequest = {
  body: {
    name: 'Workspace',
    isDefault: true,
    memoryID: ['y683583504', '05x36734y6'],
    sharedUsers: ['506e4f2d-0da7-493f-82ca-00f123c57368'],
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

const mockMapResponseData = {
  collectionID: '1',
  name: 'Workspace',
  userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
  parentID: 18,
  createdAt: '2022-09-11T12:42:59.095Z',
  updatedAt: '2022-09-11T12:42:59.095Z',
  isDefault: true,
};

const mockDbResponseObjectByParentId = {
  id: 18,
  name: 'Workspace',
  user_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
  parent_id: 18,
  is_default: true,
  createdAt: '2022-09-11T12:42:59.095Z',
  updatedAt: '2022-09-11T12:42:59.095Z',
};

const mockGetCollectionRequest = {
  query: {
    orderBy: 'title',
    searchTerm: 'College',
  },
  body: {},
  params: {
    collectionID: '',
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

const getCollectionResponse = [
  {
    collectionID: 1,
    name: 'College Memories',
    userID: 'f358c09d-dbf4-44b6-b3e1-9bc6b6021f00',
    parentID: 1,
    isDefault: true,
    updatedAt: '2022-08-03T12:45:26.566Z',
    createdAt: '2022-08-03T12:45:26.566Z',
  },
];

const getCollectionResponse2 = {
  data: [
    {
      collectionID: 1,
      name: 'College Memories',
      userID: 'f358c09d-dbf4-44b6-b3e1-9bc6b6021f00',
      parentID: 1,
      isDefault: true,
      updatedAt: '2022-08-03T12:45:26.566Z',
      createdAt: '2022-08-03T12:45:26.566Z',
    },
  ],
  msgCode: 'DATA_SUCCESS',
};

const mockGetMemoriesCollectionRequest = {
  query: {
    pageIndex: 1,
    pageSize: 1,
  },
  body: {},
  params: {
    collectionID: '05x36734y6',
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

const mockGetCollectionMemoriesResponse = {
  rows: [
    {
      collection_id: 1,
      Collection: {
        name: 'College Memories',
      },
      userID: 'f358c09d-dbf4-44b6-b3e1-9bc6b6021f00',
      memory_id: 62,
      Memory: {
        subject: 'New Rock Tracking return 2',
        date: '2020-08-10T00:00:00.000Z',
        location: {
          name: 'Dhar, M.P',
          coordinates: {
            x: 22.6012917,
            y: 75.3024673,
          },
        },
        status: 2,
      },
    },
  ],
  count: 1,
  collectionData: {
    id: 1,
    name: 'collaboration',
    is_system: true,
    is_default: true,
  },
};

const mockUpdateCollectionRequest = {
  body: {
    name: 'College Memories',
    parentID: 1,
    isDefault: true,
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
  params: {
    collectionID: 1,
  },
};

const mockUpdateCollectionResponse = {
  id: 1,
  name: 'college memory',
  user_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
  parent_id: 18,
  created_at: '2022-09-16T14:10:47.000Z',
  updated_at: '2022-09-16T21:47:48.000Z',
  isDefault: true,
};

const mockDeleteCollectionRequest = {
  params: {
    collectionID: '6y430430x5',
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

const mockGetDefaultUserCollectionList = {
  query: {
    collectionType: 'default',
  },
  body: {},
  user: {
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
  },
};

const getGetDefaultUserCollectionList = [
  {
    collectionID: '50z3703769',
    name: 'College Memories',
    isDefault: 1,
    isSystem: 1,
  },
];

const mockGetCollectionWithMemoryDetailsRequest = {
  body: {},
  user: {
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
  },
};

const mockCreateCollectionResponse = [{ id: 1 }];
const mockRecentlyDeletedCollection = { id: 1, name: 'Recently Deleted' };

module.exports = {
  createCollectionObject,
  mapDataObject,
  dbresponseObject,
  dbmapDataObject,
  apiMockResponse,
  collectionsObjects,
  collectionsResObjects,
  mapMemoryCollectionDataObj,
  mapMemoryCollectionDataResObj,
  createMemoryCollectionObjRes,
  mapmemoryIntoCollectionResObj,
  mappedmemoryIntoCollectionResObj,
  AddMemoryToCollectionAPIMockRes,
  RemoveMemoryToCollectionAPIMockRes,
  getCollectionMemoriesAPIMockRes,
  mapCollectionMemories,
  mappedCollectionMemories,
  getMemoriesCollectionAPIMockRes,
  mockCreateCollectionRequest,
  mockMapResponseData,
  mockDbResponseObjectByParentId,
  mockGetCollectionRequest,
  getCollectionResponse,
  mockGetMemoriesCollectionRequest,
  mockGetCollectionMemoriesResponse,
  mockUpdateCollectionRequest,
  mockUpdateCollectionResponse,
  mockDeleteCollectionRequest,
  getCollectionResponse2,
  mockGetCollectionWithMemoryDetailsRequest,
  mockGetDefaultUserCollectionList,
  getGetDefaultUserCollectionList,
  mockCreateCollectionResponse,
  mockRecentlyDeletedCollection,
};
