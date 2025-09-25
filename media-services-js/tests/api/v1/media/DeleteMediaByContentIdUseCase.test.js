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
        data: {},
        msgCode: 'MEDIA_DELETED',
      }),
    },
  };
});
const DeleteMediaByContentIdUseCase = require('../../../../api/v1/media/DeleteMediaByContentIdUseCase');
const {
  mockFetchUnprocessedImageMediaResponse,
  mockFetchProcessedImageMediaResponse,
} = require('../../../_TestMocks_/MediaUtilConstants');

const media = jest.mock('../../../../models/media');

const mockDeleteMediaRequest = {
  params: {
    mediaID: 20,
  },
  headers: {
    apptype: 0,
  },
};

const deleteMediaByContentIdUseCase = new DeleteMediaByContentIdUseCase(
  mockDeleteMediaRequest,
  'success',
  media
);

test('Should call static method for deleting media', async () => {
  const result = DeleteMediaByContentIdUseCase.create(
    mockDeleteMediaRequest,
    'success',
    media
  );
  expect(result.request).toEqual(mockDeleteMediaRequest);
});

test('execute method of delete processed media use case', async () => {
  jest
    .spyOn(DeleteMediaByContentIdUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  media.findAll = jest.fn(() => {
    return mockFetchProcessedImageMediaResponse;
  });
  media.destroy = jest.fn(() => {
    return true;
  });

  const result = await deleteMediaByContentIdUseCase.execute();
  expect(result.msgCode).toEqual('MEDIA_DELETED');
});

test('execute method of delete unprocessed media use case', async () => {
  jest
    .spyOn(DeleteMediaByContentIdUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  media.findAll = jest.fn(() => {
    return mockFetchUnprocessedImageMediaResponse;
  });
  media.destroy = jest.fn(() => {
    return true;
  });

  const result = await deleteMediaByContentIdUseCase.execute();
  expect(result.msgCode).toEqual('MEDIA_DELETED');
});

test('should throw exception for execute method of delete media use case', async () => {
  jest
    .spyOn(DeleteMediaByContentIdUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  media.findAll = jest
    .fn()
    .mockRejectedValue(new Error('Deleting media failed'));
  media.destroy = jest
    .fn()
    .mockRejectedValue(new Error('Deleting media failed'));

  try {
    await deleteMediaByContentIdUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Deleting media failed');
  }
});

test('should throw exception for deleteMediaFromDb', async () => {
  jest
    .spyOn(DeleteMediaByContentIdUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  media.destroy = jest
    .fn()
    .mockRejectedValue(new Error('Deleting media from DB failed'));

  try {
    await deleteMediaByContentIdUseCase.deleteMediaFromDb();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Deleting media from DB failed');
  }
});
