require('dotenv').config();

const Opossum = require('opossum');
const PrometheusMetrics = require('opossum-prometheus');
const circuitOptions = require('../config/circuitBreakerConfig');
const contextLogger = require('../core/logger');

const externalService = require('./externalServiceGetClient');

const prometheusMetrics = new PrometheusMetrics();
const logger = contextLogger.getContext('', {
  file: 'dataServiceWrapper.js',
});
const circuit = new Opossum(externalService, circuitOptions);
// The fallback function accepts the same parameter as the 'fire' method of the circuit
// We will use this reqObject to create the errorObject similar to AxiosError.
// The AxiosError bubbles up in case of HTTP 300 and 400 error code.
// This will keep error object same in all HTTP error cases.
// But only 500 will be treated as failure.
circuit.fallback((reqObject) => ({
  code: 'FALLBACK_TRIGGERED',
  message: 'Fallback triggered, Service temporarily unavailable',
  request: {
    method: reqObject.methodName,
    path: reqObject.urlEndPoint,
    body: reqObject.requestBody,
  },
}));

const getDataServiceWrapper = async (reqObject) => {
  try {
    prometheusMetrics.add(circuit);
    const data = await circuit.fire(reqObject);
    // logger.info(prometheusMetrics.metrics);
    return data.body || data;
  } catch (error) {
    logger.error(error);
  }
  return null;
};

const isResponseErroneous = (responseObject) => {
  // this if condition is executed in case of service down.
  if (!responseObject) {
    return true;
  }
  const response = responseObject.response || responseObject;

  // this if condition had to be written separately.
  // this returns false in case of successful service response
  if (response.code && response.code == 200) return false;

  // all other cases should return true.
  if (
    response.code !== 200 ||
    response.status !== 200 ||
    response.statusCode !== 200 ||
    response.status_code !== 200 ||
    response.responseCode !== 200
  ) {
    return true;
  }

  // return false in the end.
  return false;
};

module.exports = { getDataServiceWrapper, isResponseErroneous };
