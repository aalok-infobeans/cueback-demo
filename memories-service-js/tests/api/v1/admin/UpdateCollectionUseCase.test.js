jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../core/serviceCallUtils', () => {
  return jest.fn();
});
jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});
const UpdatedCollectionUseCase = require('../../../../api/v1/admin/collections/UpdateCollectionUseCase');
const {
  mockUpdateCollectionRequest,
  mockUpdateCollectionResponse,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const collection = jest.mock('../../../../models/collection');

test('Should call static method of get collection memories', async () => {
  const result = UpdatedCollectionUseCase.create(
    mockUpdateCollectionRequest,
    'success',
    collection
  );
  expect(result.request).toEqual(mockUpdateCollectionRequest);
});

test('Update collection in database', async () => {
  const updateCollectionUseCase = new UpdatedCollectionUseCase(
    mockUpdateCollectionRequest,
    'success, ok',
    collection
  );

  jest
    .spyOn(UpdatedCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  collection.update = jest.fn(() => {
    return [1];
  });

  collection.findByPk = jest.fn(() => {
    return mockUpdateCollectionResponse;
  });

  const result = await updateCollectionUseCase.execute();
  expect(result.msgCode).toEqual('COLLECTION_UPDATED');
});

test('Update collection in database with no record found', async () => {
  const updateCollectionUseCase = new UpdatedCollectionUseCase(
    mockUpdateCollectionRequest,
    'success, ok',
    collection
  );

  jest
    .spyOn(UpdatedCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  collection.update = jest.fn(() => {
    return [0];
  });

  collection.findByPk = jest.fn(() => {
    return mockUpdateCollectionResponse;
  });

  const result = await updateCollectionUseCase.execute();
  expect(result.msgCode).toEqual('RECORD_NOT_FOUND');
});

test('Should throw exception for Update collection in database', async () => {
  const updateCollectionUseCase = new UpdatedCollectionUseCase(
    mockUpdateCollectionRequest,
    'success, ok',
    collection
  );

  jest
    .spyOn(UpdatedCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  collection.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while updating collection details')
    );

  collection.findByPk = jest.fn(() => {
    return mockUpdateCollectionResponse;
  });

  try {
    await updateCollectionUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while updating collection details'
    );
  }
});
