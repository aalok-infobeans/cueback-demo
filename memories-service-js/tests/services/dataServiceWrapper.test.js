const { isResponseErroneous } = require('../../services/dataServiceWrapper');

const {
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
} = require('../_TestMocks_/circuitBreakerConstants');

describe('isResponseErroneous functions', () => {
  test('isResponseErroneous() should return true if the service api call response is undefined', () => {
    expect(isResponseErroneous(serviceCallResponse)).toBeTruthy();
  });
  test('isResponseErroneous() should return false if the service api call response code is 200', () => {
    expect(isResponseErroneous(serviceCallResponseObject2)).toBeFalsy();
  });
  test('isResponseErroneous() should return false if the service api call response is 401', () => {
    expect(isResponseErroneous(serviceCallResponseObject7)).toBeTruthy();
  });
  test('isResponseErroneous() should return false if the service api call response is 500', () => {
    expect(isResponseErroneous(serviceCallResponseObject8)).toBeTruthy();
  });
});
