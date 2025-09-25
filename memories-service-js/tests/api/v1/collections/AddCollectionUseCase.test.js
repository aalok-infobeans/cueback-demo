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
  return jest.fn();
});

const AddCollectionUseCase = require('../../../../api/v1/collections/AddCollectionUseCase');

const collection = jest.mock('../../../../models/collection');
const memory = jest.mock('../../../../models/memory');
const {
  mockCreateCollectionRequest,
  mockDbResponseObjectByParentId,
  mockMapResponseData,
  mockCreateCollectionResponse,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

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
  };
});

const ADD_COLLECTION_ERROR_MSG = 'Adding collection in DB failed';

test('Should call static method for creating collection', async () => {
  const result = AddCollectionUseCase.create(
    mockCreateCollectionRequest,
    'success',
    collection
  );
  expect(result.request).toEqual(mockCreateCollectionRequest);
});

test('Memory not found during collection in database', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection
  );
  jest
    .spyOn(AddCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddCollectionUseCase.prototype, 'findCollectionByParentId')
    .mockReturnValueOnce(mockDbResponseObjectByParentId);
  jest
    .spyOn(AddCollectionUseCase.prototype, 'createCollection')
    .mockReturnValueOnce(mockMapResponseData);
  jest
    .spyOn(AddCollectionUseCase.prototype, 'findMemoriesByUserID')
    .mockReturnValueOnce(true);
  const result = await addCollectionUseCase.execute();
  expect(result.msgCode).toEqual('ONE_OF_MEMORY_NOT_FOUND');
});

test('Add collection with collection details null for parent id', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection
  );
  jest
    .spyOn(AddCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddCollectionUseCase.prototype, 'findCollectionByParentId')
    .mockReturnValueOnce(null);

  jest
    .spyOn(AddCollectionUseCase.prototype, 'createCollection')
    .mockReturnValueOnce(mockMapResponseData);
  jest
    .spyOn(AddCollectionUseCase.prototype, 'findMemoriesByUserID')
    .mockReturnValueOnce(true);
  const result = await addCollectionUseCase.execute();
  expect(result.msgCode).toEqual('PARENT_ID_NOT_FOUND');
});

test('findCollectionByParentId', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection
  );
  collection.findByPk = jest.fn(() => {
    return mockDbResponseObjectByParentId;
  });
  const result = await addCollectionUseCase.findCollectionByParentId();
  expect(result.id).toEqual(mockDbResponseObjectByParentId.id);
});

test('findMemoriesByUserID', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection,
    memory
  );
  memory.findAll = jest.fn(() => {
    return true;
  });
  await addCollectionUseCase.findMemoriesByUserID();
});

test('createCollection', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection
  );
  collection.create = jest.fn(() => {
    return mockMapResponseData;
  });
  const result = await addCollectionUseCase.createCollection(
    mockMapResponseData
  );
  expect(result.id).toEqual(mockMapResponseData.id);
});

test('findCollectionByParentId should throw exception', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection
  );
  collection.findByPk = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred while fetching collection details by primary key'
      )
    );
  try {
    await addCollectionUseCase.findCollectionByParentId();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while fetching collection details by primary key'
    );
  }
});

test('Should throw exception while adding collection in database', async () => {
  const addCollectionUseCase = new AddCollectionUseCase(
    mockCreateCollectionRequest,
    'success, ok',
    collection
  );
  jest
    .spyOn(AddCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddCollectionUseCase.prototype, 'findCollectionByParentId')
    .mockRejectedValue(new Error(ADD_COLLECTION_ERROR_MSG));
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
