jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return {
    Client: jest.fn(() => mClient),
    sequelize: {
      fn: jest.fn().mockReturnValue({
        prompt: [{ promptID: 123 }],
      }),
      col: jest.fn().mockReturnValue({
        prompt: [{ promptID: 123 }],
      }),
    },
  };
});

jest.mock('../../../../core/serviceCallUtils', () => {
  return {
    callMemoryService: jest.fn().mockReturnValue({
      message: 'SUCCESS',
      code: 200,
      data: [
        {
          promptID: 10,
          promptQuestion: 'Describe what your perfect day looks like',
          categoryID: 1,
          priority: 'P0',
          displayPreference: 'always',
          fromYear: 87665547,
          toYear: 2010,
          degreeID: 23,
          majorID: 1,
          minorID: 1,
          clubID: 3,
          sportID: 23,
          dormitoryID: 543,
          greekAffiliationID: 5,
          hideUser: '506e4f2d-0da7-493f-82ca-00f123c57368',
          isPromptOfWeek: true,
          promptOfWeekDate: '1970-01-15T21:27:46.000Z',
          image:
            'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
          customKeywords: 'good,bad,nice',
          createdAt: '2022-11-18T18:46:28.000Z',
          updatedAt: '2022-11-18T18:46:28.000Z',
        },
      ],
    }),
    callUserService: jest.fn().mockReturnValue({
      data: [
        {
          name: {
            first: 'Raman',
            last: 'Singh',
          },
          bio: 'About Me',
          userID: '6430234c-af4d-4d44-bdac-392f70c44eb0',
          roleID: 1,
          status: 1,
          email: 'raman.singh@mailinator.com',
          profilePictures: {
            upload: 'self.png',
            google: 'google.png',
            apple: 'apple.png',
          },
          createdAt: '2022-08-12T12:36:16.000Z',
          updatedAt: '2022-08-12T12:36:16.000Z',
          lastLogin: '2022-08-12T12:36:16.000Z',
          referralCode: 'cognito_19u0m',
          refferedBy: {},
          address: {
            line1: 'A-1',
            line2: 'Street lane',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
            zip: '400001',
            coordinates: {
              x: 0,
              y: 0,
            },
          },
        },
      ],
    }),
    callReccEngine: jest.fn().mockReturnValue([
      {
        promptID: 10,
        promptQuestion: 'Describe what your perfect day looks like',
        categoryID: 1,
        priority: 'P0',
        displayPreference: 'always',
        fromYear: 87665547,
        toYear: 2010,
        degreeID: 23,
        majorID: 1,
        minorID: 1,
        clubID: 3,
        sportID: 23,
        dormitoryID: 543,
        greekAffiliationID: 5,
        hideUser: '506e4f2d-0da7-493f-82ca-00f123c57368',
        isPromptOfWeek: true,
        promptOfWeekDate: '1970-01-15T21:27:46.000Z',
        image:
          'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
        customKeywords: 'good,bad,nice',
        createdAt: '2022-11-18T18:46:28.000Z',
        updatedAt: '2022-11-18T18:46:28.000Z',
      },
    ]),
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
jest.mock('../../../../core/promptUtils', () => {
  return {
    mapDbResponseData: jest.fn().mockReturnValue(true),
  };
});

const GetPromptUseCase = require('../../../../api/v1/prompts/GetPromptUseCase');
const {
  mockGetPopularPromptRequest,
  mockGetPopularPromptDetailsResponse,
  mockGetPromptResponse,
  mockGetPromptDetailsResponse,
  mockGetRecommendedPromptRequest,
} = require('../../../_TestMocks_/PromptUtilsConstants');

const promptUserHide = jest.mock('../../../../models/promptuserhide');
const prompt = jest.mock('../../../../models/prompt');

test('Should call static method for get prompt', async () => {
  const result = GetPromptUseCase.create(
    mockGetPopularPromptRequest,
    'success',
    prompt
  );
  expect(result.request).toEqual(mockGetPopularPromptRequest);
});

test('Should get prompt popular prompts from database', async () => {
  const getPromptUseCase = new GetPromptUseCase(
    mockGetPopularPromptRequest,
    'success',
    prompt,
    promptUserHide
  );
  jest.spyOn(GetPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  jest.spyOn(GetPromptUseCase.prototype, 'validate').mockReturnValueOnce(true);

  prompt.findAndCountAll = jest.fn(() => mockGetPromptResponse);
  prompt.findAll = jest.fn(() => mockGetPromptDetailsResponse);

  const result = await getPromptUseCase.execute();
  expect(result.msgCode).toEqual('NO_DATA_FOUND');
});

test('getPromptIdsFromDB function should throw exception', async () => {
  const getPromptUseCase = new GetPromptUseCase(
    mockGetPopularPromptRequest,
    'success',
    prompt,
    promptUserHide
  );
  prompt.findAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getPromptIdsFromDB function')
    );
  try {
    await getPromptUseCase.getPromptIdsFromDB();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getPromptIdsFromDB function');
  }
});

test('Tests case for getRandomPrompts function', async () => {
  const getPromptUseCase = new GetPromptUseCase(
    mockGetPopularPromptRequest,
    'success',
    prompt,
    promptUserHide
  );
  prompt.findAll = jest.fn(() => {
    return true;
  });
  await getPromptUseCase.getRandomPrompts(true);
});

// test('getSequentialId function should throw exception', async () => {
//   const getPromptUseCase = new GetPromptUseCase(
//     mockGetPopularPromptRequest,
//     'success',
//     prompt,
//     promptUserHide
//   );
//   callUserService = jest
//     .fn()
//     .mockRejectedValueOnce(
//       new Error('Error occurred in getSequentialId function')
//     );
//   try {
//     await getPromptUseCase.getSequentialId();
//   } catch (e) {
//     // eslint-disable-next-line jest/no-conditional-expect
//     expect(e.message).toEqual('Error occurred in getSequentialId function');
//   }
// });

test('Tests case for getRecommendedPrompts function', async () => {
  const getPromptUseCase = new GetPromptUseCase(
    mockGetPopularPromptRequest,
    'success',
    prompt,
    promptUserHide
  );
  jest.spyOn(GetPromptUseCase.prototype, 'validate').mockReturnValueOnce(true);
  jest
    .spyOn(GetPromptUseCase.prototype, 'getSequentialId')
    .mockReturnValueOnce(true);
  prompt.findAll = jest.fn(() => {
    return true;
  });
  await getPromptUseCase.getRecommendedPrompts(true);
});

test('Tests case for buildPromptDataFromCacheAndDB function', async () => {
  const getPromptUseCase = new GetPromptUseCase(
    mockGetPopularPromptRequest,
    'success',
    prompt,
    promptUserHide
  );
  jest.spyOn(GetPromptUseCase.prototype, 'validate').mockReturnValueOnce(true);
  await getPromptUseCase.buildPromptDataFromCacheAndDB(true);
});

/* @atharva you can continue here writing unit tests for recommended prompts */
// test('Should get prompt recommended prompts from database', async () => {
//   const getPromptUseCase = new GetPromptUseCase(
//     mockGetRecommendedPromptRequest,
//     'success',
//     prompt,
//     promptUserHide
//   );
//   jest.spyOn(GetPromptUseCase.prototype, 'authorize').mockReturnValueOnce(true);
//   jest.spyOn(GetPromptUseCase.prototype, 'validate').mockReturnValueOnce(true);
//
//   // prompt.findAndCountAll = jest.fn(() => mockGetPromptResponse);
//   prompt.findAll = jest.fn(() => mockGetPromptDetailsResponse);
//   const result = await getPromptUseCase.execute();
//   expect(result.msgCode).toEqual('DATA_SUCCESS');
// });
