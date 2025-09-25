const { Router } = require('express');
const PostCommentOrReplyUseCase = require('./PostCommentOrReplyUseCase');
const GetCommentsAndRepliesUseCase = require('./GetCommentsAndRepliesUseCase');
const DeleteCommentOrReplyUseCase = require('./DeleteCommentOrReplyUseCase');
const EditCommentOrReplyUseCase = require('./EditCommentOrReplyUseCase');
const GetCommentDetailUsecase = require('./GetCommentDetailUsecase');
const RecoverSoftDeletedCommentOrReply = require('./RecoverSoftDeletedCommentOrReply');
const joiValidation = require('../../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const Authenticate = require('../../../../middleware/Authentication');

const commentsRouter = Router();

commentsRouter.post(
  '/',
  Authenticate,
  joiValidation(joiSchemas.PostCommentSchema, 'body'),
  async (request, response) => {
    const useCase = PostCommentOrReplyUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

commentsRouter.delete(
  '/',
  Authenticate,
  joiValidation(joiSchemas.DeleteCommentOrReplySchema, 'body'),
  async (request, response) => {
    const useCase = DeleteCommentOrReplyUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

commentsRouter.patch(
  '/',
  Authenticate,
  joiValidation(joiSchemas.EditCommentOrReplySchema, 'body'),
  async (request, response) => {
    const useCase = EditCommentOrReplyUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

commentsRouter.patch(
  '/recover-comment-reply',
  Authenticate,
  joiValidation(joiSchemas.RecoverSoftDeletedCommentOrReply, 'body'),
  async (request, response) => {
    const useCase = RecoverSoftDeletedCommentOrReply.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

commentsRouter.get(
  '/:memoryID/comment/:commentID',
  Authenticate,
  async (request, response) => {
    const useCase = GetCommentDetailUsecase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

commentsRouter.get('/:memoryID', Authenticate, async (request, response) => {
  const useCase = GetCommentsAndRepliesUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

module.exports = { commentsRouter };
