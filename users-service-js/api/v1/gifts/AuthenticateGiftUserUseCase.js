const { envData } = require('../../../config/config');
const BaseUseCase = require('../../BaseUseCaseGift');
const { Gift } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const { decodeHashIDToSequenceIDNumber } = require('../../../core/hashidUtils');
const EmailService = require('../../../services/email/SendgridEmailByDynamicTemplate');

const { giftDataWithUser } = require('../../../core/giftUtils');
const GiftStatusType = require('../../../common/enumerations/GiftStatusType');

const { UNSUBSCRIBE_URL_GIFT_FLOW } = envData;

module.exports = class AuthenticateGiftUserUseCase extends BaseUseCase {
  constructor(request, response, gift, emailService) {
    super(request, response);
    this.gift = gift;
    this.emailService = emailService;
    this.logger = this.logger.getContext('', {
      file: 'AuthenticateGiftUserUseCase.js',
    });
  }

  async findAndUpdateGiftUser(giftId, userId) {
    try {
      await this.gift.update(
        { user_id: userId, status: GiftStatusType.Accepted },
        {
          where: {
            id: giftId,
          },
        }
      );
      const updatedGift = await this.gift.findOne({
        where: { id: giftId },
      });
      return updatedGift;
    } catch (error) {
      this.logger.error('Error occurred in AuthenticateGiftUserUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { giftId } = this.request.params;
    const { headers } = this.request;
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    try {
      const gift = await this.findAndUpdateGiftUser(
        decodeHashIDToSequenceIDNumber(giftId),
        loggedInUser.sub
      );

      if (!gift) {
        return {
          data: {},
          msgCode: 'NO_DATA_AVAILABLE_WITH_PROVIDED_GIFT_ID',
        };
      }

      const emailTemplateInfo = {
        templateID: 'd-ad1635b1945f4d8fa1b01c6331881ef8',
        data: {
          book_title: gift.book_title,
          dedication: gift.dedication,
          unsubscribeURL: UNSUBSCRIBE_URL_GIFT_FLOW,
        },
      };
      // eslint-disable-next-line camelcase
      const recipientEmail = gift.recipient_email;
      await this.emailService.sendMailWithDynamicTemplate(
        '',
        recipientEmail,
        '', // template's subject line will be used.
        emailTemplateInfo
      );
      return {
        data: giftDataWithUser(gift),
        msgCode: 'User_Id_Added_Successfully',
      };
    } catch (error) {
      this.logger.error('Error occurred in AuthenticateGiftUserUseCase ::');
      this.logger.error(error.stack);
      throw new Error(`Error occcured in AuthenticateGiftUserUseCase`);
    }
  }

  static create(request, response) {
    const useCase = new AuthenticateGiftUserUseCase(
      request,
      response,
      Gift,
      new EmailService()
    );
    return useCase;
  }
};
