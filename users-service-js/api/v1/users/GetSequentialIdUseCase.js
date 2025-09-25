const BaseUseCase = require('../../BaseUseCase');
const { User } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');

module.exports = class GetSequentialIdUseCase extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'GetSequentialIdUseCase.js',
    });
  }

  async findUserByID(userID) {
    try {
      const user = await this.user.findOne({
        where: {
          cognito_uid: userID,
        },
      });
      if (user) {
        return user.id;
      }
      return null;
    } catch (error) {
      this.logger.error('Error occurred in findUserByID ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      const { headers } = this.request;
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser
        );
      }
      let msgCode = 'NO_DATA_FOUND';
      const data = {};
      const { userId } = this.request.params;
      if (userId) {
        const result = await this.findUserByID(userId);
        if (result) {
          msgCode = 'DATA_SUCCESS';
          data.id = result;
        }
      }
      return {
        data,
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetSequentialIdUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetSequentialIdUseCase(request, response, User);
    return useCase;
  }
};
