const { Op } = require('sequelize');
const moment = require('moment');

const { Gift, GiftLineItem } = require('../../models');
const contextLogger = require('../../core/logger');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const GiftStatusType = require('../../common/enumerations/GiftStatusType');

const {
  generateUnsubscribeTokenGiftFlow,
} = require('../../core/jwtUtilsGiftFlow');
const { encodeSequenceIDToHashID } = require('../../core/hashidUtils');
const { envData } = require('../../config/config');

const { GIFT_FLOW_EMAIL_BASE_URL, UNSUBSCRIBE_URL_GIFT_FLOW } = envData;
const logger = contextLogger.getContext('', {
  file: 'SendEmailToGiftRecipientService.js',
});

module.exports = class SendEmailToGiftRecipientService {
  constructor(gift, giftLineItem, emailService) {
    this.gift = gift;
    this.giftLineItem = giftLineItem;
    this.emailService = emailService;
  }

  static create() {
    return new SendEmailToGiftRecipientService(
      Gift,
      GiftLineItem,
      new EmailService()
    );
  }

  async execute() {
    logger.info('Starting gift email cron job');

    try {
      const nowUtc = moment.utc().toDate();

      const scheduledGifts = await this.gift.findAll({
        where: {
          status: GiftStatusType.Scheduled,
          scheduled_send_at: {
            [Op.lte]: nowUtc,
          },
          timezone: {
            [Op.ne]: null,
          },
        },
      });

      logger.info(`Found ${scheduledGifts.length} gift(s) scheduled for email`);

      for (let i = 0; i < scheduledGifts.length; i += 1) {
        const gift = scheduledGifts[i];
        const giftId = gift.id;

        try {
          if (!gift.recipient_email) {
            logger.warn(`Gift ID ${giftId} has no recipient email. Skipping.`);
            // eslint-disable-next-line no-continue
            continue;
          }

          logger.info(`Sending email for gift ID ${giftId}`);

          const token = generateUnsubscribeTokenGiftFlow(
            encodeSequenceIDToHashID(giftId)
          );
          const url = `${GIFT_FLOW_EMAIL_BASE_URL}/redeem-gift/${token}`;
          const emailTemplateInfo = {
            templateID: 'd-67de32083c864f4ab4868ff425ee134e',
            data: {
              activationLink: url,
              first_name_gifter: gift.sender_name,
              first_name_recipient: gift.recipient_name,
              message: gift.message,
              subject: gift.sender_name,
              unsubscribeURL: UNSUBSCRIBE_URL_GIFT_FLOW,
              gifter_email: gift.sender_email,
            },
          };

          // eslint-disable-next-line no-await-in-loop
          await this.emailService.sendMailWithDynamicTemplate(
            gift.recipient_name,
            gift.recipient_email,
            '',
            emailTemplateInfo
          );

          gift.status = GiftStatusType.EmailSent;
          gift.email_sent_at = new Date();

          // eslint-disable-next-line no-await-in-loop
          await gift.save();

          logger.info(`Email sent and status updated for gift ID ${giftId}`);
        } catch (emailErr) {
          logger.error('Error occurred in SendEmailToGiftRecipientService ::');
          logger.error(emailErr.stack);

          gift.status = GiftStatusType.EmailFailed;
          // eslint-disable-next-line no-await-in-loop
          await gift.save();

          logger.warn(`Marked gift ID ${giftId} as EmailFailed`);
        }
      }

      logger.info('Gift email cron job completed');
    } catch (err) {
      logger.error(`Unexpected error in cron job: ${err.message}`, {
        error: err,
      });
    }
  }
};
