const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Prompt, Category, PromptUserHide } = require('../../../../models');
// eslint-disable-next-line import/extensions
const Role = require('../../../../common/enumerations/Role');
const db = require('../../../../models');
const { mapData, mapResponseData } = require('../../../../core/promptUtils');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const { setDataIntoCache } = require('../../../../core/redisUtils');
const { envData } = require('../../../../config/config');
const {
  createIndex,
  mapPromptData,
} = require('../../../../core/typesenseUtils');

const { CACHE_PREFIX, ENABLE_GLOBAL_SEARCH = 0 } = envData;
const redisKey = `${CACHE_PREFIX}-Prompts`;

module.exports = class AddPromptUseCase extends BaseUseCase {
  constructor(request, response, prompt, category, promptUserHide) {
    super(request, response);
    this.prompt = prompt;
    this.category = category;
    this.promptUserHide = promptUserHide;
    this.logger = this.logger.getContext('', {
      file: 'AddPromptUseCase.js',
    });
  }

  validate(decodeCategoryID) {
    const { body } = this.request;
    if (body.categoryID && !decodeCategoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_CATEGORY_ID'));
    }
  }

  async hidePrompt(mappedData, t) {
    try {
      const promptUserHideObject = await this.promptUserHide.bulkCreate(
        mappedData,
        {
          transaction: t,
        }
      );
      this.logger.info(
        `hide user prompt data :: ${JSON.stringify(promptUserHideObject)}`
      );
    } catch (error) {
      this.logger.error('Error occurred in hidePrompt::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { body, headers } = this.request;
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const decodeCategoryID = decodeHashIDToSequenceID(body.categoryID);
    this.validate(body.categoryID);
    const [decodedCategoryID] = decodeCategoryID;
    body.categoryID = decodedCategoryID;

    try {
      const responseData = [];
      const mappedData = mapData(body);
      const result = await db.sequelize.transaction(async (t) => {
        if (mappedData.category_id) {
          const categoryDetails = await this.findCategoryById(
            +mappedData.category_id,
            t
          );

          if (!categoryDetails) {
            throw new HttpError(400, this.request.t('CATEGORY_ID_NOT_FOUND'));
          }
        }

        const promptData = await this.createMapData(mappedData, t);
        const hideUserArray = promptData.hide_user.split(',');
        const hideUserObject = hideUserArray.map((item) => ({
          user_id: item,
          prompt_id: promptData.id,
          hidden_by: Role.Superadmin,
        }));
        await this.hidePrompt(hideUserObject, t);
        this.logger.info(`Add Prompt :: ${JSON.stringify(promptData)}`);
        const mappedDataObject = mapResponseData(promptData);
        return { promptData: mappedDataObject, msgCode: 'PROMPT_ADDED' };
      });
      const { promptID } = result.promptData;
      const [decodedPromptID] = decodeHashIDToSequenceID(promptID);
      responseData.push(result.promptData);
      await setDataIntoCache(`${redisKey}-${decodedPromptID}`, {
        responseData,
      });
      // Index collection in typesense for search
      if (+ENABLE_GLOBAL_SEARCH) {
        const documentData = mapPromptData(responseData);
        await createIndex({
          collectionName: 'prompt',
          document: documentData[0],
        });
      }
      return { data: result.promptData, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in AddPromptUseCase ::', error.message);
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findCategoryById(categoryId, t) {
    try {
      const categoryDetails = await this.category.findByPk(categoryId, {
        transaction: t,
      });
      return categoryDetails;
    } catch (error) {
      this.logger.error(
        'Error occurred while fetching category details by primary key ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async createMapData(mappedData, t) {
    try {
      const mapDataResult = await this.prompt.create(mappedData, {
        transaction: t,
      });
      return mapDataResult;
    } catch (error) {
      this.logger.error(
        'Error occurred in mapping the data while creating prompt::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddPromptUseCase(
      request,
      response,
      Prompt,
      Category,
      PromptUserHide
    );
    return useCase;
  }
};
