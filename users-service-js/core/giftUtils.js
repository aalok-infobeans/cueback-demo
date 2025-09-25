/* eslint-disable camelcase */
const { encodeSequenceIDToHashID } = require('./hashidUtils');
const { envData } = require('../config/config');

const { USER_SERVICE_API_HOSTNAME } = envData;

const mapGift = (body, code = null) => {
  const {
    recipientEmail,
    recipientName,
    recipientPhone,
    giftMessage,
    email,
    fullName,
    bookTitle,
    dedication,
    dateToSendGift,
    timeZoneToSendGift,
  } = body;

  const addGift = {
    recipient_email: recipientEmail,
    recipient_name: recipientName,
    recipient_phone: recipientPhone,
    message: giftMessage,
    sender_email: email,
    sender_name: fullName,
    code,
    book_title: bookTitle,
    dedication,
    scheduled_send_at: dateToSendGift,
    timezone: timeZoneToSendGift,
  };
  return addGift;
};

const mapGiftResponse = (response) => {
  return {
    id: encodeSequenceIDToHashID(response.dataValues.id),
    recipientEmail: response.dataValues.recipient_email,
    recipientPhone: response.dataValues.recipient_phone,
    recipientName: response.dataValues.recipient_name,
    message: response.dataValues.message,
    senderEmail: response.dataValues.sender_email,
    senderName: response.dataValues.sender_name,
    code: response.dataValues.code,
    bookTitle: response.dataValues.book_title,
    dedication: response.dataValues.dedication,
    createdAt: response.dataValues.created_at,
    updatedAt: response.dataValues.updated_at,
  };
};

const mapGiftLineItem = (body, id, amount) => {
  const { quantity, reference, tax_code, price } = body;

  const addGiftLineItem = {
    amount,
    quantity,
    reference,
    tax_code,
    gift_id: id,
    price_id: price,
  };
  return addGiftLineItem;
};

const getGiftData = (response) => {
  return {
    id: encodeSequenceIDToHashID(response.dataValues.id),
    recipientEmail: response.dataValues.recipient_email,
    recipientPhone: response.dataValues.recipient_phone,
    message: response.dataValues.message,
    recipientName: response.dataValues.recipient_name,
    senderEmail: response.dataValues.sender_email,
    senderName: response.dataValues.sender_name,
    code: response.dataValues.code,
    bookTitle: response.dataValues.book_title,
    dedication: response.dataValues.dedication,
    createdAt: response.dataValues.created_at,
    updatedAt: response.dataValues.updated_at,
    user: {
      name: {
        first:
          (response.dataValues.User && response.dataValues.User.first_name) ||
          '',
        last:
          (response.dataValues.User && response.dataValues.User.last_name) ||
          '',
      },
      userID:
        (response.dataValues.User && response.dataValues.User.cognito_uid) ||
        null,
      roleID:
        (response.dataValues.User && response.dataValues.User.role_id) || null,
      status:
        (response.dataValues.User && response.dataValues.User.status) || null,
      email:
        (response.dataValues.User && response.dataValues.User.primary_email) ||
        '',
      bio: (response.dataValues.User && response.dataValues.User.bio) || '',
      profilePicture:
        response.dataValues.User &&
        response.dataValues.User.profile_picture &&
        response.dataValues.User.profile_picture.upload
          ? `${USER_SERVICE_API_HOSTNAME}/api/v1/users/profilepicture/${response.dataValues.User.cognito_uid}`
          : '',
      createdAt:
        (response.dataValues.User && response.dataValues.User.created_at) ||
        null,
      updatedAt:
        (response.dataValues.User && response.dataValues.User.updated_at) ||
        null,
      lastLogin:
        (response.dataValues.User && response.dataValues.User.last_login_at) ||
        null,
      verifiedAt:
        (response.dataValues.User && response.dataValues.User.verified_at) ||
        null,
      config:
        response.dataValues.User && response.dataValues.User.config
          ? { ...response.dataValues.User.config }
          : {},
      referralCode:
        (response.dataValues.User && response.dataValues.User.referral_code) ||
        '',
      referredBy:
        (response.dataValues.User && response.dataValues.User.referred_by) ||
        '',
      address: {
        line1:
          (response.dataValues.User && response.dataValues.User.address1) || '',
        line2:
          (response.dataValues.User && response.dataValues.User.address2) || '',
        city: (response.dataValues.User && response.dataValues.User.city) || '',
        state:
          (response.dataValues.User && response.dataValues.User.state_id) || '',
        country:
          (response.dataValues.User && response.dataValues.User.country_id) ||
          '',
        zip:
          (response.dataValues.User && response.dataValues.User.zip_code) || '',
        coordinates: {
          x:
            (response.dataValues.User && response.dataValues.User.latitude) ||
            0,
          y:
            (response.dataValues.User && response.dataValues.User.longitude) ||
            0,
        },
      },
      birthYear:
        (response.dataValues.User && response.dataValues.User.birth_year) ||
        null,
      lastActiveTime:
        (response.dataValues.User &&
          response.dataValues.User.last_active_time) ||
        null,
      loginCount:
        (response.dataValues.User && response.dataValues.User.login_count) || 0,
      providerName:
        (response.dataValues.User && response.dataValues.User.provider_name) ||
        '',
      changePasswordForcefully: !!(
        response.dataValues.User &&
        response.dataValues.User.is_password_changed_forcefully
      ),
      isCollectionShared: !!(
        response.dataValues.User &&
        response.dataValues.User.is_collection_shared
      ),
      changeEmailRequest: {
        status: !!(
          response.dataValues.User &&
          response.dataValues.User.change_email_request
        ),
        newEmail:
          (response.dataValues.User && response.dataValues.User.new_email) ||
          '',
      },
      isMsmUser: !!(
        response.dataValues.User && response.dataValues.User.is_msm_user
      ),
    },
    giftLineItems: response.dataValues.GiftLineItems.map((item) => ({
      id: encodeSequenceIDToHashID(item.id),
      amount: item.amount,
      quantity: item.quantity,
      reference: item.reference,
      taxCode: item.tax_code,
      giftId: encodeSequenceIDToHashID(item.gift_id),
      priceId: item.price_id,
      createdAt: item.created_at,
      updatedAt: item.updated_at,
    })),
  };
};

const giftDataWithUser = (response) => {
  return {
    id: encodeSequenceIDToHashID(response.dataValues.id),
    recipientEmail: response.dataValues.recipient_email,
    recipientPhone: response.dataValues.recipient_phone,
    message: response.dataValues.message,
    recipientName: response.dataValues.recipient_name,
    senderEmail: response.dataValues.sender_email,
    senderName: response.dataValues.sender_name,
    code: response.dataValues.code,
    bookTitle: response.dataValues.book_title,
    dedication: response.dataValues.dedication,
    createdAt: response.dataValues.created_at,
    updatedAt: response.dataValues.updated_at,
    user_id: response.dataValues.user_id,
  };
};

module.exports = {
  mapGift,
  mapGiftLineItem,
  mapGiftResponse,
  getGiftData,
  giftDataWithUser,
};
