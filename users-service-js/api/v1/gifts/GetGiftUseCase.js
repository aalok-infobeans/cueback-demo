const BaseUseCase = require('../../BaseUseCaseGift');
const { Gift, GiftLineItem, User } = require('../../../models');

const { getGiftData } = require('../../../core/giftUtils');
const { decodeHashIDToSequenceIDNumber } = require('../../../core/hashidUtils');

module.exports = class GetGiftUseCase extends BaseUseCase {
  constructor(request, response, gift, giftLineItem) {
    super(request, response);
    this.gift = gift;
    this.giftLineItem = giftLineItem;
    this.logger = this.logger.getContext('', {
      file: 'GetGiftUseCase.js',
    });
  }

  async findGiftByID(giftId) {
    try {
      const gift = await this.gift.findOne({
        where: {
          id: giftId,
        },
        include: [
          { model: GiftLineItem, required: false },
          { model: User, required: false },
        ],
      });
      return gift;
    } catch (error) {
      this.logger.error('Error occurred in findGiftByID ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { giftId } = this.request.params;
    try {
      const gift = await this.findGiftByID(
        decodeHashIDToSequenceIDNumber(giftId)
      );
      if (!gift) {
        return {
          data: {},
          msgCode: 'NO_DATA_AVAILABLE_WITH_PROVIDED_GIFT_ID',
        };
      }

      return { data: getGiftData(gift), msgCode: 'GIFT_DATA_FETCHED' };
    } catch (error) {
      this.logger.error('Error occurred in GetGiftUseCase ::');
      this.logger.error(error.stack);
      throw new Error(`Error occcured in GetGiftUseCase`);
    }
  }

  static create(request, response) {
    const useCase = new GetGiftUseCase(request, response, Gift, GiftLineItem);
    return useCase;
  }
};
