const BaseUseCase = require('../../../BaseUseCase');
const Role = require('../../../../common/enumerations/Role');
const { User } = require('../../../../models');

module.exports = class UpdateUsersEmailSubscription extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'UpdateUsersEmailSubscription',
    });
  }

  async execute() {
    try {
      const {
        primaryEmail,
        memoryActivities,
        generalUpdates,
        newOffers,
        writingReminders,
      } = this.request.body;
      const userDetailObj = await this.user.findOne({
        where: { primary_email: primaryEmail },
        raw: true,
      });

      if (userDetailObj) {
        const { config } = userDetailObj;
        if (!config.emailPreferences) {
          config.emailPreferences = {};
        }
        config.emailPreferences.memoryActivities = memoryActivities;
        config.emailPreferences.generalUpdates = generalUpdates;
        config.emailPreferences.newOffers = newOffers;
        config.emailPreferences.writingReminders = {
          frequency: writingReminders,
          startDate: new Date(),
        };

        const result = await this.user.update(
          { config },
          {
            where: { primary_email: primaryEmail },
            silent: true,
          }
        );

        let msgCode = 'NO_DATA_FOUND';
        if (result) {
          msgCode = 'DATA_UPDATED';
        }

        return { data: config, msgCode };
      }
      const msgCode = 'NO_DATA_FOUND';
      return { data: {}, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in UpdateUsersEmailSubscription ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateUsersEmailSubscription(request, response, User);
    return useCase;
  }
};
