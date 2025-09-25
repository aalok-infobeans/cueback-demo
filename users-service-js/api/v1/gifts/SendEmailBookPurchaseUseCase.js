/* eslint-disable no-console */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
/* eslint-disable guard-for-in */
/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCaseGift');
const { envData } = require('../../../config/config');
const Role = require('../../../common/enumerations/Role');

const { Gift } = require('../../../models');

const { GIFT_FLOW_EMAIL_BASE_URL, UNSUBSCRIBE_URL_GIFT_FLOW } = envData;
const {
  generateUnsubscribeTokenGiftFlow,
} = require('../../../core/jwtUtilsGiftFlow');
const EmailService = require('../../../services/email/SendgridEmailByDynamicTemplate');

const { decodeHashIDToSequenceIDNumber } = require('../../../core/hashidUtils');

module.exports = class SendEmailBookPurchaseUseCase extends BaseUseCase {
  constructor(request, response, gift, emailService) {
    super(request, response);
    this.gift = gift;
    this.emailService = emailService;
    this.logger = this.logger.getContext('', {
      file: 'AddGiftUseCase.js',
    });
  }

  async getGift(gift_id) {
    try {
      const giftDataResult = await this.gift.findByPk(gift_id);
      return giftDataResult;
    } catch (error) {
      this.logger.error('Error occurred in getGift ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { giftId } = this.request.params;
    const { headers } = this.request;
    const decodedGiftId = decodeHashIDToSequenceIDNumber(giftId);
    const loggedInUser = this.request.user;
    const userDetails = await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    if (userDetails.dataValues.role_id !== 2) {
      throw new Error(`USER_NOT_A_ADMIN`);
    }

    try {
      const giftData = await this.getGift(decodedGiftId);
      if (giftData) {
        const token = generateUnsubscribeTokenGiftFlow(giftId);
        // Sending 1st email
        const url = `${GIFT_FLOW_EMAIL_BASE_URL}/redeem-gift/${token}`;
        const emailTemplateInfo = {
          templateID: 'd-67de32083c864f4ab4868ff425ee134e',
          data: {
            activationLink: url,
            first_name_gifter: giftData.sender_name,
            first_name_recipient: giftData.recipient_name,
            message: giftData.message,
            subject: giftData.sender_name,
            unsubscribeURL: UNSUBSCRIBE_URL_GIFT_FLOW,
          },
        };

        const firstName = giftData.recipient_name;
        const email = giftData.recipient_email;

        await this.emailService.sendMailWithDynamicTemplate(
          firstName,
          email,
          '',
          emailTemplateInfo
        );
        await giftData.update({ email_sent_at: new Date() });
        return {
          data: {},
          msgCode: `GIFT_EMAIL_HAS_BEEN_SENT_To-'${email}'`,
        };
      }
      return { data: {}, msgCode: 'NOT A GIFT' };
    } catch (error) {
      this.logger.error('Error occurred in SendEmailBookPurchaseUseCase ::');
      this.logger.error(error.stack);
      throw new Error(`Error occcured in SendEmailBookPurchaseUseCase`);
    }
  }

  static create(request, response) {
    return new SendEmailBookPurchaseUseCase(
      request,
      response,
      Gift,
      new EmailService()
    );
  }
};
