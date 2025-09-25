const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Prompt, Category } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const { mapData, mapResponseData } = require('../../../../core/promptUtils');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const {
  setDataIntoCache,
  deleteCachedData,
} = require('../../../../core/redisUtils');
const {
  updateIndex,
  mapPromptData,
} = require('../../../../core/typesenseUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX, ENABLE_GLOBAL_SEARCH = 0 } = envData;
const redisKey = `${CACHE_PREFIX}-Prompts`;
module.exports = class UpdatePromptUseCase extends BaseUseCase {
  constructor(request, response, prompt, category) {
    super(request, response);
    this.prompt = prompt;
    this.category = category;
    this.logger = this.logger.getContext('', {
      file: 'UpdatePromptUseCase.js',
    });
  }

  validate(decodePromptID) {
    const { promptID } = this.request.params;
    if (promptID && !decodePromptID.length) {
      throw new HttpError(400, this.request.t('INVALID_PROMPT_ID'));
    }
  }

  validateCategoryID(decodeCategoryID) {
    const { categoryID } = this.request.params;
    if (categoryID && !decodeCategoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_CATEGORY_ID'));
    }
  }

  async getPromptAndCacheIt(promptID) {
    try {
      const responseData = [];
      const promptDetailObj = await this.prompt.findOne({
        where: { id: promptID },
        raw: true,
      });
      const data = mapResponseData(promptDetailObj);
      responseData.push(data);
      await setDataIntoCache(`${redisKey}-${promptID}`, {
        responseData,
      });
    } catch (error) {
      this.logger.error('Error occurred in getPromptAndCacheIt ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { body, headers } = this.request;
    const { promptID } = this.request.params;
    const loggedInUser = this.request.user;
    let promptData;
    let msgCode;
    let mappedDataObject = {};
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    const decodePromptID = decodeHashIDToSequenceID(promptID);
    this.validate(decodePromptID);
    const [decodedPromptID] = decodePromptID;

    const decodeCategoryID = decodeHashIDToSequenceID(body.categoryID);
    this.validateCategoryID(body.categoryID);
    const [decodedCategoryID] = decodeCategoryID;
    body.categoryID = decodedCategoryID;

    try {
      const mappedData = mapData(body);
      if (mappedData.category_id) {
        const categoryDetails = await this.findCategoryById(+decodedCategoryID);

        if (!categoryDetails)
          throw new HttpError(400, this.request.t('CATEGORY_ID_NOT_FOUND'));
      }

      const isUpdate = await this.prompt.update(mappedData, {
        where: { id: +decodedPromptID },
      });
      await deleteCachedData(`${redisKey}-${decodedPromptID}`);
      await this.getPromptAndCacheIt(decodedPromptID);
      if (isUpdate && isUpdate[0] === 1) {
        msgCode = 'PROMPT_UPDATED';
        promptData = await this.prompt.findByPk(+decodedPromptID);
        mappedDataObject = mapResponseData(promptData);

        // Update memory Index  in typesense for search
        if (+ENABLE_GLOBAL_SEARCH) {
          const documentData = mapPromptData([mappedDataObject]);
          await updateIndex({
            collectionName: 'prompt',
            document: documentData[0],
            documentID: promptID,
          });
        }
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }
      this.logger.info(`Update Prompt :: ${JSON.stringify(promptData)}`);

      return { data: mappedDataObject, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in UpdatePromptUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findCategoryById(categoryId) {
    try {
      const categoryDetails = await this.category.findByPk(categoryId);
      return categoryDetails;
    } catch (error) {
      this.logger.error(
        'Error occurred while fetching category details by primary key ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdatePromptUseCase(
      request,
      response,
      Prompt,
      Category
    );
    return useCase;
  }
};
