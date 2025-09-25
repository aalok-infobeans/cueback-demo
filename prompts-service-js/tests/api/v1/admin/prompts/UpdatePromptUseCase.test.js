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
jest.mock('../../../../../services/redis/RedisClient', () => {
  return jest.fn(true);
});
jest.mock('../../../../../core/redisUtils', () => {
  return {
    deleteCachedData: jest.fn().mockReturnValue(true),
    setDataIntoCache: jest.fn().mockReturnValue(true),
  };
});
const UpdatePromptUseCase = require('../../../../../api/v1/admin/prompts/UpdatePromptUseCase');
const {
  mockUpdatePromptRequest,
  mockAddPromptDbResponse,
} = require('../../../../_TestMocks_/PromptUtilsConstants');

const prompt = jest.mock('../../../../../models/prompt');
const category = jest.mock('../../../../../models/category');

jest.mock('../../../../../core/promptUtils', () => {
  return {
    mapData: jest.fn().mockReturnValue({
      prompt_question: 'promptQuestion',
      category_id: 1,
      priority: 1,
      display_preference: '1',
      from_year: '2022',
      to_year: '2023',
      degree_id: '3',
      major_id: '2',
      minor_id: '2',
      club_id: '1',
      sport_id: '4',
      dormitory_id: '3',
      greek_affiliation_id: '2',
      hide_user: ['506e4f2d-0da7-493f-82ca-00f123c57368'],
    }),

    mapResponseData: jest.fn().mockReturnValue({
      promptQuestion: 'Describe what your perfect day looks like',
      categoryID: 1,
      priority: 1,
      displayPreference: 1,
      fromYear: 2005,
      toYear: 2010,
      degreeID: 23,
      majorID: 1,
      minorID: 1,
      clubID: 3,
      sportID: 23,
      dormitoryID: 543,
      greekAffiliationID: 5,
      hideUser: '506e4f2d-0da7-493f-82ca-00f123c57368',
    }),
    promptData: jest.fn().mockReturnValue({
      promptID: 1,
    }),
  };
});

const updatePromptUseCase = new UpdatePromptUseCase(
  mockUpdatePromptRequest,
  'success',
  prompt,
  category
);

test('Should call static method for updating prompt', async () => {
  const result = UpdatePromptUseCase.create(
    mockUpdatePromptRequest,
    'success',
    prompt,
    category
  );
  expect(result.request).toEqual(mockUpdatePromptRequest);
});

test('Should add prompt in database', async () => {
  jest
    .spyOn(UpdatePromptUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdatePromptUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdatePromptUseCase.prototype, 'getPromptAndCacheIt')
    .mockReturnValueOnce(true);

  prompt.update = jest.fn(() => {
    return [1];
  });

  prompt.findByPk = jest.fn(() => {
    return {
      mockAddPromptDbResponse,
    };
  });

  const result = await updatePromptUseCase.execute();
  expect(result.msgCode).toEqual('PROMPT_UPDATED');
});

test('Tests case for getPromptAndCacheIt function', async () => {
  prompt.findOne = jest.fn(() => {
    return true;
  });
  await updatePromptUseCase.getPromptAndCacheIt(true);
});

test('getPromptAndCacheIt function should throw exception', async () => {
  prompt.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getPromptAndCacheIt function')
    );
  try {
    await updatePromptUseCase.getPromptAndCacheIt();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getPromptAndCacheIt function');
  }
});

test('Should throw exception add prompt in database', async () => {
  jest
    .spyOn(UpdatePromptUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdatePromptUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  prompt.update = jest
    .fn()
    .mockRejectedValue(new Error('Updating prompt in DB failed'));

  prompt.findByPk = jest
    .fn()
    .mockRejectedValue(new Error('Updating prompt in DB failed'));

  try {
    await updatePromptUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Updating prompt in DB failed');
  }
});
