const contextLogger = require('./logger');

const {
  getDataServiceWrapper,
  isResponseErroneous,
} = require('../services/dataServiceWrapper');

const logger = contextLogger.getContext('', {
  file: 'serviceCallUtils.js',
});
const { envData } = require('../config/config');

const { USER_SERVICE_HOSTNAME, MEMORY_SERVICE_HOSTNAME } = envData;

const callUserService = async (requestData) => {
  const { endPoint, headers, methodName, requestBody } = requestData;
  try {
    const serviceResponse = await getDataServiceWrapper({
      urlEndPoint: `${USER_SERVICE_HOSTNAME}/api${endPoint}`,
      headers,
      methodName: methodName || 'GET',
      requestBody: requestBody || '',
    });

    // the serviceResponse Object here can take up 3 forms.
    // 1. In case of successful response. This will be the DB data object.
    // 2. In case of HTTP Code < 500. This will be AxiosError Object.
    // 3. In case of HTTP Code > 500. This will be FallBack Object.
    // We are keeping the object structure same in 2nd and 3rd case. So that the below 'if' condition performs same in each case.
    if (isResponseErroneous(serviceResponse)) {
      logger.error(
        `Error occurred in executing user service call, '${serviceResponse.request.method}' on URL : ${serviceResponse.request.path}`
      );
      const error = new Error(
        `Call to UserService : ${serviceResponse.message}`
      );
      error.code = serviceResponse.code;
      throw error;
    }
    return serviceResponse;
  } catch (error) {
    logger.error('Error occurred in callUserService ::');
    logger.error(error.stack);
    throw error;
  }
};

const callMemoryService = async (requestData) => {
  const { endPoint, headers, methodName, requestBody } = requestData;
  try {
    const serviceResponse = await getDataServiceWrapper({
      urlEndPoint: `${MEMORY_SERVICE_HOSTNAME}/api${endPoint}`,
      headers,
      methodName: methodName || 'GET',
      requestBody: requestBody || '',
    });
    if (isResponseErroneous(serviceResponse)) {
      logger.error(
        `Error occurred in executing memory service call, '${serviceResponse.request.method}' on URL : ${serviceResponse.request.path}`
      );
      const error = new Error(
        `Call to MemoryService ${serviceResponse.message}`
      );
      error.code = serviceResponse.code;
      throw error;
    }
    return serviceResponse;
  } catch (error) {
    logger.error('Error occurred in callMemoryService ::');
    logger.error(error.stack);
    throw error;
  }
};

module.exports = {
  callUserService,
  callMemoryService,
};
