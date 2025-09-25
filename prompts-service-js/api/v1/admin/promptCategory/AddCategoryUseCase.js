const BaseUseCase = require('../../../BaseUseCase');
const { Category } = require('../../../../models');
// eslint-disable-next-line import/extensions
const Role = require('../../../../common/enumerations/Role');
const { mapResponseData } = require('../../../../core/promptCategoryUtils');

module.exports = class AddCategoryUseCase extends BaseUseCase {
  constructor(request, response, category) {
    super(request, response);
    this.category = category;
    this.logger = this.logger.getContext('', {
      file: 'AddCategoryUseCase.js',
    });
  }

  async execute() {
    const { body, headers } = this.request;
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    try {
      const { name, emoji } = body;
      const promptCategoryData = await this.createPromptCategory({
        name,
        emoji,
      });
      this.logger.info(
        `Add Prompt Category :: ${JSON.stringify(promptCategoryData)}`
      );
      const mappedDataObject = mapResponseData(promptCategoryData);
      return { data: mappedDataObject, msgCode: 'PROMPT_CATEGORY_ADDED' };
    } catch (error) {
      this.logger.error('Error occurred in AddPromptUseCase ::', error.message);
      this.logger.error(error.stack);
      throw error;
    }
  }

  async createPromptCategory(mappedData) {
    try {
      const mapDataResult = await this.category.create(mappedData);
      return mapDataResult;
    } catch (error) {
      this.logger.error(
        'Error occurred in mapping the data while creating prompt category::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddCategoryUseCase(request, response, Category);
    return useCase;
  }
};
