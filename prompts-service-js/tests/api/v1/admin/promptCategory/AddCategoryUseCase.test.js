jest.mock('../../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const AddCategoryUseCase = require('../../../../../api/v1/admin/promptCategory/AddCategoryUseCase');

const {
  mockAddCategoryRequest,
  mockAddCategoryResponse,
} = require('../../../../_TestMocks_/CategoryUtilsConstants');

const category = jest.mock('../../../../../models/category');

jest.mock('../../../../../core/serviceCallUtils', () => {
  return jest.fn();
});

jest.mock('../../../../../core/promptCategoryUtils', () => {
  return {
    mapResponseData: jest.fn().mockReturnValue({
      name: 'nature',
    }),
  };
});

const addCategoryUseCase = new AddCategoryUseCase(
  mockAddCategoryRequest,
  'success',
  category
);

test('Should call static method for adding prompt category', async () => {
  const result = AddCategoryUseCase.create(
    mockAddCategoryRequest,
    'success',
    category
  );
  expect(result.request).toEqual(mockAddCategoryRequest);
});

test('Should add prompt category in database', async () => {
  jest
    .spyOn(AddCategoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  category.create = jest.fn(() => {
    return mockAddCategoryResponse;
  });
  const result = await addCategoryUseCase.execute();
  expect(result.msgCode).toEqual('PROMPT_CATEGORY_ADDED');
});

test('Should throw exception add prompt category in database', async () => {
  jest
    .spyOn(AddCategoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  category.create = jest
    .fn()
    .mockRejectedValue(new Error('Adding prompt category in DB failed'));

  try {
    await addCategoryUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Adding prompt category in DB failed');
  }
});
