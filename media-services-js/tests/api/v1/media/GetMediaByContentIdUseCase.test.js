/* eslint-disable import/no-extraneous-dependencies */
jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const {
  GetMediaRequestObject,
  GetMediaValidDbResponse,
} = require('../../../_TestMocks_/MediaService');

jest.mock('../../../../core/serviceCallUtils', () => {
  return jest.fn();
});

jest.mock('../../../../core/mediaUtils', () => {
  return {
    mapDbToResponseData: jest.fn().mockReturnValue([
      {
        id: 67,
        type: 'memory',
        title: 'Media Id 67 for Memory Id 2',
        description:
          'Image data, thumbnails generated and stored in S3, original stored in Glacier',
        content_id: 2,
        media_name: '67.jpg',
        media_path:
          'https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_67.jpg',
        file_type: 'image',
        media_order: 1,
        is_black_n_white_image: true,
        uploaded_by: '229f6276-5ea0-4c93-a022-d63f856cdf93',
        created_at: '2022-09-14T22:53:47.000Z',
        updated_at: '2022-09-14T22:53:47.000Z',
      },
      {
        id: 53,
        type: 'memory',
        title: 'Media Id 53 for Memory Id 2',
        description: 'pdf data, thumbnails and original both stored in S3',
        content_id: 2,
        media_name: '',
        media_path:
          'https://cueback-image-storage.s3.amazonaws.com/pdf/thumbnails/thumb_700_53.jpg',
        file_type: 'pdf',
        media_order: 1,
        is_black_n_white_image: false,
        uploaded_by: '229f6276-5ea0-4c93-a022-d63f856cdf93',
        created_at: '2022-09-14T22:53:47.000Z',
        updated_at: '2022-09-14T22:53:47.000Z',
      },
    ]),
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

const GetMediaByContentIdUseCase = require('../../../../api/v1/media/GetMediaByContentIdUseCase');

const media = jest.mock('../../../../models/media');

const getMediaUseCase = new GetMediaByContentIdUseCase(
  GetMediaRequestObject,
  'success,ok',
  media
);

test('should get media when passed correct memory id', async () => {
  jest
    .spyOn(GetMediaByContentIdUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  media.findAll = jest.fn(() => GetMediaValidDbResponse);

  const result = await getMediaUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('should fail when no data is in DB to match content id', async () => {
  jest
    .spyOn(GetMediaByContentIdUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  media.findAll = jest.fn(() => []);

  const result = await getMediaUseCase.execute();
  expect(result.msgCode).toEqual('NO_DATA_FOUND');
});
