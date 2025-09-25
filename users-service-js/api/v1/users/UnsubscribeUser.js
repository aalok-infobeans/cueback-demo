const HttpError = require('standard-http-error');
const jwt = require('jsonwebtoken');
const BaseUseCase = require('../../BaseUseCase');
const EmailPartType = require('../../../common/enumerations/EmailPartType');
const { User } = require('../../../models');
const { envData } = require('../../../config/config');

const { JWT_SECRET_CODE } = envData;

module.exports = class UnsubscribeUser extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'UnsubscribeUser',
    });
  }

  validate(body, decoded) {
    const { userID } = body;
    if (userID !== decoded.userID) {
      throw new HttpError(400, this.request.t('UUID_NOT_EXIST'));
    }
  }

  async execute() {
    try {
      const { headers, body } = this.request;
      const { token } = headers;
      const decoded = jwt.verify(token, JWT_SECRET_CODE);
      const { userID, emailType } = body;

      this.validate(body, decoded);

      const userDetailObj = await this.user.findOne({
        where: { cognito_uid: userID },
        raw: true,
      });

      if (userDetailObj) {
        const { config } = userDetailObj;
        if (!config.emailPreferences) {
          config.emailPreferences = {
            memoryActivities: true,
            generalUpdates: true,
            newOffers: true,
            writingReminders: {
              frequency: 1,
              startDate: new Date(),
            },
          };
        }

        switch (emailType) {
          case EmailPartType.WRITING_REMINDER_PART:
            config.emailPreferences.writingReminders = {
              frequency: 0,
              startDate: new Date(),
            };
            break;
          case EmailPartType.DAILY_SUMMARY_PART:
            config.emailPreferences.memoryActivities = false;
            break;
          case EmailPartType.ALL_PART:
            config.emailPreferences.memoryActivities = false;
            config.emailPreferences.generalUpdates = false;
            config.emailPreferences.newOffers = false;
            config.emailPreferences.writingReminders = {
              frequency: 0,
              startDate: new Date(),
            };
            break;

          default:
            break;
        }
        if (EmailPartType.getGeneralUpdatesList().includes(emailType)) {
          config.emailPreferences.generalUpdates = false;
        }
        const result = await this.user.update(
          { config },
          {
            where: { cognito_uid: userID },
            silent: true,
          }
        );

        let msgCode = 'NO_DATA_FOUND';
        if (result) {
          msgCode = 'DATA_UPDATED';
        }

        return { data: {}, msgCode };
      }
      const msgCode = 'NO_DATA_FOUND';
      return { data: {}, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in UnsubscribeUser ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UnsubscribeUser(request, response, User);
    return useCase;
  }
};
