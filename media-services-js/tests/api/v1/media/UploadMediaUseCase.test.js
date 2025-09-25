/* eslint-disable global-require */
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
  UploadMediaRequestObject,
  UploadMediaRequestObjectBadBucketId,
  UploadMediaRequestObjectBadKey,
  mockDBResponseOnMediaStorage,
  mockedLambdaImageResponse,
  mockedLambdaAudioResponse,
  mockedLambdaPdfResponse,
  mockedLambdaKeyNotFoundResponse,
  mockedLambdaBucketNotFoundResponse,
} = require('../../../_TestMocks_/MediaService');

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const UploadMediaUseCase = require('../../../../api/v1/media/UploadMediaUseCase');

const media = jest.mock('../../../../models/media');

jest.mock('../../../../core/serviceCallUtils', () => {
  return jest.fn();
});

describe('UploadMediaUseCase Endpoint', () => {
  jest.setTimeout(30000);
  it('should create media for image type', async () => {
    jest
      .spyOn(UploadMediaUseCase.prototype, 'authorize')
      .mockReturnValueOnce(true);
    jest
      .spyOn(UploadMediaUseCase.prototype, 'triggerLambda')
      .mockReturnValueOnce(mockedLambdaImageResponse);
    jest
      .spyOn(UploadMediaUseCase.prototype, 'getMaxMediaID')
      .mockReturnValueOnce(1);

    jest
      .spyOn(UploadMediaUseCase.prototype, 'storeMediaInDB')
      .mockReturnValueOnce(mockDBResponseOnMediaStorage);

    const uploadMediaUseCase = new UploadMediaUseCase(
      UploadMediaRequestObject,
      'success, ok',
      media
    );
    const result = await uploadMediaUseCase.execute();
    expect(result.msgCode).toEqual('MEDIA_PROCESSED');
  });

  it('should create media for audio type', async () => {
    jest
      .spyOn(UploadMediaUseCase.prototype, 'authorize')
      .mockReturnValueOnce(true);
    jest
      .spyOn(UploadMediaUseCase.prototype, 'triggerLambda')
      .mockReturnValueOnce(mockedLambdaAudioResponse);
    jest
      .spyOn(UploadMediaUseCase.prototype, 'getMaxMediaID')
      .mockReturnValueOnce(1);

    jest
      .spyOn(UploadMediaUseCase.prototype, 'storeMediaInDB')
      .mockReturnValueOnce(mockDBResponseOnMediaStorage);

    const uploadMediaUseCase = new UploadMediaUseCase(
      UploadMediaRequestObject,
      'success, ok',
      media
    );
    const result = await uploadMediaUseCase.execute();
    expect(result.msgCode).toEqual('MEDIA_PROCESSED');
  });

  it('should create media for pdf type', async () => {
    jest
      .spyOn(UploadMediaUseCase.prototype, 'authorize')
      .mockReturnValueOnce(true);
    jest
      .spyOn(UploadMediaUseCase.prototype, 'triggerLambda')
      .mockReturnValueOnce(mockedLambdaPdfResponse);
    jest
      .spyOn(UploadMediaUseCase.prototype, 'getMaxMediaID')
      .mockReturnValueOnce(1);

    jest
      .spyOn(UploadMediaUseCase.prototype, 'storeMediaInDB')
      .mockReturnValueOnce(mockDBResponseOnMediaStorage);

    const uploadMediaUseCase = new UploadMediaUseCase(
      UploadMediaRequestObject,
      'success, ok',
      media
    );
    const result = await uploadMediaUseCase.execute();
    expect(result.msgCode).toEqual('MEDIA_PROCESSED');
  });

  it('should fail if the S3 bucket is not found', async () => {
    jest
      .spyOn(UploadMediaUseCase.prototype, 'authorize')
      .mockReturnValueOnce(true);
    jest
      .spyOn(UploadMediaUseCase.prototype, 'triggerLambda')
      .mockReturnValueOnce(mockedLambdaBucketNotFoundResponse);

    jest
      .spyOn(UploadMediaUseCase.prototype, 'getMaxMediaID')
      .mockReturnValueOnce(1);

    const uploadMediaUseCase = new UploadMediaUseCase(
      UploadMediaRequestObjectBadBucketId,
      'success, ok',
      media
    );

    const result = await uploadMediaUseCase.execute();
    const errMsg = result.data[0].error.replace(/"/g, '');
    expect(errMsg).toEqual(
      'Error: NoSuchBucket: The specified bucket does not exist'
    );
  });

  it('should fail if the key is not found in the S3 bucket', async () => {
    jest
      .spyOn(UploadMediaUseCase.prototype, 'authorize')
      .mockReturnValueOnce(true);
    jest
      .spyOn(UploadMediaUseCase.prototype, 'triggerLambda')
      .mockReturnValueOnce(mockedLambdaKeyNotFoundResponse);

    jest
      .spyOn(UploadMediaUseCase.prototype, 'getMaxMediaID')
      .mockReturnValueOnce(1);

    const uploadMediaUseCase = new UploadMediaUseCase(
      UploadMediaRequestObjectBadKey,
      'success, ok',
      media
    );
    const result = await uploadMediaUseCase.execute();
    const errMsg = result.data[0].error.replace(/"/g, '');
    expect(errMsg).toEqual(
      'Error: NoSuchKey: The specified key does not exist.'
    );
  });
});
