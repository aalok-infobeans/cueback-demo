/* eslint-disable no-await-in-loop */
const HttpError = require('standard-http-error');
const { Sequelize, Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const {
  Prompt,
  PromptUserHide,
  PromptCategory,
  Subprompt,
  PromptMemory,
} = require('../../../models');
const { mapPromptDbResponseData } = require('../../../core/promptUtils');
const Role = require('../../../common/enumerations/Role');
const {
  decodeHashIDToSequenceID,
  decodeHashIDToSequenceIDNumber,
} = require('../../../core/hashidUtils');
const generalUtils = require('../../../core/generalUtils');
const { envData } = require('../../../config/config');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const {
  callReccEngine,
  callUserService,
} = require('../../../core/serviceCallUtils');
const { setDataIntoCache, getCachedData } = require('../../../core/redisUtils');

const {
  CUSTOM_PAGE_SIZE,
  CACHE_PREFIX,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
} = envData;
const redisKey = `${CACHE_PREFIX}-Prompts`;

module.exports = class GetPromptUseCase extends BaseUseCase {
  constructor(request, response, prompt, promptUserHide) {
    super(request, response);
    this.prompt = prompt;
    this.promptUserHide = promptUserHide;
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

  // used for recommended sort
  async getRandomPrompts(numPrompts, excludeIds = []) {
    const options = {
      order: Sequelize.literal('RAND()'),
      limit: numPrompts,
      where: {
        id: {
          [Sequelize.Op.notIn]: excludeIds,
        },
      },
    };
    const prompts = await this.prompt.findAll(options);
    return prompts;
  }

  // used for recommended sort
  async getSequentialId(userID) {
    try {
      const headers = {
        username: INTERNAL_CALL_USERNAME,
        password: INTERNAL_CALL_PASSWORD,
        apptype: AppType.MicroService,
        platform: Platform.Other,
      };
      const requestParams = {
        endPoint: `/v1/users/sequentialId/${userID}`,
        headers,
      };
      const result = await callUserService(requestParams);
      if (result) {
        return result.data.id;
      }
      return null;
    } catch (error) {
      this.logger.error('Error occurred in getSequentialId::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  // used for recommended sort
  async getRecommendedPrompts(userId, count = 10) {
    try {
      this.logger.info('getRecommendedPrompts function started.');
      const sequentialId = await this.getSequentialId(userId);
      // call recc engine for the userId first.
      const reccEngineParams = {
        endPoint: `prompts/${sequentialId}`,
        methodName: 'GET',
        requestBody: { count },
      };
      const recommendedList = await callReccEngine(reccEngineParams);
      const reccLen = recommendedList ? recommendedList.length : 0;
      this.logger.info(
        `Got ${reccLen} prompts from the recommendation engine.`
      );

      const promptIds = recommendedList.map((item) => item.promptId);
      let recommendedPrompts = [];

      if (promptIds.length > 0) {
        recommendedPrompts = await this.prompt.findAll({
          where: { id: promptIds },
        });
      }

      let prompts = recommendedPrompts;
      if (recommendedPrompts.length < count) {
        const remainingCount = count - recommendedPrompts.length;
        const randomPrompts = await this.getRandomPrompts(
          remainingCount,
          promptIds
        );
        prompts = recommendedPrompts.concat(randomPrompts);
      }
      this.logger.info(
        `Returning ${recommendedPrompts.length} prompts to the caller.`
      );

      this.logger.info('getRecommendedPrompts function ended.');
      return prompts;
    } catch (error) {
      // Log any errors that occurred.
      this.logger.error(
        `An error occurred in getRecommendedPrompts: ${error.message}`
      );
      throw error;
    }
  }

  // gets promptIds from DB based on the predicate
  // used for popular sort
  async getPromptIdsFromDB(predicate) {
    try {
      const response = await this.prompt.findAll({
        ...predicate,
        attributes: ['id'],
      });
      return response;
    } catch (error) {
      this.logger.error('Error occurred in getAllPromptsFromDb ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  // builds prompt response data from cache and DB for the given promptIds
  // also maintains the order of the prompts based on the original order
  // since we have popular and recommended sort, we need to maintain the order of the prompts
  async buildPromptDataFromCacheAndDB(promptIds) {
    const data = new Array(promptIds.length);
    const promptIdsNotInCache = [];

    // Check for cached data first
    for (let i = 0; i < promptIds.length; i += 1) {
      const key = promptIds[i];
      const cachedResult = await getCachedData(`${redisKey}-${key}`);
      if (cachedResult) {
        this.logger.info(`serving key: ${redisKey}-${key} from prompts cache`);
        data[i] = cachedResult.prompt; // Directly place in the correct position
      } else {
        promptIdsNotInCache.push({ key, index: i });
      }
    }

    // Fetch from DB if not in cache
    if (promptIdsNotInCache.length > 0) {
      const dbKeys = promptIdsNotInCache.map((item) => item.key);
      const response = await this.prompt.findAll({
        where: { id: dbKeys },
        include: [{ model: Subprompt, required: false }],
        order: [[Subprompt, 'id', 'ASC']],
      });

      const plainResponse = response.map(
        (promptInstance) => promptInstance.dataValues
      );
      const responseData = mapPromptDbResponseData(plainResponse);

      await Promise.all(
        responseData.map(async (prompt) => {
          const decodedPromptId = decodeHashIDToSequenceIDNumber(
            prompt.promptID
          );
          await setDataIntoCache(`${redisKey}-${decodedPromptId}`, { prompt });

          const originalIndex = promptIdsNotInCache.find(
            (item) => item.key === decodedPromptId
          ).index;
          data[originalIndex] = prompt; // Place in the correct position
        })
      );
    }

    return data;
  }

  async execute() {
    try {
      const { sort } = this.request.body;
      const { headers } = this.request;
      let userID;
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        userID = loggedInUser.sub;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser,
          headers
        );
      } else {
        // For the internal service call, userid should pass in the request headers
        userID = headers.userid;
      }

      let msgCode = 'DATA_SUCCESS';
      let responseData = [];
      let prompt;
      let promptIdWithPagination;
      // check what sort type is coming in from FE
      // in case of recommended sort, get the count of prompts from request body.
      // in case of popular sort, get the category ID from the url parameter.
      if (sort == 'recommended') {
        const { count } = this.request.body;
        const prompts = await this.getRecommendedPrompts(userID, count);
        if (prompts && prompts.length) {
          responseData = mapPromptDbResponseData(prompts);
          msgCode = 'DATA_SUCCESS';
        } else {
          msgCode = 'NO_DATA_FOUND';
        }
      } else {
        // get popular prompts by category
        const { categoryID, pageIndex, pageSize, ageBound, unanswered } =
          this.request.query;

        if (pageSize) {
          if (+pageSize > CUSTOM_PAGE_SIZE) {
            throw new HttpError(400, this.request.t('CUSTOM_PAGESIZE_LIMIT'));
          }
        }
        const predicate = {
          where: { is_deleted: false },
          include: [],
          group: ['Prompt.id'],
          order: [],
        };

        // Filter by category
        if (categoryID) {
          const decodeCategoryID = categoryID
            .split(',')
            .map((item) => decodeHashIDToSequenceID(item));
          this.validateCategoryID(decodeCategoryID);

          predicate.where['$PromptCategories.category_id$'] = {
            [Op.in]: decodeCategoryID,
          };
          predicate.include.push({
            model: PromptCategory,
            required: true,
            attributes: [],
          });
        }

        // Apply age bounds
        if (ageBound) {
          const birthYear = this.request.user['custom:birthyear'];
          // get age from birth year and current  year
          const userAge = new Date().getFullYear() - birthYear;
          predicate.where.age_lower_bound = { [Op.lte]: userAge };
          predicate.where.age_upper_bound = { [Op.gte]: userAge };
        }

        // Exclude hidden prompts for the user
        predicate.include.push({
          model: PromptUserHide,
          as: 'PromptUserHides',
          required: false,
          where: { user_id: userID },
          attributes: [],
        });
        predicate.where['$PromptUserHides.prompt_id$'] = { [Op.is]: null };

        // Filter unanswered prompts
        if (unanswered) {
          predicate.include.push({
            model: PromptMemory,
            as: 'PromptMemories',
            required: false,
            where: { user_id: userID },
            attributes: [],
          });
          predicate.where['$PromptMemories.prompt_id$'] = { [Op.is]: null };
        }

        prompt = await this.getPromptIdsFromDB(predicate);
        let dbPromptIDs = prompt.map((item) => {
          return item.id;
        });

        // apply popular sort on promptIds
        if (sort === 'popular') {
          // Step 1: Retrieve and sort prompts with entries in prompt_memory
          const sortedPrompts = await PromptMemory.findAll({
            where: { prompt_id: dbPromptIDs },
            attributes: [
              'prompt_id',
              [
                Sequelize.fn('COUNT', Sequelize.col('prompt_id')),
                'promptCount',
              ],
            ],
            group: ['prompt_id'],
            order: [[Sequelize.literal('promptCount'), 'DESC']],
          });

          // Extracting the sorted prompt IDs
          const sortedPromptIds = sortedPrompts.map((p) => p.prompt_id);

          // Step 2: Identify prompts without entries in prompt_memory
          const promptsWithoutMemory = dbPromptIDs.filter(
            (id) => !sortedPromptIds.includes(id)
          );

          // Step 3: Append these prompts to the end of  sorted list
          dbPromptIDs = sortedPromptIds.concat(promptsWithoutMemory);
        }
        // When page index value is negative(data without pagination)
        if ((prompt && prompt.length && pageIndex < 0) || pageSize < 0) {
          responseData = await this.buildPromptDataFromCacheAndDB(dbPromptIDs);
          return { data: responseData, msgCode };
        }
        if (prompt && prompt.length) {
          // apply pagination on promptIds
          const { limit } = generalUtils.getPagination(pageIndex, pageSize);
          const promptIDs = generalUtils.getArrayItemsByPaginate(
            dbPromptIDs,
            +pageSize,
            +pageIndex
          );
          const pagingData = {
            rows: promptIDs,
            count: dbPromptIDs.length,
          };

          promptIdWithPagination = generalUtils.getPagingData(
            pagingData,
            pageIndex,
            limit
          );

          const promptIds = promptIdWithPagination.dataItems.map((item) => {
            return item.id || item;
          });
          if (promptIds && promptIds.length) {
            responseData = await this.buildPromptDataFromCacheAndDB(promptIds);
          } else {
            msgCode = 'NO_DATA_FOUND';
          }
        } else {
          msgCode = 'NO_DATA_FOUND';
        }
      }

      return { data: responseData, msgCode, page: promptIdWithPagination.page };
    } catch (error) {
      this.logger.error('Error occurred in GetPromptUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetPromptUseCase(
      request,
      response,
      Prompt,
      PromptUserHide
    );
    return useCase;
  }
};
