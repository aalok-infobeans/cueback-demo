jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return {
    Client: jest.fn(() => mClient),
    sequelize: {
      fn: jest.fn().mockReturnValue(),
      col: jest.fn().mockReturnValue(),
    },
  };
});

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const GetCollectionWithMemoryDetails = require('../../../../api/v1/collections/GetCollectionWithMemoryDetails');
const {
  mockGetCollectionWithMemoryDetailsRequest,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const memoryIntoCollection = jest.mock(
  '../../../../models/memoryintocollection'
);
const collection = jest.mock('../../../../models/collection');
const memory = jest.mock('../../../../models/memory');

jest.mock('../../../../query/rawQuery', () => {
  return {
    getMemoryDetails: jest.fn().mockReturnValue(),
  };
});

jest.mock('../../../../core/collectionUtils', () => {
  return {
    mapCollectionWithMemoryDetailsRes: jest.fn().mockReturnValue({
      collectionID: '6y4308430x',
      collectionName: 'Test',
      isDefault: 0,
      isSystem: 0,
      memoryCount: 1,
      memoryDetails: {
        details: [Object],
        image:
          'https://msm-dev-s3-demo.s3.amazonaws.com/images-1677567894483-18925673.jpg?AWSAccessKeyId=AKIAZRCFFBRNUIFAO3PL&Expires=1677842272&Signature=1kGvpPmTVTvWjy7cBDpq2WSo9R8%3D',
      },
    }),
    createPinnedAndOtherCollectionsObject: jest.fn().mockReturnValue({
      pinnedCollections: [
        {
          collectionID: 'y683583504',
          name: 'All memories',
          isDefault: false,
          isSystem: true,
          isPinned: true,
          memoryCount: 137,
          memoryDetails: {
            memoryTitle: 'Testing',
            details: {
              type: 'doc',
              content: [
                {
                  type: 'paragraph',
                  content: [
                    {
                      type: 'text',
                      text: 'Testing',
                    },
                  ],
                },
              ],
            },
            previewText: 'Testing.',
            image: '',
          },
        },
      ],
      otherCollections: [
        {
          collectionID: 'z7639zx390',
          name: 'College 2000 Group',
          isDefault: false,
          isSystem: false,
          isPinned: false,
          memoryCount: 1,
          memoryDetails: {
            memoryTitle: 'Testing',
            details: {
              type: 'doc',
              content: [
                {
                  type: 'paragraph',
                  content: [
                    {
                      type: 'text',
                      text: 'Testing',
                    },
                  ],
                },
              ],
            },
            previewText: 'Testing.',
            image: '',
          },
        },
      ],
    }),
  };
});

jest.mock('../../../../core/memoryUtils', () => {
  return {
    getCollectionContentWithPreSignedMediaURL: jest.fn().mockReturnValue({
      collectionID: '6y4308430x',
      collectionName: 'Test',
      isDefault: 0,
      isSystem: 0,
      memoryCount: 1,
      memoryDetails: {
        details: [Object],
        image:
          'https://msm-dev-s3-demo.s3.amazonaws.com/images-1677566460434-357748961.jpg',
      },
    }),
    getImageUrlsFromMemoryContent: jest.fn().mockReturnValue(),
  };
});

const findCollectionsResponse = [
  {
    id: 1,
    name: 'Ideal 3',
    is_default: 0,
    is_system: 0,
  },
];

const findMemoryDetailsResponse = {
  collectionID: '6y4308430x',
  collectionName: 'Test',
  isDefault: 0,
  isSystem: 0,
  memoryCount: 1,
  memoryDetails: {
    details: [Object],
    image:
      'https://msm-dev-s3-demo.s3.amazonaws.com/images-1677566460434-357748961.jpg',
  },
};

const pinnedAndOtherCollectionsObject = {
  pinnedCollections: [
    {
      collectionID: 'y683583504',
      name: 'All memories',
      isDefault: false,
      isSystem: true,
      isPinned: true,
      memoryCount: 137,
      memoryDetails: {
        memoryTitle: 'Testing',
        details: {
          type: 'doc',
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'Testing',
                },
              ],
            },
          ],
        },
        previewText: 'Testing.',
        image: '',
      },
    },
  ],
  otherCollections: [
    {
      collectionID: 'z7639zx390',
      name: 'College 2000 Group',
      isDefault: false,
      isSystem: false,
      isPinned: false,
      memoryCount: 1,
      memoryDetails: {
        memoryTitle: 'Testing',
        details: {
          type: 'doc',
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'Testing',
                },
              ],
            },
          ],
        },
        previewText: 'Testing.',
        image: '',
      },
    },
  ],
};
test('Should call static method of  get collection with memoryDetails', async () => {
  const result = GetCollectionWithMemoryDetails.create(
    mockGetCollectionWithMemoryDetailsRequest,
    'success',
    memoryIntoCollection,
    collection,
    memory
  );
  expect(result.request).toEqual(mockGetCollectionWithMemoryDetailsRequest);
});

test('case for getUserCollections', async () => {
  const getCollectionWithMemoryDetails = new GetCollectionWithMemoryDetails(
    mockGetCollectionWithMemoryDetailsRequest,
    'success, ok',
    memoryIntoCollection,
    collection,
    memory
  );
  collection.findAll = jest.fn(() => {
    return findCollectionsResponse;
  });
  const result = await getCollectionWithMemoryDetails.getUserCollections();
  expect(result.id).toEqual(findCollectionsResponse.id);
});

test('case for findMemoryDetails', async () => {
  const getCollectionWithMemoryDetails = new GetCollectionWithMemoryDetails(
    mockGetCollectionWithMemoryDetailsRequest,
    'success, ok',
    memoryIntoCollection,
    collection,
    memory
  );
  jest
    .spyOn(
      GetCollectionWithMemoryDetails.prototype,
      'sortCollectionNameAlphabetically'
    )
    .mockReturnValueOnce(findMemoryDetailsResponse);

  const result = await getCollectionWithMemoryDetails.findMemoryDetails(true);
  expect(result).toEqual(pinnedAndOtherCollectionsObject);
});

test('Should throw exception for GetCollectionWithMemoryDetails', async () => {
  const getCollectionWithMemoryDetails = new GetCollectionWithMemoryDetails(
    mockGetCollectionWithMemoryDetailsRequest,
    'success, ok',
    memoryIntoCollection,
    collection,
    memory
  );
  memory.findAndCountAll = jest.fn(() => {
    return true;
  });
  jest
    .spyOn(
      GetCollectionWithMemoryDetails.prototype,
      'sortCollectionNameAlphabetically'
    )
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetCollectionWithMemoryDetails.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest.spyOn(GetCollectionWithMemoryDetails.prototype, 'getUserCollections');
  jest.spyOn(GetCollectionWithMemoryDetails.prototype, 'findMemoryDetails');
  jest.spyOn(GetCollectionWithMemoryDetails.prototype, 'getMemoryCount');
  getCollectionWithMemoryDetails.getImageUrlsFromMemoryContent = jest.fn(() => {
    return true;
  });
  try {
    await getCollectionWithMemoryDetails.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while GetCollectionWithMemoryDetails'
    );
  }
});
