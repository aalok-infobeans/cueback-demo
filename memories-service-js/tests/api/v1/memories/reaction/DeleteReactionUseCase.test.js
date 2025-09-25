jest.mock('../../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../../core/serviceCallUtils', () => {
  return jest.fn();
});

const DeleteReactionUseCase = require('../../../../../api/v1/memories/reactions/DeleteReactionUseCase');
const {
  mockDeleteReactionRequest,
} = require('../../../../_TestMocks_/ReactionUtilsContants');

const reaction = jest.mock('../../../../../models/reaction');

const deleteReactionUseCase = new DeleteReactionUseCase(
  mockDeleteReactionRequest,
  'success',
  reaction
);

test('Should call static method for get reaction for memory', async () => {
  const result = DeleteReactionUseCase.create(
    mockDeleteReactionRequest,
    'success',
    reaction
  );
  expect(result.request).toEqual(mockDeleteReactionRequest);
});

test('Should delete reaction in database', async () => {
  jest
    .spyOn(DeleteReactionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(DeleteReactionUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  reaction.findOne = jest.fn(() => {
    return true;
  });
  reaction.destroy = jest.fn(() => {
    return 1;
  });

  const result = await deleteReactionUseCase.execute();
  expect(result.msgCode).toEqual('REACTION_DELETED');
});

test('Should throw exception for delete reaction in database', async () => {
  jest
    .spyOn(DeleteReactionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(DeleteReactionUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  reaction.findOne = jest
    .fn()
    .mockRejectedValue(new Error('delete reaction DB failed'));

  reaction.destroy = jest
    .fn()
    .mockRejectedValue(new Error('delete reaction failed'));

  try {
    await deleteReactionUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('delete reaction DB failed');
  }
});
