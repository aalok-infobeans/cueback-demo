jest.mock('../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const GetBackgroundImageUseCase = require('../../../api/v1/users/GetBackgroundImageUseCase');

jest.mock('../../../core/usersUtils', () => {
  return {
    mapInviteImageData: jest.fn().mockReturnValue(true),
  };
});

jest.mock('../../../services/S3/s3', () => {
  return {
    getObjectFromS3UrlimageObject: {
      AcceptRanges: 'bytes',
      LastModified: '2023-06-09T11:42:47.000Z',
      ContentLength: 67914,
      ETag: '"8a70ebb857c3d83fd37c3c1e1c5fc6bd"',
      VersionId: 'kvlmbywNpnbTN0eejfkRX6KKkGp1Gjf1',
      ContentEncoding: 'base64',
      ContentType: 'image/jpeg',
      ServerSideEncryption: 'AES256',
      Metadata: {},
    },
  };
});

jest.mock('../../../config/config', () => {
  return {
    envData: {
      S3_SAVE_BACKGROUND_IMAGE_BUCKET: 'msm-dev-image-storage',
    },
  };
});

const users = jest.mock('../../../models/user');
const {
  mockGetBackgroundImageRequest,
} = require('../../_TestMocks_/users/UserUtilsConstants');

const BACKGROUND_IMAGE_ERROR_MSG = 'Error occured in GetBackgroundImageUseCase';

const getBackgroundImageUseCase = new GetBackgroundImageUseCase(
  mockGetBackgroundImageRequest,
  'success',
  users
);

test('Should call static method of get background image', async () => {
  const result = GetBackgroundImageUseCase.create(
    mockGetBackgroundImageRequest,
    'success',
    users
  );
  expect(result.request).toEqual(mockGetBackgroundImageRequest);
});

test('GetBackgroundImageUseCase', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  jest
    .spyOn(GetBackgroundImageUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetBackgroundImageUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetBackgroundImageUseCase.prototype, 'getUserByCognitoUID')
    .mockReturnValueOnce(true);
  const result = await getBackgroundImageUseCase.execute();
  expect(result.msgCode).toEqual('RECORD_NOT_FOUND');
});

test('Tests case for getUserByCognitoUID function', async () => {
  jest
    .spyOn(GetBackgroundImageUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await getBackgroundImageUseCase.getUserByCognitoUID();
  expect(result).toEqual(true);
});

test('getUserByCognitoUID function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserByCognitoUID function')
    );
  try {
    await getBackgroundImageUseCase.getUserByCognitoUID();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserByCognitoUID function');
  }
});

test('GetBackgroundImageUseCase should throw exception', async () => {
  jest
    .spyOn(GetBackgroundImageUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetBackgroundImageUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetBackgroundImageUseCase.prototype, 'getUserByCognitoUID')
    .mockRejectedValue(new Error(BACKGROUND_IMAGE_ERROR_MSG));
  try {
    await getBackgroundImageUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occured in GetBackgroundImageUseCase');
  }
});
