const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { Category } = require('../../../models');
const { mapDbResponseData } = require('../../../core/promptCategoryUtils');

// eslint-disable-next-line import/extensions
const Role = require('../../../common/enumerations/Role');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

module.exports = class GetCategoryUseCase extends BaseUseCase {
  constructor(request, response, category) {
    super(request, response);
    this.category = category;
    this.logger = this.logger.getContext('', {
      file: 'GetCategoryUseCase.js',
    });
  }

  async getAllCategoryFromDbForCategoryId(predicate) {
    const category = await this.category.findAll({
      ...predicate,
      order: [['custom_order', 'ASC']],
    });
    return category;
  }

  validate(decodeCategoryID) {
    const { categoryID } = this.request.params;
    if (categoryID && !decodeCategoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_CATEGORY_ID'));
    }
  }

  async execute() {
    try {
      const { categoryID } = this.request.params;
      const { headers } = this.request;
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );

      const predicate = { where: { is_deleted: false } };
      if (categoryID) {
        const decodeCategoryID = decodeHashIDToSequenceID(categoryID);
        this.validate(decodeCategoryID);
        const [decodedCategoryID] = decodeCategoryID;
        predicate.where.id = decodedCategoryID;
      }

      const category = await this.getAllCategoryFromDbForCategoryId(predicate);

      let msgCode;
      let responseData;
      if (category && category.length) {
        responseData = mapDbResponseData(category);
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'NO_DATA_FOUND';
      }
      return { data: responseData, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetCategoryUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetCategoryUseCase(request, response, Category);
    return useCase;
  }
};
