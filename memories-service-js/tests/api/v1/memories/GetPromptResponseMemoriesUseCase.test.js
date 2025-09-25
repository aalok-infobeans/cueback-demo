jest.mock('../../../../core/memoryResource', () => {
  return {
    getAllPromptResponseMemories: jest.fn(),
  };
});

const GetPromptResponseMemoriesUseCase = require('../../../../api/v1/memories/GetPromptResponseMemoriesUseCase');
const {
  mockGetPromptResponseMemoriesRequest,
  mockGetAllPromptResponseMemoriesResponse,
} = require('../../../_TestMocks_/MemoryUtilsConstants');

const {
  getAllPromptResponseMemories,
} = require('../../../../core/memoryResource');

const mockResponse = {
  status: jest.fn().mockReturnThis(),
  send: jest.fn(() => mockGetAllPromptResponseMemoriesResponse),
};

test('execute method of GetPromptResponseMemoriesUseCase', async () => {
  const getPromptResponseMemoriesUseCase = new GetPromptResponseMemoriesUseCase(
    mockGetPromptResponseMemoriesRequest,
    mockResponse
  );

  getAllPromptResponseMemories.mockImplementation(() => {
    return mockGetAllPromptResponseMemoriesResponse;
  });
  const result = await getPromptResponseMemoriesUseCase.execute();
  expect(result.data).toEqual(mockGetAllPromptResponseMemoriesResponse);
});

test('Should throw exception for execute method of GetPromptResponseMemoriesUseCase', async () => {
  const getPromptResponseMemoriesUseCase = new GetPromptResponseMemoriesUseCase(
    mockGetPromptResponseMemoriesRequest,
    mockResponse
  );

  getAllPromptResponseMemories.mockImplementation(() => {
    throw new Error('Error occurred while getting prompt response memories');
  });
  try {
    await getPromptResponseMemoriesUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while getting prompt response memories'
    );
  }
});
