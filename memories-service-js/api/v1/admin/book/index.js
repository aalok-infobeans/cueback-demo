const { Router } = require('express');
const GetBooksCreationRequestUseCase = require('./GetBooksCreationRequestUseCase');
const GetMemoriesOfBooksUseCase = require('./GetMemoriesOfBooksUseCase');
const UpdateBooksCreationRequestUseCase = require('./UpdateBooksCreationRequestStatusUseCase');
const DeleteBooksCreationRequestUseCase = require('./DeleteBooksCreationRequestUseCase');
const DownloadBookMemories = require('./DownloadBookMemories');

const Authenticate = require('../../../../middleware/Authentication');

const adminBookRouter = Router();

// Update books creation request by user
adminBookRouter.patch('/:bookID', Authenticate, async (request, response) => {
  const useCase = UpdateBooksCreationRequestUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// Update books creation request by user
adminBookRouter.delete('/:bookID', Authenticate, async (request, response) => {
  const useCase = DeleteBooksCreationRequestUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// get the list of books creation request of user
adminBookRouter.get('/list', Authenticate, async (request, response) => {
  const useCase = GetBooksCreationRequestUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// get the list of memories of book creation request
adminBookRouter.get(
  '/memories/:bookID',
  Authenticate,
  async (request, response) => {
    const useCase = GetMemoriesOfBooksUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
adminBookRouter.get(
  '/download/:bookID',
  Authenticate,
  async (request, response) => {
    const useCase = DownloadBookMemories.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = {
  adminBookRouter,
};
