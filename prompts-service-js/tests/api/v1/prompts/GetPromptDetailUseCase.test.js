jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../core/serviceCallUtils', () => {
  return jest.fn();
});
jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});
const GetPromptDetailUseCase = require('../../../../api/v1/prompts/GetPromptDetailUseCase');
const {
  mockGetPromptRequest,
  mockGetPromptDetailsResponse,
} = require('../../../_TestMocks_/PromptUtilsConstants');

const prompt = jest.mock('../../../../models/prompt');

const getPromptDetailUseCase = new GetPromptDetailUseCase(
  mockGetPromptRequest,
  'success',
  prompt
);

test('Should call static method for get prompt details', async () => {
  const result = GetPromptDetailUseCase.create(
    mockGetPromptRequest,
    'success',
    prompt
  );
  expect(result.request).toEqual(mockGetPromptRequest);
});

test('Should get prompt details', async () => {
  jest
    .spyOn(GetPromptDetailUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetPromptDetailUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(
      GetPromptDetailUseCase.prototype,
      'getPromptAndSubpromptsFromDbForPromptId'
    )
    .mockReturnValueOnce(true);
  const result = await getPromptDetailUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('getPromptAndSubpromptsFromDbForPromptId function should throw exception', async () => {
  prompt.findAll = jest
    .fn()
    .mockRejectedValue(
      new Error('Error occurred in getPromptAndSubpromptsFromDbForPromptId')
    );
  try {
    await getPromptDetailUseCase.getPromptAndSubpromptsFromDbForPromptId();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in getPromptAndSubpromptsFromDbForPromptId'
    );
  }
});

test('Should throw exception get prompt details in database', async () => {
  jest
    .spyOn(GetPromptDetailUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetPromptDetailUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  prompt.findAll = jest
    .fn()
    .mockRejectedValue(new Error('Get prompt details DB failed'));

  try {
    await getPromptDetailUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Get prompt details DB failed');
  }
});
