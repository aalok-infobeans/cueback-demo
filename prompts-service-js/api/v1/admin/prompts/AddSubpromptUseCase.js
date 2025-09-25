const { Op } = require('sequelize');
const {
  mapDbResponseData,
  mapPromptDbResponseData,
} = require('../../../../core/promptUtils');
const { setDataIntoCache } = require('../../../../core/redisUtils');

const BaseUseCase = require('../../../BaseUseCase');
const { Prompt, Subprompt } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Prompts`;

module.exports = class AddSubpromptUseCase extends BaseUseCase {
  constructor(request, response, prompt, subprompt) {
    super(request, response);
    this.prompt = prompt;
    this.subprompt = subprompt;
    this.logger = this.logger.getContext('', {
      file: 'AddSubpromptUseCase.js',
    });
  }

  async getPromptIDFromPromptText(promptText) {
    const prompt = await this.prompt.findOne({
      where: {
        promptText: {
          [Op.like]: `%${promptText}%`,
        },
      },
    });

    if (!prompt) {
      throw new Error(
        `No matching prompt found with prompt text provided : ${promptText}  `
      );
    }
    return prompt.id;
  }

  async createSubprompt(
    subpromptQuestion,
    subpromptImageUrl,
    altSubpromptQuestion,
    promptID
  ) {
    const subprompt = await this.subprompt.create({
      subprompt_question: subpromptQuestion,
      subprompt_image: subpromptImageUrl,
      alternate_subprompt_title: altSubpromptQuestion,
      parent_prompt_id: promptID,
    });

    return subprompt;
  }

  async getPromptAndSubpromptsFromDbForPromptId(promptID) {
    try {
      const response = await this.prompt.findAll({
        where: { is_deleted: false, id: +promptID },
        include: [
          {
            model: this.subprompt,
            required: false,
          },
        ],
      });

      // we cannot use 'raw:true' in findAll as it will not return associated data
      // hence we are using map to convert sequelize instance to plain object
      const plainResponse = response.map((promptInstance) => {
        const promptData = promptInstance.dataValues;

        if (promptData.Subprompts) {
          // Map subprompts to plain objects
          promptData.Subprompts = promptData.Subprompts.map(
            (subpromptInstance) => subpromptInstance.dataValues
          );
        }

        return promptData;
      });

      return plainResponse;
    } catch (error) {
      this.logger.error('Error occurred in getPromptFromDbForPromptId ::');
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
    let { promptID } = body;
    const { promptText } = body;
    this.validate(promptText, promptID);

    const { subpromptQuestion, subpromptImageUrl, altSubpromptQuestion } = body;
    let responseObj;
    let responseData;
    let msgCode = 'DATA_SUCCESS';
    try {
      // insert subprompt into database
      // if promptID is not provided in request, use promptText to find promptID
      if (!promptID) {
        promptID = await this.getPromptIDFromPromptText(promptText);
      }
      // use the promptId to insert subprompt into database.
      await this.createSubprompt(
        subpromptQuestion,
        subpromptImageUrl,
        altSubpromptQuestion,
        promptID
      );

      // return the prompt along with the subprompt
      const prompt = await this.getPromptAndSubpromptsFromDbForPromptId(
        promptID
      );
      if (prompt && prompt.length) {
        responseData = mapDbResponseData(prompt);
        responseObj = mapPromptDbResponseData(prompt);
        await setDataIntoCache(`${redisKey}-${promptID}`, {
          responseData,
        });
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'NO_DATA_FOUND';
      }
      return { data: responseObj, msgCode };
    } catch (error) {
      this.logger.error(
        'Error occurred in AddSubpromptUseCase ::',
        error.message
      );
      this.logger.error(error.stack);
      throw Error('Some error occurred while adding subprompt');
    }
  }

  static create(request, response) {
    const useCase = new AddSubpromptUseCase(
      request,
      response,
      Prompt,
      Subprompt
    );
    return useCase;
  }
};
