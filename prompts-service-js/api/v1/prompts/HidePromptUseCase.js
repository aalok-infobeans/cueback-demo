const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { PromptUserHide } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

module.exports = class HidePromptUseCase extends BaseUseCase {
  constructor(request, response, promptUserHide) {
    super(request, response);
    this.promptUserHide = promptUserHide;
    this.logger = this.logger.getContext('', {
      file: 'HidePromptUseCase.js',
    });
  }

  validate(decodePromptID) {
    const { body } = this.request;
    if (body.promptID && !decodePromptID.length) {
      throw new HttpError(400, this.request.t('INVALID_PROMPT_ID'));
    }
  }

  async execute() {
    const { headers } = this.request;
    const { promptID } = this.request.body;
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;
    const decodePromptID = decodeHashIDToSequenceID(promptID);
    this.validate(promptID);
    const [decodedPromptID] = decodePromptID;

    try {
      await this.hidePrompt({
        user_id: userID,
        prompt_id: decodedPromptID,
        hidden_by: Role.Alumni,
      });

      return { data: {}, msgCode: 'PROMPT_HIDE' };
    } catch (error) {
      this.logger.error(
        'Error occurred in HidePromptUseCase ::',
        error.message
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async hidePrompt(mappedData) {
    try {
      await this.promptUserHide.create(mappedData);
    } catch (error) {
      this.logger.error('Error occurred in hidePrompt::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new HidePromptUseCase(request, response, PromptUserHide);
    return useCase;
  }
};
