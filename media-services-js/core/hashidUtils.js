const Hashids = require('hashids/cjs');
const { envData } = require('../config/config');

const { HASH_CODE_LENGTH, HASH_CUSTOM_ALLOWED_CODE } = envData;
const hashids = new Hashids('', +HASH_CODE_LENGTH, HASH_CUSTOM_ALLOWED_CODE);

const encodeSequenceIDToHashID = (id) => {
  return hashids.encode(id);
};
const decodeHashIDToSequenceID = (id) => {
  return hashids.decode(id);
};

const decodeHashIDToSequenceIDNumber = (id) => {
  const idArray = hashids.decode(id);
  return idArray[0];
};
module.exports = {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceID,
  decodeHashIDToSequenceIDNumber,
};
