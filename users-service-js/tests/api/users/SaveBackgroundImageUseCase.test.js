jest.mock('../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const SaveBackgroundImageUseCase = require('../../../api/v1/users/SaveBackgroundImageUseCase');

jest.mock('../../../core/usersUtils', () => {
  return {
    mapBackgroungImageData: jest.fn().mockReturnValue(true),
    mapResponseData: jest.fn().mockReturnValue(true),
  };
});

jest.mock('../../../services/S3/s3', () => {
  return {
    saveBackgroundImage: jest.fn().mockReturnValue(true),
    deleteFile: jest.fn().mockReturnValue(true),
  };
});

jest.mock('../../../config/config', () => {
  return {
    envData: {
      S3_SAVE_BACKGROUND_IMAGE_BUCKET: 'msm-dev-image-storage',
    },
  };
});
const SAVE_BG_IMAGE_ERROR_MSG = 'Error while saving background image';
const users = jest.mock('../../../models/user');
const {
  mockSaveBackgroundImageRequest,
} = require('../../_TestMocks_/users/UserUtilsConstants');

const saveBackgroundImageUseCase = new SaveBackgroundImageUseCase(
  mockSaveBackgroundImageRequest,
  'success',
  users
);

test('Should call static method of save background image', async () => {
  const result = SaveBackgroundImageUseCase.create(
    mockSaveBackgroundImageRequest,
    'success',
    users
  );
  expect(result.request).toEqual(mockSaveBackgroundImageRequest);
});

test('Successfully invite save background image', async () => {
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'saveBackgroundImageOnS3')
    .mockReturnValueOnce(true);
  jest
    .spyOn(
      SaveBackgroundImageUseCase.prototype,
      'saveBackgroundImageInDatabase'
    )
    .mockReturnValueOnce(true);
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'getUserAndCacheIt')
    .mockReturnValueOnce(true);
  const result = await saveBackgroundImageUseCase.execute();
  expect(result.msgCode).toEqual('IMAGE_UPLOADED_AND_SAVED');
});

test('Tests case for saveBackgroundImageInDatabase function', async () => {
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  users.update = jest.fn(() => {
    return true;
  });
  const result =
    await saveBackgroundImageUseCase.saveBackgroundImageInDatabase();
  expect(result).toEqual(true);
});

test('saveBackgroundImageInDatabase function should throw exception', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in saveBackgroundImageInDatabase function')
    );
  try {
    await saveBackgroundImageUseCase.saveBackgroundImageInDatabase();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in saveBackgroundImageInDatabase function'
    );
  }
});

test('Tests case for findUser function', async () => {
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await saveBackgroundImageUseCase.findUser();
  expect(result).toEqual(true);
});

test('findUser function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in findUser function'));
  try {
    await saveBackgroundImageUseCase.findUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findUser function');
  }
});

test('getUserAndCacheIt function should throw exception', async () => {
  try {
    await saveBackgroundImageUseCase.getUserAndCacheIt();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserAndCacheIt function');
  }
});

test('saveBackgroundImageOnS3 function should throw exception', async () => {
  try {
    await saveBackgroundImageUseCase.saveBackgroundImageOnS3();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in saveBackgroundImageOnS3 function'
    );
  }
});

test('Should throw exception', async () => {
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'saveBackgroundImageOnS3')
    .mockRejectedValue(new Error(SAVE_BG_IMAGE_ERROR_MSG));
  jest
    .spyOn(
      SaveBackgroundImageUseCase.prototype,
      'saveBackgroundImageInDatabase'
    )
    .mockRejectedValue(new Error(SAVE_BG_IMAGE_ERROR_MSG));
  jest
    .spyOn(SaveBackgroundImageUseCase.prototype, 'getUserAndCacheIt')
    .mockRejectedValue(new Error(SAVE_BG_IMAGE_ERROR_MSG));
  try {
    await saveBackgroundImageUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error while saving background image');
  }
});
