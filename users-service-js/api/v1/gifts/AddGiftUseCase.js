/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
/* eslint-disable guard-for-in */
/* eslint-disable camelcase */
const Stripe = require('stripe');
const BaseUseCase = require('../../BaseUseCaseGift');
const { envData } = require('../../../config/config');

const {
  Gift,
  GiftLineItem,
  ExpiredCheckoutSession,
  SelfPurchase,
  SelfPurchaseLineItem,
} = require('../../../models');

const {
  LAMBDA_USER_NAME,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
  LAMBDA_PASSWORD,
  STRIPE_SECRET,
} = envData;

const stripe = new Stripe(STRIPE_SECRET);
const db = require('../../../models');
const {
  mapGift,
  mapGiftLineItem,
  mapGiftResponse,
} = require('../../../core/giftUtils');
const {
  mapSelfPurchase,
  mapSelfPurchaseLineItem,
  mapselfPurchaseResponse,
} = require('../../../core/selfPurchaseUtils');
const EmailService = require('../../../services/email/SendgridEmailByDynamicTemplate');
const PriceType = require('../../../common/enumerations/PriceTypeForGiftFlow');
const PriceTypeSelfPurchase = require('../../../common/enumerations/PriceTypeForSelfPurchase');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const { callLinearService } = require('../../../core/serviceCallUtils');

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
module.exports = class AddGiftUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    gift,
    giftLineItem,
    emailService,
    expiredCheckoutSession,
    selfPurchase,
    selfPurchaseLineItem
  ) {
    super(request, response);
    this.gift = gift;
    this.giftLineItem = giftLineItem;
    this.emailService = emailService;
    this.expiredCheckoutSession = expiredCheckoutSession;
    this.selfPurchase = selfPurchase;
    this.selfPurchaseLineItem = selfPurchaseLineItem;
    this.logger = this.logger.getContext('', {
      file: 'AddGiftUseCase.js',
    });
  }

  async createGift(giftData, t) {
    try {
      const mapDataResult = await this.gift.create(giftData, {
        transaction: t,
      });
      return mapDataResult;
    } catch (error) {
      this.logger.error('Error occurred in createGift ::');
      this.logger.error(error.stack, error);
      throw error;
    }
  }

  async createGiftLineItem(giftLineItemData, t) {
    try {
      await this.giftLineItem.bulkCreate(giftLineItemData, {
        transaction: t,
      });
    } catch (error) {
      this.logger.error('Error occurred in add giftLineItem ::');
      this.logger.error(error.stack, error);
      throw error;
    }
  }

  async createSelfPurchase(selfData, t) {
    try {
      const mapDataResult = await this.selfPurchase.create(selfData, {
        transaction: t,
      });
      return mapDataResult;
    } catch (error) {
      this.logger.error('Error occurred in createSelfPurchase ::');
      this.logger.error(error.stack, error);
      throw error;
    }
  }

  async createSelfPurchaseLineItem(selfLineItemData, t) {
    try {
      await this.selfPurchaseLineItem.bulkCreate(selfLineItemData, {
        transaction: t,
      });
    } catch (error) {
      this.logger.error('Error occurred in add createSelfPurchaseLineItem ::');
      this.logger.error(error.stack, error);
      throw error;
    }
  }

  async findExpiredChekoutSessionDataByEmail(email) {
    try {
      const emailSentData = await this.expiredCheckoutSession.findOne({
        where: {
          email,
        },
      });
      return !!emailSentData;
    } catch (error) {
      this.logger.error(
        'Error occurred in findExpiredChekoutSessionDataByEmail ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async createExpiredCheckoutSessionData(customer_id, email) {
    try {
      await this.expiredCheckoutSession.create({
        customer_id,
        email,
      });
      return true;
    } catch (error) {
      this.logger.error(
        'Error occurred in add createExpiredCheckoutSessionData ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  /**
   * @param {Stripe.Stripe.Event} body
   */
  async createLinearIssue(body) {
    try {
      if (body.type !== 'payment_intent.succeeded') {
        return;
      }

      /** @type {import('../linear/joiSchema').GiftOrderDetails} */
      // eslint-disable-next-line prefer-destructuring
      const metadata = body.data.object.metadata;
      if (JSON.stringify(metadata) === JSON.stringify({})) {
        return;
      }

      try {
        metadata.lineItems = JSON.parse(metadata.lineItems);
      } catch (error) {
        metadata.lineItems = JSON.parse(JSON.stringify([]));
      }

      // uncomment this after testing before merging

      // if (
      //   !metadata.lineItems.every((ele) =>
      //     PriceType.getProductionPriceItems().includes(ele.price)
      //   )
      // ) {
      //   this.logger.info(
      //     'Not creating linear issue since its not an order from prod environment'
      //   );
      //   return;
      // }

      /** @type {import('../linear/joiSchema').BookOrderFeedback} */
      const linearRequest = {
        team: 'CRM-book-purchase',

        copies: {
          color: metadata.lineItems
            .find(
              (ele) =>
                ele.price === PriceType.ColorBooksProd ||
                ele.price === PriceType.ColorBooks
            )
            ?.quantity?.toString(),
          bw: metadata.lineItems
            .find(
              (ele) =>
                ele.price === PriceType.BlackAndWhiteBooksProd ||
                ele.price === PriceType.BlackAndWhiteBooks
            )
            ?.quantity?.toString(),
        },
        orderTotal: `${Math.floor(
          body.data.object.amount / 100
        )} ${body.data.object.currency.toUpperCase()}`,

        sender: {
          email: metadata.email,
          memoriesAvailability: metadata.memoriesAvailability,
          name: metadata.fullName,
          phone: metadata.phone,
          whoseStories: metadata.whoseStories,
        },
      };

      if (metadata.recipientEmail !== '') {
        linearRequest.recipient = {
          dateToSendGift: metadata.dateToSendGift,
          email: metadata.recipientEmail,
          name: metadata.recipientName,
          phone: metadata.recipientPhone,
          giftMessage: metadata.giftMessage,
          timeZoneToSendGift: metadata.timeZoneToSendGift,
        };
      }

      const endPoint = '/v1/linear';
      await callLinearService({
        endPoint,
        headers: headersObj,
        methodName: 'POST',
        requestBody: linearRequest,
      });
    } catch (error) {
      this.logger.error('Error creating linear issue :: ');
      this.logger.error(error.stack);
    }
  }

  async execute() {
    const { body } = this.request;
    await this.authorizeLambda(
      this.request.headers,
      LAMBDA_USER_NAME,
      LAMBDA_PASSWORD
    );
    try {
      await this.createLinearIssue(JSON.parse(JSON.stringify(body)));
      if (body.type === 'checkout.session.expired') {
        const { email } = body.data.object.metadata;
        const resData = await this.findExpiredChekoutSessionDataByEmail(email);
        if (resData === true) {
          return {
            msgCode: 'EXPIRED_SESSION_EMAIL_ALREADY_SENT',
            message: 'Expired checkout session email has already been sent',
          };
        }
        const originalSession = body.data.object;
        const lineItems = JSON.parse(originalSession.metadata.lineItems);
        const formattedLineItems = lineItems
          .filter((item) => item.quantity > 0)
          .map((item) => ({
            price: item.price,
            quantity: item.quantity,
          }));
        const newCheckoutSession = await stripe.checkout.sessions.create({
          customer: originalSession.customer,
          payment_method_types: originalSession.payment_method_types,
          mode: originalSession.mode,
          line_items: formattedLineItems,
          success_url: originalSession.success_url,
          cancel_url: originalSession.cancel_url,
          billing_address_collection:
            originalSession.billing_address_collection,
          phone_number_collection: {
            enabled: originalSession.phone_number_collection.enabled,
          },
          currency: originalSession.currency,
          payment_intent_data: {
            metadata: {
              ...originalSession.metadata,
            },
          },
          custom_text: {
            after_submit: {
              message: originalSession.custom_text.after_submit.message,
            },
          },
        });

        const savedEmailData = await this.createExpiredCheckoutSessionData(
          originalSession.customer,
          email
        );
        // Sends a payment link via email
        const emailTemplateInfo = {
          templateID: 'd-e8407bef2efb4e06a2d7996cb8a99926',
          data: {
            payment_link: newCheckoutSession.url,
          },
        };

        const firstName = body.data.object.metadata.fullName;
        if (savedEmailData === true) {
          await this.emailService.sendMailWithDynamicTemplate(
            firstName,
            email,
            '',
            emailTemplateInfo
          );
        }

        return {
          data: { newCheckoutSessionUrl: newCheckoutSession.url },
          msgCode: 'NEW_PAYMENT_SESSION_HAS_BEEN_SENT',
        };
      }
      if (body.type === 'payment_intent.succeeded') {
        const giftDataBody = mapGift(body.data.object.metadata);
        const selfPurchaseDataBody = mapSelfPurchase(body.data.object.metadata);
        const { lineItems } = body.data.object.metadata;
        const parsedLineItems = JSON.parse(lineItems);
        const priceIdsToCheck = PriceType.getList();
        const selfPurchasePriceIds = PriceTypeSelfPurchase.getList();
        const giftLineItems = parsedLineItems.filter((item) =>
          priceIdsToCheck.includes(item.price)
        );
        const selfPurchaseLineItem = parsedLineItems.filter((item) =>
          selfPurchasePriceIds.includes(item.price)
        );
        if (giftLineItems.length > 0 || selfPurchaseLineItem.length > 0) {
          return await db.sequelize.transaction(async (t) => {
            const { amount } = body.data.object;
            let responseData = {};
            let msgCode = '';
            if (giftLineItems.length > 0) {
              const giftData = await this.createGift(giftDataBody, t);
              const gift_id = giftData.dataValues.id;
              const updatedGiftData = mapGift(giftDataBody, gift_id);
              await giftData.update(
                { code: updatedGiftData.code },
                { transaction: t }
              );
              const giftLineItemBody = parsedLineItems.map((item) =>
                mapGiftLineItem(item, gift_id, amount)
              );

              await this.createGiftLineItem(giftLineItemBody, t);

              /**
               *  Un comment below after we have an API to send emails manually based on gift id
               * */

              // const token = generateUnsubscribeTokenGiftFlow(
              //   encodeSequenceIDToHashID(gift_id)
              // );

              // Sending 1st email
              // const url = `${GIFT_FLOW_EMAIL_BASE_URL}/redeem-gift/${token}`;
              // const emailTemplateInfo = {
              //   templateID: 'd-67de32083c864f4ab4868ff425ee134e',
              //   data: {
              //     activationLink: url,
              //     first_name_gifter: body.data.object.metadata.fullName, // Ensure correct field names
              //     first_name_recipient: body.data.object.metadata.recipientName,
              //     message: body.data.object.metadata.giftMessage,
              //     subject: body.data.object.metadata.fullName,
              //     unsubscribeURL: UNSUBSCRIBE_URL_GIFT_FLOW,
              //     gifter_email: body.data.object.metadata.email,
              //     gifter_phone:
              //       body.data.object.metadata.phone !== ''
              //         ? body.data.object.metadata.phone
              //         : undefined,
              //   },
              // };

              // const firstName = body.data.object.metadata.recipientName;
              // const email = body.data.object.metadata.recipientEmail;

              // if (body.data.object.receipt_email) {
              //   await this.emailService.sendMailWithDynamicTemplate(
              //     firstName,
              //     email,
              //     '',
              //     emailTemplateInfo
              //   );
              // }
              responseData = mapGiftResponse(giftData);
              msgCode = 'GIFT_CREATION_REQUEST_ADDED';
            }
            if (selfPurchaseLineItem.length > 0) {
              const selfData = await this.createSelfPurchase(
                selfPurchaseDataBody,
                t
              );

              const self_purchase_id = selfData.dataValues.id;

              const selfLineItemBody = parsedLineItems.map((item) =>
                mapSelfPurchaseLineItem(item, self_purchase_id, amount)
              );

              await this.createSelfPurchaseLineItem(selfLineItemBody, t);
              responseData = mapselfPurchaseResponse(selfData);
              msgCode = 'SELF_PURCHASE_CREATION_REQUEST_ADDED';
            }

            return {
              data: responseData,
              msgCode,
            };
          });
        }
      }
      return { data: {}, msgCode: 'EVENT_TYPE_NOT_IMPLEMENTED' };
    } catch (error) {
      this.logger.error('Error occurred in AddGiftCreationRequestUseCase ::');
      this.logger.error(error.stack);
      throw new Error(`Error occcured in AddGiftUseCase`);
    }
  }

  static create(request, response) {
    return new AddGiftUseCase(
      request,
      response,
      Gift,
      GiftLineItem,
      new EmailService(),
      ExpiredCheckoutSession,
      SelfPurchase,
      SelfPurchaseLineItem
    );
  }
};
