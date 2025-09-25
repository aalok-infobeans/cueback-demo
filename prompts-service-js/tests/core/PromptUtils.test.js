const promptUtils = require('../../core/promptUtils');
const {
  mockAddPromptResponse,
  mockAddPromptDbResponse,
  mockAddPromptMapData,
  mockAddPromptMapDataRequest,
} = require('../_TestMocks_/PromptUtilsConstants');

jest.mock('../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

describe('promptUtils functions and methods', () => {
  test('promptUtils.mapData() should return the mapped object', () => {
    expect(promptUtils.mapData(mockAddPromptMapDataRequest)).toEqual(
      mockAddPromptMapData
    );
  });
  test('promptUtils.mapResponseData() should return mapped api response object', () => {
    expect(promptUtils.mapResponseData(mockAddPromptDbResponse)).toEqual(
      mockAddPromptResponse
    );
  });
});
