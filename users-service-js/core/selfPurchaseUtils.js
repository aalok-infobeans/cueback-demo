/* eslint-disable camelcase */
const { encodeSequenceIDToHashID } = require('./hashidUtils');

const mapSelfPurchase = (body) => {
  const { email, fullName, bookTitle, dedication } = body;

  const addSelfPurchase = {
    email,
    name: fullName,
    book_title: bookTitle,
    dedication,
  };
  return addSelfPurchase;
};

const mapselfPurchaseResponse = (response) => {
  return {
    id: encodeSequenceIDToHashID(response.dataValues.id),
    email: response.dataValues.email,
    name: response.dataValues.name,
    bookTitle: response.dataValues.book_title,
    dedication: response.dataValues.dedication,
    createdAt: response.dataValues.created_at,
    updatedAt: response.dataValues.updated_at,
  };
};

const mapSelfPurchaseLineItem = (body, id, amount) => {
  const { quantity, reference, tax_code, price } = body;

  const addSelfPurchaseLineItem = {
    amount,
    quantity,
    reference,
    tax_code,
    self_purchase_id: id,
    price_id: price,
  };
  return addSelfPurchaseLineItem;
};

module.exports = {
  mapSelfPurchase,
  mapselfPurchaseResponse,
  mapSelfPurchaseLineItem,
};
