const serviceCallResponse = undefined;
const serviceCallResponseObject = { code: 200 };
const serviceCallResponseObject2 = { code: 200 };
const serviceCallResponseObject3 = { status_code: 200 };
const serviceCallResponseObject4 = { responseCode: 200 };
const serviceCallResponseObject5 = { status: 200 };
const serviceCallResponseObject6 = { statusCode: 401 };
const serviceCallResponseObject7 = {
  code: 'ERR_BAD_REQUEST',
  response: { status: 401, statusText: 'Unauthorized' },
};
const serviceCallResponseObject8 = {
  code: 'ERR_BAD_REQUEST',
  response: { status: 500, statusText: 'ServiceDown' },
};
const serviceCallResponseObject9 = { responseCode: 500 };
const serviceCallResponseObject10 = { status: 401 };

module.exports = {
  serviceCallResponse,
  serviceCallResponseObject,
  serviceCallResponseObject2,
  serviceCallResponseObject3,
  serviceCallResponseObject4,
  serviceCallResponseObject5,
  serviceCallResponseObject6,
  serviceCallResponseObject7,
  serviceCallResponseObject8,
  serviceCallResponseObject9,
  serviceCallResponseObject10,
};
