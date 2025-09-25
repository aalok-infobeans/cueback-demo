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
const DeletePromptUseCase = require('../../../../../api/v1/admin/prompts/DeletePromptUseCase');

const prompt = jest.mock('../../../../../models/prompt');

const mockDeletePromptRequest = {
  params: {
    promptID: 1,
  },
};
const deletePromptUseCase = new DeletePromptUseCase(
  mockDeletePromptRequest,
  'success',
  prompt
);

test('Should call static method for deleting prompt', async () => {
  const result = DeletePromptUseCase.create(
    mockDeletePromptRequest,
    'success',
    prompt
  );
  expect(result.request).toEqual(mockDeletePromptRequest);
});

test('Should delete prompt in database', async () => {
  jest
    .spyOn(DeletePromptUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(DeletePromptUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  prompt.findOne = jest.fn(() => {
    return true;
  });

  prompt.update = jest.fn(() => {
    return [1];
  });

  const result = await deletePromptUseCase.execute();
  expect(result.msgCode).toEqual('PROMPT_DELETED');
});

test('Should throw exception delete prompt in database', async () => {
  jest
    .spyOn(DeletePromptUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(DeletePromptUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  prompt.findOne = jest
    .fn()
    .mockRejectedValue(new Error('Deleting prompt in DB failed'));

  prompt.update = jest
    .fn()
    .mockRejectedValue(new Error('Deleting prompt in DB failed'));

  try {
    await deletePromptUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Deleting prompt in DB failed');
  }
});
