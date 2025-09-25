jest.mock('../../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../../core/serviceCallUtils', () => {
  return jest.fn();
});
jest.mock('../../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});
const UpdateCategoryUseCase = require('../../../../../api/v1/admin/promptCategory/UpdateCategoryUseCase');

const {
  mockUpdateCategoryRequest,
  mockAddCategoryDbResponse,
} = require('../../../../_TestMocks_/CategoryUtilsConstants');

const category = jest.mock('../../../../../models/category');

jest.mock('../../../../../core/promptCategoryUtils', () => {
  return {
    mapResponseData: jest.fn().mockReturnValue({
      name: 'nature',
    }),
  };
});

const updateCategoryUseCase = new UpdateCategoryUseCase(
  mockUpdateCategoryRequest,
  'success',
  category
);

test('Should call static method for updating prompt category', async () => {
  const result = UpdateCategoryUseCase.create(
    mockUpdateCategoryRequest,
    'success',
    category
  );
  expect(result.request).toEqual(mockUpdateCategoryRequest);
});

test('Should update prompt category in database', async () => {
  jest
    .spyOn(UpdateCategoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateCategoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  category.update = jest.fn(() => {
    return [1];
  });

  category.findByPk = jest.fn(() => {
    return {
      mockAddCategoryDbResponse,
    };
  });
  const result = await updateCategoryUseCase.execute();
  expect(result.msgCode).toEqual('PROMPT_CATEGORY_UPDATED');
});

test('Should throw exception add prompt category in database', async () => {
  jest
    .spyOn(UpdateCategoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  category.update = jest
    .fn()
    .mockRejectedValue(new Error('Updating prompt category in DB failed'));
  jest
    .spyOn(UpdateCategoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  category.findByPk = jest
    .fn()
    .mockRejectedValue(new Error('Updating prompt category in DB failed'));

  try {
    await updateCategoryUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Updating prompt category in DB failed');
  }
});
