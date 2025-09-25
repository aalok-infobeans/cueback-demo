/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { Sequelize } = require('sequelize');
const { User, Gift, SelfPurchase } = require('../../models');
const db = require('../../models');

const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdateWritingReminderForBookUserService.js',
});

module.exports = class UpdateWritingReminderForBookUserService {
  constructor(user, gift, selfPurchase) {
    this.user = user;
    this.gift = gift;
    this.selfPurchase = selfPurchase;
  }

  async getGiftEmails(t) {
    try {
      const mapGift = await this.gift.findAll({
        where: { is_wr_updated: false },
        attributes: ['recipient_email'],
        raw: true,
        transaction: t,
      });
      return mapGift;
    } catch (error) {
      this.logger.error('Error occurred in getGiftEmails ::');
      this.logger.error(error.stack, error);
      throw error;
    }
  }

  async getSelfPurchaseEmails(t) {
    try {
      const mapSelfPurchase = await this.selfPurchase.findAll({
        where: { is_wr_updated: false },
        attributes: ['email'],
        raw: true,
        transaction: t,
      });
      return mapSelfPurchase;
    } catch (error) {
      this.logger.error('Error occurred in getSelfPurchaseEmails ::');
      this.logger.error(error.stack, error);
      throw error;
    }
  }

  async updateUserData(emails, t) {
    try {
      // Get matching users that should be updated
      const usersToUpdate = await this.user.findAll({
        where: {
          primary_email: emails,
        },
        attributes: ['primary_email'],
        transaction: t,
      });

      const matchedEmails = usersToUpdate.map((user) => user.primary_email);

      if (matchedEmails.length === 0) return [];

      // Step 2: Perform the update
      await this.user.update(
        {
          config: Sequelize.literal(
            `JSON_SET(config, '$.emailPreferences.writingReminders.frequency', 1)`
          ),
        },
        {
          where: {
            primary_email: matchedEmails,
          },
          transaction: t,
        }
      );

      // Step 3: Return only the matched/updated emails

      return matchedEmails;
    } catch (error) {
      this.logger.error('Error occurred in updateUserData ::');
      this.logger.error(error.stack, error);
      throw error;
    }
  }

  async updateGiftData(emails, t) {
    try {
      const updatedGift = await this.gift.update(
        {
          is_wr_updated: true,
        },
        {
          where: {
            recipient_email: emails,
          },
          transaction: t,
        }
      );

      return updatedGift;
    } catch (error) {
      this.logger.error('Error occurred in updateGiftData ::');
      this.logger.error(error.stack, error);
      throw error;
    }
  }

  async updateSelfPurchaseData(email, t) {
    try {
      const updatedSelfPurchase = await this.selfPurchase.update(
        {
          is_wr_updated: true,
        },
        {
          where: {
            email,
          },
          transaction: t,
        }
      );

      return updatedSelfPurchase;
    } catch (error) {
      this.logger.error('Error occurred in updateSelfPurchaseData ::');
      this.logger.error(error.stack, error);
      throw error;
    }
  }

  async execute() {
    try {
      await db.sequelize.transaction(async (t) => {
        logger.info('Starting sequelize transaction ::');
        logger.info('Getting email from gift and self purchase table ::');
        const giftBookEmails = await this.getGiftEmails(t);
        const selfBookEmails = await this.getSelfPurchaseEmails(t);

        const emails = [
          ...giftBookEmails.map((g) => g.recipient_email),
          ...selfBookEmails.map((s) => s.email),
        ];

        const uniqueEmails = [...new Set(emails)];
        const updatedUserData = await this.updateUserData(uniqueEmails, t);
        logger.info(`User data update completed for ::${updatedUserData}`);

        const updatedGiftData = await this.updateGiftData(updatedUserData, t);
        logger.info(`Gift data update completed for :: ${updatedGiftData}`);
        const updatedSelfPurchaseData = await this.updateSelfPurchaseData(
          uniqueEmails,
          t
        );
        logger.info(
          `Self purchase data update completed for :: ${updatedSelfPurchaseData}`
        );
      });
    } catch (error) {
      logger.error(
        ' Error occurred in the VerificationEmailReminderService ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new UpdateWritingReminderForBookUserService(
      User,
      Gift,
      SelfPurchase
    );
    return service;
  }
};
