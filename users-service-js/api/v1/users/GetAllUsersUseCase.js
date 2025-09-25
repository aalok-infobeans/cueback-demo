const { Op } = require('sequelize');
const moment = require('moment');
const BaseUseCase = require('../../BaseUseCase');
const { User } = require('../../../models');

module.exports = class GetAllUsersUseCase extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'GetAllUsersUseCase.js',
    });
  }

  async execute() {
    const { timeDuration } = this.request.params;
    const { activeuser } = this.request.query;
    try {
      const users = await this.findAllUsers(timeDuration, activeuser);

      return { data: users, msgCode: 'DATA_SUCCESS' };
    } catch (error) {
      this.logger.error('Error occurred in GetAllUsersUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findAllUsers(timeDuration, activeuser) {
    try {
      const dateTime = moment(Date.now())
        .subtract({ hours: timeDuration })
        .format();

      let predicate = {
        where: {
          last_active_time: {
            [Op.lt]: dateTime,
          },
        },
      };
      if (activeuser == 'true') {
        predicate = {
          where: {
            last_active_time: {
              [Op.gt]: dateTime,
            },
          },
        };
      }
      const users = await this.user.findAll({
        ...predicate,
        attributes: ['cognito_uid'],
      });
      return users;
    } catch (error) {
      this.logger.error('Error occurred in findAllUsers ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetAllUsersUseCase(request, response, User);
    return useCase;
  }
};
