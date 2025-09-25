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

jest.mock('../../../../core/memoryUtils', () => {
  return {
    mapMemoryDataList: jest.fn().mockReturnValue({ Title: 'Alpha', Status: 1 }),
  };
});

const GetMemoriesListUseCase = require('../../../../api/v1/memories/GetMemoriesListUseCase');
const {
  mockGetMemoriesRequest,
  mockFindMemoriesResponse,
} = require('../../../_TestMocks_/MemoryUtilsConstants');

const memory = jest.mock('../../../../models/memory');
const memoryintocollection = jest.mock(
  '../../../../models/memoryintocollection'
);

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
  };
});

test('Should call static method for get memories', async () => {
  const getMemoriesListUseCase = GetMemoriesListUseCase.create(
    mockGetMemoriesRequest,
    'success',
    memory,
    memoryintocollection
  );
  expect(getMemoriesListUseCase.request).toEqual(mockGetMemoriesRequest);
});

test('execute method of get memories list', async () => {
  const getMemoriesListUseCase = new GetMemoriesListUseCase(
    mockGetMemoriesRequest,
    'success',
    memory,
    memoryintocollection
  );

  jest
    .spyOn(GetMemoriesListUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetMemoriesListUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  memory.findAndCountAll = jest.fn(() => {
    return mockFindMemoriesResponse;
  });
  const result = await getMemoriesListUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('Should throw exception for execute method of get memories list', async () => {
  const getMemoriesListUseCase = new GetMemoriesListUseCase(
    mockGetMemoriesRequest,
    'success',
    memory,
    memoryintocollection
  );

  jest
    .spyOn(GetMemoriesListUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred while get memories list'));
  try {
    await getMemoriesListUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred while get memories list');
  }
});
