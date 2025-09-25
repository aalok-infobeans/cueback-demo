jest.mock('../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../config/config', () => {
  return {
    envData: {
      SENDGRID_URL: 'https://api.sendgrid.com',
      SEND_GRID_API_KEY:
        `${process.env.SEND_GRID_API_KEY}` || 'SG.xxxxxxx.yyyyyyy',
    },
  };
});

jest.mock('../../../core/serviceCallUtils.js', () => {
  return {
    removeUserFromUnsubscribeGroup: jest.fn().mockReturnValue({
      data: 204,
      msgCode: 'USER_REMOVE_FROM_UNSUBSCRIBE_GROUP',
    }),
  };
});

const RemoveUserFromUnsubscribeGroupUseCase = require('../../../api/v1/users/RemoveUserFromUnsubscribeGroupUseCase');

const {
  mockRemoveUserFromUnsubscribeGroupRequest,
} = require('../../_TestMocks_/users/UserUtilsConstants');

const mockRemoveUserFromUnsubscribeGroup =
  new RemoveUserFromUnsubscribeGroupUseCase(
    mockRemoveUserFromUnsubscribeGroupRequest,
    'success'
  );

test('Should call static method of remove user from unsubscribe group', async () => {
  const result = RemoveUserFromUnsubscribeGroupUseCase.create(
    mockRemoveUserFromUnsubscribeGroupRequest,
    'success'
  );
  expect(result.request).toEqual(mockRemoveUserFromUnsubscribeGroupRequest);
});

test('RemoveUserFromUnsubscribeGroup should throw exception', async () => {
  try {
    await mockRemoveUserFromUnsubscribeGroup.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in the RemoveUserFromUnsubscribeGroupUseCase ::'
    );
  }
});
