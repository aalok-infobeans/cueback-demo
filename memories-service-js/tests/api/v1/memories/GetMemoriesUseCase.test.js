jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});
jest.mock('../../../../services/redis/RedisClient', () => {
  return jest.fn();
});
jest.mock('../../../../config/config', () => {
  return { envData: { CACHE_PREFIX: 'MSM' } };
});

const GetMemoriesUseCase = require('../../../../api/v1/memories/GetMemoriesUseCase');
const {
  mockGetMemoriesRequest,
  mockFindMemoriesResponse,
} = require('../../../_TestMocks_/MemoryUtilsConstants');

jest.mock('../../../../core/memoryResource', () => {
  return {
    Memory: { findAndCountAll: jest.fn().mockReturnValue(true) },
    findAll: jest
      .fn()
      .mockReturnValue({ memories: { page: {} }, msgCode: 'DATA_SUCCESS' }),
  };
});

const memory = jest.mock('../../../../models/memory');

jest.mock('../../../../core/serviceCallUtils', () => {
  return {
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
    callMediaService: jest.fn().mockReturnValue({
      data: {
        images: ['test.jpg'],
        pdfs: ['test.pdf'],
        audios: [],
      },
      message: 'SUCCESS',
      code: 200,
    }),
    callPromptService: jest.fn().mockReturnValue({
      data: [
        {
          promptId: '50z37x0376',
          promptQuestion: 'Its a good day!',
          alternatePromptTitle: 'Wow..Your Beautiful Day',
          memoryTitle: 'Day to Remember...',
          categoryID: 'y683583504',
          priority: 'P0',
          displayPreference: 'always',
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
          isPromptOfWeek: true,
          promptOfWeekDate: '1970-01-15T21:27:46.000Z',
          image:
            'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
          customKeywords: 'good,bad,worst',
          createdAt: '2023-02-01T17:51:31.000Z',
          updatedAt: '2023-02-01T18:04:08.000Z',
        },
      ],
      message: 'SUCCESS',
      code: 200,
    }),
  };
});

test('Should call static method for get memories', async () => {
  const getMemoriesUseCase = GetMemoriesUseCase.create(
    mockGetMemoriesRequest,
    'success',
    memory
  );
  expect(getMemoriesUseCase.request).toEqual(mockGetMemoriesRequest);
});

test('execute method of get memories', async () => {
  const getMemoriesUseCase = new GetMemoriesUseCase(
    mockGetMemoriesRequest,
    'success',
    memory
  );

  jest
    .spyOn(GetMemoriesUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetMemoriesUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  memory.findAndCountAll = jest.fn(() => {
    return mockFindMemoriesResponse;
  });
  const result = await getMemoriesUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('Should throw exception for execute method of get memories', async () => {
  const getMemoriesUseCase = new GetMemoriesUseCase(
    mockGetMemoriesRequest,
    'success',
    memory
  );

  jest
    .spyOn(GetMemoriesUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred while get memories'));
  try {
    await getMemoriesUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred while get memories');
  }
});
