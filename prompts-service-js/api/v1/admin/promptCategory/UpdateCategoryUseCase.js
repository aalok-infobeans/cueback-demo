const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Category } = require('../../../../models');
// eslint-disable-next-line import/extensions
const Role = require('../../../../common/enumerations/Role');
const { mapResponseData } = require('../../../../core/promptCategoryUtils');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');

module.exports = class UpdateCategoryUseCase extends BaseUseCase {
  constructor(request, response, category) {
    super(request, response);
    this.category = category;
    this.logger = this.logger.getContext('', {
      file: 'AddCategoryUseCase.js',
    });
  }

  validate(decodeCategoryID) {
    const { categoryID } = this.request.params;
    if (categoryID && !decodeCategoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_CATEGORY_ID'));
    }
  }

  async execute() {
    const { body, headers } = this.request;
    const { categoryID } = this.request.params;
    const loggedInUser = this.request.user;
    let msgCode;
    let categoryData;
    let mappedDataObject = {};
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    const decodeCategoryID = decodeHashIDToSequenceID(categoryID);
    this.validate(categoryID);
    const [decodedCategoryID] = decodeCategoryID;
    try {
      const { name, emoji } = body;
      const mappedData = { name, emoji };
      const isUpdate = await this.category.update(mappedData, {
        where: { id: +decodedCategoryID },
      });
      if (isUpdate && isUpdate[0] === 1) {
        msgCode = 'PROMPT_CATEGORY_UPDATED';
        categoryData = await this.category.findByPk(+decodedCategoryID);
        mappedDataObject = mapResponseData(categoryData);
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }
      this.logger.info(
        `Update Prompt Category :: ${JSON.stringify(categoryData)}`
      );

      return { data: mappedDataObject, msgCode };
    } catch (error) {
      this.logger.error(
        'Error occurred in UpdateCategoryUseCase ::',
        error.message
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateCategoryUseCase(request, response, Category);
    return useCase;
  }
};
