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
const DeleteCategoryUseCase = require('../../../../../api/v1/admin/promptCategory/DeleteCategoryUseCase');

const category = jest.mock('../../../../../models/category');

const mockDeleteCategoryRequest = {
  params: {
    categoryID: 1,
  },
};
const deleteCategoryUseCase = new DeleteCategoryUseCase(
  mockDeleteCategoryRequest,
  'success',
  category
);

test('Should call static method for deleting category', async () => {
  const result = DeleteCategoryUseCase.create(
    mockDeleteCategoryRequest,
    'success',
    category
  );
  expect(result.request).toEqual(mockDeleteCategoryRequest);
});

test('Should delete category in database', async () => {
  jest
    .spyOn(DeleteCategoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(DeleteCategoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  category.findOne = jest.fn(() => {
    return true;
  });

  category.update = jest.fn(() => {
    return [1];
  });

  const result = await deleteCategoryUseCase.execute();
  expect(result.msgCode).toEqual('PROMPT_CATEGORY_DELETED');
});

test('Should throw exception delete category in database', async () => {
  jest
    .spyOn(DeleteCategoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(DeleteCategoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  category.findOne = jest
    .fn()
    .mockRejectedValue(new Error('Deleting category in DB failed'));

  category.update = jest
    .fn()
    .mockRejectedValue(new Error('Deleting category in DB failed'));

  try {
    await deleteCategoryUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Deleting category in DB failed');
  }
});
