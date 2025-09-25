jest.mock('../../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../../core/serviceCallUtils', () => {
  return {
    callUserService: jest.fn().mockReturnValue({
      message: 'SUCCESS',
      code: 200,
    }),
  };
});

const GetReactionMemoryUseCase = require('../../../../../api/v1/memories/reactions/GetReactionMemoryUseCase');

const {
  mockGetReactionForMemoryRequest,
  mockGetReactionForMemoryResponse,
} = require('../../../../_TestMocks_/ReactionUtilsContants');

const reaction = jest.mock('../../../../../models/reaction');

const getReactionMemoryUseCase = new GetReactionMemoryUseCase(
  mockGetReactionForMemoryRequest,
  'success',
  reaction
);

test('Should call static method for get reaction for memory', async () => {
  const result = GetReactionMemoryUseCase.create(
    mockGetReactionForMemoryRequest,
    'success',
    reaction
  );
  expect(result.request).toEqual(mockGetReactionForMemoryRequest);
});

test('Should get reaction for memory in database', async () => {
  jest
    .spyOn(GetReactionMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetReactionMemoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  reaction.findAll = jest.fn(() => mockGetReactionForMemoryResponse);

  const result = await getReactionMemoryUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('Should throw exception for get reaction for memory in database', async () => {
  jest
    .spyOn(GetReactionMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetReactionMemoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  reaction.findAll = jest
    .fn()
    .mockRejectedValue(new Error('Get reaction for memory DB failed'));

  try {
    await getReactionMemoryUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Get reaction for memory DB failed');
  }
});
