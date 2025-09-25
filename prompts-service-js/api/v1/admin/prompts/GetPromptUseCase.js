const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Prompt } = require('../../../../models');
const { mapDbResponseData } = require('../../../../core/promptUtils');

// eslint-disable-next-line import/extensions
const Role = require('../../../../common/enumerations/Role');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const generalUtils = require('../../../../core/generalUtils');

const { envData } = require('../../../../config/config');

const { PAGE_SIZE_LIMIT } = envData;

module.exports = class GetPromptUseCase extends BaseUseCase {
  constructor(request, response, prompt) {
    super(request, response);
    this.prompt = prompt;
    this.logger = this.logger.getContext('', {
      file: 'GetPromptUseCase.js',
    });
  }

  validate(decodePromptID) {
    const { promptID } = this.request.params;
    if (promptID && !decodePromptID.length) {
      throw new HttpError(400, this.request.t('INVALID_PROMPT_ID'));
    }
  }

  validateCategoryID(decodeCategoryID) {
    const { categoryID } = this.request.query;
    const categoryIDs = categoryID.split(',');
    for (let i = 0; i < categoryIDs; i += 1) {
      if (categoryIDs[i] && !decodeCategoryID.length) {
        throw new HttpError(400, this.request.t('INVALID_CATEGORY_ID'));
      }
    }
  }

  async getAllPromptFromDbForPromptId(reqArguments) {
    const { predicate, pageIndex, pageSize } = reqArguments;
    const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
    const response = await this.prompt.findAndCountAll({
      limit,
      offset,
      ...predicate,
      distinct: true,
      attributes: { exclude: [] },
    });
    const prompts = generalUtils.getPagingData(response, pageIndex, limit);
    return { prompts: prompts.dataItems, page: prompts.page };
  }

  async execute() {
    try {
      const { promptID } = this.request.params;
      const { categoryID, pageIndex, pageSize } = this.request.query;
      const { headers } = this.request;
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );

      if (pageSize) {
        if (+pageSize > PAGE_SIZE_LIMIT) {
          throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
        }
      }

      const predicate = { where: { is_deleted: false } };
      if (promptID) {
        const decodePromptID = decodeHashIDToSequenceID(promptID);
        this.validate(decodePromptID);
        const [decodedPromptID] = decodePromptID;
        predicate.where.id = +decodedPromptID;
      }

      if (categoryID) {
        const decodeCategoryID = categoryID
          .split(',')
          .map((item) => decodeHashIDToSequenceID(item));
        this.validateCategoryID(decodeCategoryID);
        predicate.where.category_id = decodeCategoryID;
      }

      const { prompts, page } = await this.getAllPromptFromDbForPromptId({
        pageIndex,
        pageSize,
        predicate,
      });

      let msgCode;
      let responseData;
      if (prompts && prompts.length) {
        responseData = mapDbResponseData(prompts);
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'NO_DATA_FOUND';
      }
      return { data: responseData, page, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetPromptUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetPromptUseCase(request, response, Prompt);
    return useCase;
  }
};
