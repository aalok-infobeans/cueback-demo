jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return {
    Client: jest.fn(() => mClient),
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
const HidePromptUseCase = require('../../../../api/v1/prompts/HidePromptUseCase');

const hideprompt = jest.mock('../../../../models/promptuserhide');

jest.mock('../../../../core/serviceCallUtils', () => {
  return jest.fn();
});

const {
  mockHidePromptRequest,
  mockHidePromptResponse,
} = require('../../../_TestMocks_/PromptUtilsConstants');

const hidePromptUseCase = new HidePromptUseCase(
  mockHidePromptRequest,
  'success',
  hideprompt
);

test('Should call static method for adding prompt', async () => {
  const result = HidePromptUseCase.create(
    mockHidePromptRequest,
    'success',
    hideprompt
  );
  expect(result.request).toEqual(mockHidePromptRequest);
});

test('Should add prompt in database', async () => {
  jest
    .spyOn(HidePromptUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  hideprompt.create = jest.fn(() => {
    return mockHidePromptResponse;
  });
  const result = await hidePromptUseCase.execute();
  expect(result.msgCode).toEqual('PROMPT_HIDE');
});

test('Should throw exception add prompt in database', async () => {
  jest
    .spyOn(HidePromptUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest.spyOn(HidePromptUseCase.prototype, 'validate').mockReturnValueOnce(true);

  hideprompt.create = jest
    .fn()
    .mockRejectedValue(new Error('Adding prompt in DB failed'));

  try {
    await hidePromptUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Adding prompt in DB failed');
  }
});
