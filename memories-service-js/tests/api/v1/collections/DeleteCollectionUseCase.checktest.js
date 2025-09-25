require('iconv-lite').encodingExists('foo');

jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
    transaction: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const db = { sequelize: { transaction: jest.fn() } };
const DeleteCollectionUseCase = require('../../../../api/v1/collections/DeleteCollectionUseCase');

describe('Add Collection API', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });
  const request = { params: { collectionID: 1 }, user: {} };
  const response = {};
  const trasactionres = { msgCode: 'COLLECTION_DELETED' };
  const trasactionres2 = { msgCode: 'NOT_FOUND' };
  const apiResponse = { data: {}, msgCode: 'COLLECTION_DELETED' };
  const apiResponse2 = { data: {}, msgCode: 'NOT_FOUND' };
  const TRANSACTION_FAILED = 'Roll Backed: Transaction failed';

  it('Collection should be deleted successfully', async () => {
    const useCase = await DeleteCollectionUseCase.create(request, response);
    const spyOnTransaction = jest.spyOn(db.sequelize.prototype, 'transaction');
    spyOnTransaction.mockImplementation(() => trasactionres);
    const spyOnLogger = jest.spyOn(useCase.logger, 'info');
    spyOnLogger.mockImplementation(() => jest.fn());
    const data = await useCase.execute();
    expect(data).toEqual(apiResponse);
    expect(spyOnTransaction).toBeCalledTimes(1);
  });
  it('Should return record not found', async () => {
    const useCase = await DeleteCollectionUseCase.create(request, response);
    const spyOnTransaction = jest.spyOn(db.sequelize, 'transaction');
    spyOnTransaction.mockImplementation(() => trasactionres2);
    const spyOnLogger = jest.spyOn(useCase.logger, 'info');
    spyOnLogger.mockImplementation(() => jest.fn());
    const data = await useCase.execute();
    expect(data).toEqual(apiResponse2);
    expect(spyOnTransaction).toBeCalledTimes(1);
  });
  it('Should throw exception while transaction get failed', async () => {
    const useCase = await DeleteCollectionUseCase.create(request, response);
    jest
      .spyOn(db.sequelize, 'transaction')
      .mockRejectedValue(new Error(TRANSACTION_FAILED));

    try {
      await useCase.execute();
    } catch (e) {
      // eslint-disable-next-line jest/no-conditional-expect
      expect(e.message).toEqual('Roll Backed: Transaction failed');
    }
  });
});
