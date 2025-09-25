jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return {
    Client: jest.fn(() => mClient),
    sequelize: {
      transaction: jest.fn().mockReturnValue({
        collection: [{ collectionID: 12 }],
        msgCode: 'COLLECTION_ADDED',
      }),
    },
  };
});

jest.mock('../../../../core/serviceCallUtils', () => {
  return { callUserService: jest.fn().mockReturnValue() };
});

const AddCollectionUseCase = require('../../../../api/v1/admin/collections/AddCollectionUseCase');

const collection = jest.mock('../../../../models/collection');
const collectionShare = jest.mock('../../../../models/collectionshare');
const {
  mockCreateCollectionRequest,
  mockMapResponseData,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

jest.mock('../../../../core/collectionUtils', () => {
  return {
    mapData: jest.fn().mockReturnValue({
      name: 'Workspace',
      parent_id: 18,
      isDefault: true,
      user_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
    }),
    mapResponseData: jest.fn().mockReturnValue({
      collectionID: '1',
      name: 'Workspace',
      userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
      parentID: 18,
      createdAt: '2022-09-11T12:42:59.095Z',
      updatedAt: '2022-09-11T12:42:59.095Z',
      isDefault: true,
    }),
    mapAdminCollectionData: jest.fn().mockReturnValue({ name: 'Workspace' }),
  };
});

const ADD_COLLECTION_ERROR_MSG = 'Adding collection in DB failed';

test('Should call static method for creating collection', async () => {
  const result = AddCollectionUseCase.create(
    mockCreateCollectionRequest,
    'success',
    collection,
    collectionShare
  );
  expect(result.request).toEqual(mockCreateCollectionRequest);
});

test('Successful Add collection in database', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  jest
    .spyOn(AddCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddCollectionUseCase.prototype, 'createCollection')
    .mockReturnValueOnce(mockMapResponseData);
  const result = await addCollectionUseCase.execute();
  expect(result.msgCode).toEqual('COLLECTION_ADDED');
});

test('Add collection with collection details null for parent id', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  jest
    .spyOn(AddCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddCollectionUseCase.prototype, 'createCollection')
    .mockReturnValueOnce(mockMapResponseData);
  const result = await addCollectionUseCase.execute();
  expect(result.msgCode).toEqual('COLLECTION_ADDED');
});

test('createMapData', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  collection.create = jest.fn(() => {
    return mockMapResponseData;
  });
  const result = await addCollectionUseCase.createCollection(
    mockMapResponseData
  );
  expect(result.id).toEqual(mockMapResponseData.id);
});

test('addSharedCollections method of delete collection', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  jest.spyOn(AddCollectionUseCase.prototype, 'authorize').mockReturnValue(true);
  collectionShare.create = jest.fn(() => {
    return true;
  });
  await addCollectionUseCase.addSharedCollections();
});

test('addSharedCollections Should throw error exception', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  collectionShare.create = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in addSharedCollections'));
  try {
    await addCollectionUseCase.addSharedCollections();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in addSharedCollections');
  }
});

test('createCollection method of delete collection', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  jest.spyOn(AddCollectionUseCase.prototype, 'authorize').mockReturnValue(true);
  collection.create = jest.fn(() => {
    return true;
  });
  await addCollectionUseCase.createCollection();
});

test('createCollection Should throw error exception', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  collection.create = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in createCollection'));
  try {
    await addCollectionUseCase.createCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in createCollection');
  }
});

test('getUserDetailsByEmail method of delete collection', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  jest.spyOn(AddCollectionUseCase.prototype, 'authorize').mockReturnValue(true);
  await addCollectionUseCase.getUserDetailsByEmail();
});

test('updateUserDetailsInDb method of delete collection', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  jest.spyOn(AddCollectionUseCase.prototype, 'authorize').mockReturnValue(true);
  await addCollectionUseCase.updateUserDetailsInDb();
});

test('Should throw exception while adding collection in database', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    collectionShare
  );
  jest
    .spyOn(AddCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddCollectionUseCase.prototype, 'createCollection')
    .mockRejectedValue(new Error(ADD_COLLECTION_ERROR_MSG));
  try {
    await addCollectionUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Adding collection in DB failed');
  }
});
