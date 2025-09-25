jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});
const GetMemoryCollaboratorsUseCase = require('../../../../api/v1/memories/GetMemoryCollaboratorsUseCase');
const {
  mockGetMemoryCollaboratorsUseCaseRequest,
  mockGetMemoryCollaboratorFindResponse,
} = require('../../../_TestMocks_/MemoryUtilsConstants');

const memoryCollaborator = jest.mock('../../../../models/memorycollaborator');
jest.mock('../../../../core/serviceCallUtils', () => {
  return {
    callUserService: jest.fn().mockReturnValue({
      data: [
        {
          name: {
            first: 'Raman',
            last: 'Singh',
          },
          bio: 'About me',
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

jest.mock('../../../../core/memoryUtils', () => {
  return {
    mapMemoryCollaboratorResponseData: jest.fn().mockReturnValue([
      {
        memoryID: 51,
        reminded: 0,
        color: 'fefefe',
        status: 0,
        user: {
          name: {
            first: 'Raman',
            last: 'Singh',
          },
          bio: 'About me',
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
        date: {
          lastActionDate: 1661172077,
          updated: 1661172077,
          created: 1661172077,
        },
      },
    ]),
  };
});

test('Should call static method for get memory collaborators', async () => {
  const getMemoryCollaboratorsUseCase = GetMemoryCollaboratorsUseCase.create(
    mockGetMemoryCollaboratorsUseCaseRequest,
    'success',
    memoryCollaborator
  );
  expect(getMemoryCollaboratorsUseCase.request).toEqual(
    mockGetMemoryCollaboratorsUseCaseRequest
  );
});

test('Should call execute method for get memory collaborators', async () => {
  const getMemoryCollaboratorsUseCase = new GetMemoryCollaboratorsUseCase(
    mockGetMemoryCollaboratorsUseCaseRequest,
    'success',
    memoryCollaborator
  );
  jest
    .spyOn(GetMemoryCollaboratorsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryCollaborator.findAll = jest.fn(() => {
    return mockGetMemoryCollaboratorFindResponse;
  });
  const result = await getMemoryCollaboratorsUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('Should throw exception while calling execute method of get memory collaborators', async () => {
  const getMemoryCollaboratorsUseCase = new GetMemoryCollaboratorsUseCase(
    mockGetMemoryCollaboratorsUseCaseRequest,
    'success',
    memoryCollaborator
  );
  jest
    .spyOn(GetMemoryCollaboratorsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryCollaborator.findAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while get memory collaborators')
    );
  try {
    await getMemoryCollaboratorsUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred while get memory collaborators');
  }
});
