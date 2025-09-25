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
const GetCategoryUseCase = require('../../../../../api/v1/admin/promptCategory/GetCategoryUseCase');
const {
  mockGetCategoryRequest,
  mockGetCategoryResponse,
} = require('../../../../_TestMocks_/CategoryUtilsConstants');

const category = jest.mock('../../../../../models/category');

const getCategoryUseCase = new GetCategoryUseCase(
  mockGetCategoryRequest,
  'success',
  category
);

test('Should call static method for get category', async () => {
  const result = GetCategoryUseCase.create(
    mockGetCategoryRequest,
    'success',
    category
  );
  expect(result.request).toEqual(mockGetCategoryRequest);
});

test('Should get category in database', async () => {
  jest
    .spyOn(GetCategoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetCategoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  category.findAll = jest.fn(() => mockGetCategoryResponse);

  const result = await getCategoryUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('Should throw exception get category in database', async () => {
  jest
    .spyOn(GetCategoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetCategoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  category.findAll = jest
    .fn()
    .mockRejectedValue(new Error('Get category in DB failed'));

  try {
    await getCategoryUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Get category in DB failed');
  }
});
