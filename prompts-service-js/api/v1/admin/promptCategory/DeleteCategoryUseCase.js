const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Category } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');

module.exports = class DeleteCategoryUseCase extends BaseUseCase {
  constructor(request, response, category) {
    super(request, response);
    this.category = category;
    this.logger = this.logger.getContext('', {
      file: 'DeleteCategoryUseCase.js',
    });
  }

  validate(decodeCategoryID) {
    const { categoryID } = this.request.params;
    if (categoryID && !decodeCategoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_CATEGORY_ID'));
    }
  }

  async execute() {
    let msgCode;
    const loggedInUser = this.request.user;
    const { categoryID } = this.request.params;
    const { headers } = this.request;
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const decodeCategoryID = decodeHashIDToSequenceID(categoryID);
    this.validate(categoryID);
    const [decodedCategoryID] = decodeCategoryID;

    try {
      const isCategory = await this.findCategory(decodedCategoryID);
      if (isCategory) {
        const isCategoryDelete = await this.category.update(
          { is_deleted: true },
          {
            where: { id: +decodedCategoryID },
          }
        );
        if (isCategoryDelete && isCategoryDelete[0] === 1) {
          msgCode = 'PROMPT_CATEGORY_DELETED';
        } else {
          msgCode = 'RECORD_NOT_FOUND';
        }
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }
      return { data: {}, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeleteCategoryUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findCategory(categoryID) {
    try {
      const isCategory = await this.category.findOne({
        where: { id: +categoryID },
      });
      return isCategory;
    } catch (error) {
      this.logger.error(
        'Error occurred in findCategory of DeleteCategoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeleteCategoryUseCase(request, response, Category);
    return useCase;
  }
};
