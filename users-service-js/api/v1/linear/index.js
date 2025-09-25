const { Router } = require('express');

const joiValidation = require('../../../middleware/LinearRequestValidation');
const validateCaptchaAndInternalRequest = require('../../../middleware/CaptchaValidation');
const CreateLinearIssueUseCase = require('./CreateLinearIssueUseCase');

const linearRouter = Router();

linearRouter.post(
  '',
  joiValidation,
  validateCaptchaAndInternalRequest,
  async (req, res) => {
    const usecase = CreateLinearIssueUseCase.create(req, res);
    await usecase.executeAndHandleErrors();
  }
);

module.exports = {
  linearRouter,
};
