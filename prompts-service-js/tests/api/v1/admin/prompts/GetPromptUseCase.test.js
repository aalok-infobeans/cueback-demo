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
jest.mock('../../../../../core/promptUtils', () => {
  return {
    mapDbResponseData: jest.fn().mockReturnValue(),
  };
});
const GetPromptUseCase = require('../../../../../api/v1/admin/prompts/GetPromptUseCase');
const {
  mockGetPromptRequest,
  mockGetPromptResponse,
} = require('../../../../_TestMocks_/PromptUtilsConstants');

const prompt = jest.mock('../../../../../models/prompt');

const getPromptUseCase = new GetPromptUseCase(
  mockGetPromptRequest,
  'success',
  prompt
);

test('Should call static method for get prompt', async () => {
  const result = GetPromptUseCase.create(
    mockGetPromptRequest,
    'success',
    prompt
  );
  expect(result.request).toEqual(mockGetPromptRequest);
});

test('Should get prompt in database', async () => {
  jest.spyOn(GetPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  jest.spyOn(GetPromptUseCase.prototype, 'validate').mockReturnValueOnce(true);
  prompt.findAndCountAll = jest.fn(() => mockGetPromptResponse);

  const result = await getPromptUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('Should throw exception get prompt in database', async () => {
  jest.spyOn(GetPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  jest.spyOn(GetPromptUseCase.prototype, 'validate').mockReturnValueOnce(true);

  prompt.findAndCountAll = jest
    .fn()
    .mockRejectedValue(new Error('Get prompt in DB failed'));

  try {
    await getPromptUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Get prompt in DB failed');
  }
});
