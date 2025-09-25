const { Router } = require('express');
const GetBooksCreationRequestUseCase = require('./GetBooksCreationRequestUseCase');
const GetMemoriesForBooksUseCase = require('./GetMemoriesForBooksUseCase');
const AddBooksCreationRequestUseCase = require('./AddBooksCreationRequestUseCase');
const UpdateBooksCreationRequestUseCase = require('./UpdateBooksCreationRequestUseCase');
const GetBookAndMemoryUseCase = require('./GetBookAndMemoryUseCase');

const Authenticate = require('../../../middleware/Authentication');

const bookRouter = Router();

// Create books creation request by user
bookRouter.post('/', Authenticate, async (request, response) => {
  const useCase = AddBooksCreationRequestUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// Update books creation request by user
bookRouter.patch('/:bookID', Authenticate, async (request, response) => {
  const useCase = UpdateBooksCreationRequestUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// get the list of books creation request of user
bookRouter.get('/', Authenticate, async (request, response) => {
  const useCase = GetBooksCreationRequestUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// get the list of published and draft memories to select memory for book creation
bookRouter.get('/memories', Authenticate, async (request, response) => {
  const useCase = GetMemoriesForBooksUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// Get book creation request by book ID
bookRouter.get('/:bookID', Authenticate, async (request, response) => {
  const useCase = GetBookAndMemoryUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

module.exports = {
  bookRouter,
};
