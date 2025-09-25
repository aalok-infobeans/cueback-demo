jest.mock('../../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return {
    Client: jest.fn(() => mClient),
    sequelize: {
      transaction: jest.fn().mockReturnValue({
        memory: [{ promptID: 123 }],
        msgCode: 'PROMPT_ADDED',
      }),
    },
  };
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
const AddPromptUseCase = require('../../../../../api/v1/admin/prompts/AddPromptUseCase');
const {
  mockAddPromptRequest,
  mockAddPromptResponse,
} = require('../../../../_TestMocks_/PromptUtilsConstants');

const prompt = jest.mock('../../../../../models/prompt');
const category = jest.mock('../../../../../models/category');
const promptUserHide = jest.mock('../../../../../models/promptuserhide');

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
      promptID: 1,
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
  };
});

jest.mock('../../../../../core/serviceCallUtils', () => {
  return jest.fn();
});

const addPromptUseCase = new AddPromptUseCase(
  mockAddPromptRequest,
  'success',
  prompt,
  category,
  promptUserHide
);

test('Should call static method for adding prompt', async () => {
  const result = AddPromptUseCase.create(
    mockAddPromptRequest,
    'success',
    prompt,
    category,
    promptUserHide
  );
  expect(result.request).toEqual(mockAddPromptRequest);
});

test('Should throw exception for invalid category id', async () => {
  jest.spyOn(AddPromptUseCase.prototype, 'validate').mockReturnValueOnce(true);

  const addPromptInvalidUseCase = new AddPromptUseCase(
    {
      body: {
        promptQuestion: 'Describe what your perfect day looks like',
        categoryID: 1,
        displayPreference: 1,
        fromYear: 2005,
        toYear: 2010,
      },
    },
    'success',
    prompt,
    category,
    promptUserHide
  );
  try {
    await addPromptInvalidUseCase.validate(23);
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('INVALID_CATEGORY_ID');
  }
});

test('Find category by Id', async () => {
  jest.spyOn(AddPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);

  category.findByPk = jest.fn(() => {
    return {
      category_id: 1,
      name: 'Reminisce',
    };
  });

  const result = await addPromptUseCase.findCategoryById();
  expect(result.category_id).toEqual(1);
});

test('Should throw exception for find category by Id', async () => {
  jest.spyOn(AddPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);

  category.findByPk = jest
    .fn()
    .mockRejectedValue(new Error('Find category by id failed'));

  try {
    await addPromptUseCase.findCategoryById();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Find category by id failed');
  }
});

test('create map data for create prompt', async () => {
  jest.spyOn(AddPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);

  prompt.create = jest.fn(() => {
    return mockAddPromptResponse;
  });
  const result = await addPromptUseCase.createMapData();
  expect(result.promptID).toEqual('y683583504');
});

test('Should throw exception for create map data for create prompt', async () => {
  jest.spyOn(AddPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);

  prompt.create = jest
    .fn()
    .mockRejectedValue(new Error('Create map data failed'));

  try {
    await addPromptUseCase.createMapData();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Create map data failed');
  }
});

test('hide prompt', async () => {
  jest.spyOn(AddPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);

  promptUserHide.bulkCreate = jest.fn(() => {
    return mockAddPromptResponse;
  });
  await addPromptUseCase.hidePrompt(mockAddPromptRequest);
  expect(promptUserHide.bulkCreate).toBeCalled();
});

test('Should throw exception for hide prompt', async () => {
  jest.spyOn(AddPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);

  promptUserHide.bulkCreate = jest
    .fn()
    .mockRejectedValue(new Error('Hide prompt failed'));

  try {
    await addPromptUseCase.hidePrompt(mockAddPromptRequest);
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Hide prompt failed');
  }
});
