const mediaUtils = require('../../core/mediaUtils');

const {
  testMediaObject,
  responseObject,
} = require('../_TestMocks_/UtilsConstants');

describe('mediaUtils-methods', () => {
  test('mapDbToResponseData should generate a response object', () => {
    expect(mediaUtils.mapDbToResponseData(testMediaObject)).toEqual(
      responseObject
    );
  });
});
