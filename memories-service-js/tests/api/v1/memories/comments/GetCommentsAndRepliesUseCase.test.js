jest.mock('../../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../../core/serviceCallUtils', () => {
  return {
    callUserService: jest.fn().mockReturnValue({
      message: 'SUCCESS',
      code: 200,
    }),
  };
});

jest.mock('../../../../../core/commentUtils', () => {
  return {
    mapCommentsDataForPaging: jest.fn().mockReturnValue({
      userID: 'b37ceb69-6901-499b-a8df-bc89ec505bab',
    }),
    commentMappedData: jest.fn().mockReturnValue({
      name: 'bob ven',
      userID: 'b37ceb69-6901-499b-a8df-bc89ec505bab',
      profilePicture: 'image url',
    }),
    mapCommentReactionUserDbResponseData: jest.fn().mockReturnValue(true),
    prepareCommentReactionData: jest.fn().mockReturnValue(true),
    replyMappedData: jest.fn().mockReturnValue(true),
    mapReplyReactionUserDbResponseData: jest.fn().mockReturnValue(true),
  };
});

const GetCommentsAndRepliesUseCase = require('../../../../../api/v1/memories/comments/GetCommentsAndRepliesUseCase');
const {
  mockGetCommentReplyForMemoryRequest,
  mockGetCommentForMemoryResponse,
  mockGetReplyForCommentResponse,
  mockGetReactionForCommentReplyResponse,
} = require('../../../../_TestMocks_/CommentUtilsConstants');

const comment = jest.mock('../../../../../models/comment');
const reply = jest.mock('../../../../../models/reply');
const reaction = jest.mock('../../../../../models/reaction');
const memory = jest.mock('../../../../../models/memory');

const getCommentsAndRepliesUseCase = new GetCommentsAndRepliesUseCase(
  mockGetCommentReplyForMemoryRequest,
  'success',
  comment,
  reply,
  reaction,
  memory
);

test('Should call static method for get comment and reply for memory', async () => {
  const result = GetCommentsAndRepliesUseCase.create(
    mockGetCommentReplyForMemoryRequest,
    'success',
    reaction
  );
  expect(result.request).toEqual(mockGetCommentReplyForMemoryRequest);
});

test('Should get reaction for comment and reply for memory in database', async () => {
  jest
    .spyOn(GetCommentsAndRepliesUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetCommentsAndRepliesUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  getCommentsAndRepliesUseCase.prepareCommentReactionData = jest.fn(() => {
    return true;
  });
  comment.findAndCountAll = jest.fn(() => mockGetCommentForMemoryResponse);
  reply.findAll = jest.fn(() => mockGetReplyForCommentResponse);
  reaction.findAll = jest.fn(() => mockGetReactionForCommentReplyResponse);

  const result = await getCommentsAndRepliesUseCase.execute();
  expect(result.msgCode).toEqual('DATA_FETCHED');
});
