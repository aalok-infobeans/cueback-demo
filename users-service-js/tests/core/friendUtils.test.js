const friendUtils = require('../../core/friendUtils');
const {
  mappedUtils,
  mappedResponse,
} = require('../_TestMocks_/approveDeclineFriendConstants');

describe('generalUtils functions and methods', () => {
  test('Testing mapped data function', () => {
    expect(friendUtils.mapData(mappedUtils)).toEqual(mappedResponse);
  });
});
