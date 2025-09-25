const axios = require('axios');
const contextLogger = require('./logger');

const {
  getDataServiceWrapper,
  isResponseErroneous,
} = require('../services/dataServiceWrapper');

const logger = contextLogger.getContext('', {
  file: 'serviceCallUtils.js',
});
const { envData } = require('../config/config');

const {
  USER_SERVICE_HOSTNAME,
  MEDIA_SERVICE_HOSTNAME,
  MEMORY_SERVICE_HOSTNAME,
  PROMPT_SERVICE_HOSTNAME,
  TYPESENSE_HOSTNAME,
  TYPESENSE_MASTER_KEY,
  NOTIFICATION_SERVICE_HOSTNAME,
} = envData;

const callUserService = async (requestData) => {
  const { endPoint, headers, methodName, requestBody } = requestData;
  try {
    const serviceResponse = await getDataServiceWrapper({
      urlEndPoint: `${USER_SERVICE_HOSTNAME}/api${endPoint}`,
      headers,
      methodName: methodName || 'GET',
      requestBody: requestBody || '{}',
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

const callMediaService = async (requestData) => {
  const { endPoint, headers, methodName, requestBody } = requestData;
  try {
    const serviceResponse = await getDataServiceWrapper({
      urlEndPoint: `${MEDIA_SERVICE_HOSTNAME}/api${endPoint}`,
      headers,
      methodName,
      requestBody,
    });
    if (isResponseErroneous(serviceResponse)) {
      logger.error(
        `Error occurred in executing media service call for callMediaService endpoint, '${serviceResponse.request.method}' on URL : ${serviceResponse.request.path}`
      );
      const error = new Error(`Circuit Breaker ${serviceResponse.message}`);
      error.code = serviceResponse.code;
      error.stack = serviceResponse.response;
      throw error;
    }
    return serviceResponse;
  } catch (error) {
    logger.error('Error occurred in callMediaService ::');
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
      methodName,
      requestBody,
    });
    if (isResponseErroneous(serviceResponse)) {
      logger.error(
        `Error occurred in executing user service call for callMemoryService endpoint, '${serviceResponse.request.method}' on URL : ${serviceResponse.request.path}`
      );
      const error = new Error(`Circuit Breaker ${serviceResponse.message}`);
      error.code = serviceResponse.code;
      error.stack = serviceResponse.response;
      throw error;
    }
    return serviceResponse;
  } catch (error) {
    logger.error('Error occurred in callMemoryService ::');
    logger.error(error.stack);
    throw error;
  }
};

const callPromptService = async (requestData) => {
  const { endPoint, headers, methodName, requestBody } = requestData;
  try {
    const serviceResponse = await getDataServiceWrapper({
      urlEndPoint: `${PROMPT_SERVICE_HOSTNAME}/api${endPoint}`,
      headers,
      methodName,
      requestBody,
    });
    if (isResponseErroneous(serviceResponse)) {
      logger.error(
        `Error occurred in executing prompt service call for callPromptService endpoint, '${serviceResponse.request.method}' on URL : ${serviceResponse.request.path}`
      );
      const error = new Error(`Circuit Breaker ${serviceResponse.message}`);
      error.code = serviceResponse.code;
      error.stack = serviceResponse.response;
      // Stopped throwing error when service returns failure response to not break memory service
      // throw error;
    }
    return serviceResponse;
  } catch (error) {
    logger.error('Error occurred in callPromptService ::');
    logger.error(error.stack);
    throw error;
  }
};

const callTypesenseExternalService = async (requestData) => {
  const { endPoint, methodName, requestBody } = requestData;
  try {
    const config = {
      method: methodName || 'GET',
      url: `${TYPESENSE_HOSTNAME}/${endPoint}`,
      headers: {
        'X-TYPESENSE-API-KEY': TYPESENSE_MASTER_KEY,
        'Content-Type': 'application/json',
      },
      data: requestBody || '{}',
    };
    const response = await axios(config);
    if (response && response.status == 200) {
      return response.data;
    }
    if (response && response.status == 404) {
      return response.statusText;
    }
  } catch (error) {
    logger.error('Error occurred in callTypesenseExternalService :: ');
    logger.error(error);
  }
};

const callNotificationService = async (requestData) => {
  const { endPoint, headers, methodName, requestBody } = requestData;
  try {
    const serviceResponse = await getDataServiceWrapper({
      urlEndPoint: `${NOTIFICATION_SERVICE_HOSTNAME}/api${endPoint}`,
      headers,
      methodName,
      requestBody,
    });
    if (isResponseErroneous(serviceResponse)) {
      logger.error(
        `Error occurred in executing notification service call for callNotificationService endpoint, '${serviceResponse.request.method}' on URL : ${serviceResponse.request.path}`
      );
      const error = new Error(`Circuit Breaker ${serviceResponse.message}`);
      error.code = serviceResponse.code;
      error.stack = serviceResponse.response;
      throw error;
    }
    return serviceResponse;
  } catch (error) {
    logger.error('Error occurred in callNotificationService ::');
    logger.error(error.stack);
    throw error;
  }
};

module.exports = {
  callUserService,
  callMediaService,
  callMemoryService,
  callPromptService,
  callTypesenseExternalService,
  callNotificationService,
};
