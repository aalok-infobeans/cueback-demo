/* eslint-disable no-console */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
/* eslint-disable guard-for-in */
/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCaseGift');

const { Gift, GiftLineItem } = require('../../../models');
const EmailService = require('../../../services/email/SendgridEmailByDynamicTemplate');

const { decodeHashIDToSequenceIDNumber } = require('../../../core/hashidUtils');
const { mapGiftResponse } = require('../../../core/giftUtils');

module.exports = class UpdateGiftUseCase extends BaseUseCase {
  constructor(request, response, gift, giftLineItem, emailService) {
    super(request, response);
    this.gift = gift;
    this.giftLineItem = giftLineItem;
    this.emailService = emailService;
    this.logger = this.logger.getContext('', {
      file: 'UpdateGiftUseCase.js',
    });
  }

  async findGift(gift_id) {
    try {
      const findDataResult = await this.gift.findOne({
        where: { id: gift_id },
      });
      return findDataResult;
    } catch (error) {
      this.logger.error('Error occurred in findGift ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { giftId } = this.request.params;
    const decodedGiftId = decodeHashIDToSequenceIDNumber(giftId);
    const { body } = this.request;
    try {
      const { book_title, dedication } = body;
      const giftData = await this.findGift(decodedGiftId);

      if (!giftData) {
        return {
          data: {},
          msgCode: 'NO_DATA_AVAILABLE_WITH_PROVIDED_GIFT_ID',
        };
      }
      const result = await giftData.update({ book_title, dedication });

      return {
        data: mapGiftResponse(result),
        msgCode: 'GIFT_UPDATE_REQUEST_ADDED',
      };
    } catch (error) {
      this.logger.error(
        'Error occurred in UpdateGiftCreationRequestUseCase ::'
      );
      this.logger.error(error.stack);
      throw new Error(`Error occcured in UpdateGiftUseCase`);
    }
  }

  static create(request, response) {
    return new UpdateGiftUseCase(
      request,
      response,
      Gift,
      GiftLineItem,
      new EmailService()
    );
  }
};
