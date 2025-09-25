jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const ProcessedMediaUseCase = require('../../../../api/v1/media/ProcessedMediaUseCase');
const {
  mockGetUnprocessedImageMediaResponse,
  mockInvalidGetUnprocessedImageMediaResponse,
  mapDataRequest,
} = require('../../../_TestMocks_/MediaUtilConstants');

const media = jest.mock('../../../../models/media');

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const processedMediaUseCase = new ProcessedMediaUseCase({}, 'success', media);

jest.mock('../../../../core/serviceCallUtils', () => {
  return jest.fn();
});

jest.mock('../../../../services/lambda/lambda', () => {
  return {
    invokeLambda: jest.fn().mockReturnValue({
      StatusCode: 200,
      ExecutedVersion: '$LATEST',
      Payload:
        '{"statusCode":200,"body":"{\\"thumbUrl\\":[{\\"400\\":\\"https://cueback-media-dev.s3.ap-south-1.amazonaws.com/11/1/images/thumb_400_1.jpg\\"}],\\"contentType\\":\\"image\\"}"}',
    }),
  };
});

test('Should call static method for adding prompt', async () => {
  const result = ProcessedMediaUseCase.create({}, 'success', media);
  expect(result.request).toEqual({});
});

test('Should successfully process image media', async () => {
  jest
    .spyOn(ProcessedMediaUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  media.findAll = jest.fn(() => mockGetUnprocessedImageMediaResponse);

  media.update = jest.fn(() => {
    return [1];
  });

  const result = await processedMediaUseCase.execute();
  expect(result.msgCode).toEqual('MEDIA_PROCESSING_UPDATED');
});

test('Should throw exception while extractAwsS3Uri', async () => {
  jest
    .spyOn(ProcessedMediaUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  media.findAll = jest.fn(() => mockInvalidGetUnprocessedImageMediaResponse);

  try {
    await processedMediaUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Invalid S3 URI: no hostname: ');
  }
});

test('Should throw exception while processing media', async () => {
  jest
    .spyOn(ProcessedMediaUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  media.findAll = jest
    .fn()
    .mockRejectedValue(new Error('Processing media failed'));

  media.update = jest
    .fn()
    .mockRejectedValue(new Error('Processing media failed'));

  try {
    await processedMediaUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Processing media failed');
  }
});

test('Should throw exception while updating media', async () => {
  jest
    .spyOn(ProcessedMediaUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  media.update = jest
    .fn()
    .mockRejectedValue(new Error('updating media in db failed'));

  try {
    await processedMediaUseCase.updateMediaInDB();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('updating media in db failed');
  }
});

test('Should throw exception while mapping data', async () => {
  jest
    .spyOn(ProcessedMediaUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  try {
    await processedMediaUseCase.mapData(mapDataRequest);
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Processing media failed');
  }
});
