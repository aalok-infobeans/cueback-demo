const base64 = require('base-64');
const axios = require('axios');
const contextLogger = require('./logger');
const { envData } = require('../config/config');

const {
  getDataServiceWrapper,
  isResponseErroneous,
} = require('../services/dataServiceWrapper');

const logger = contextLogger.getContext('', {
  file: 'serviceCallUtils.js',
});

const {
  USER_SERVICE_HOSTNAME,
  MEDIA_SERVICE_HOSTNAME,
  MEMORY_SERVICE_HOSTNAME,
  RECC_ENGINE_SERVICE_HOSTNAME,
  RECC_ENGINE_USERNAME,
  RECC_ENGINE_PASSWORD,
  TYPESENSE_HOST_URL,
  TYPESENSE_MASTER_KEY,
} = envData;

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

const callMediaService = async (requestData) => {
  const { endPoint, headers, methodName, requestBody } = requestData;
  try {
    const serviceResponse = await getDataServiceWrapper({
      urlEndPoint: `${MEDIA_SERVICE_HOSTNAME}/api${endPoint}`,
      headers,
      methodName: methodName || 'GET',
      requestBody: requestBody || '',
    });
    if (isResponseErroneous(serviceResponse)) {
      logger.error(
        `Error occurred in executing media service call, '${serviceResponse.request.method}' on URL : ${serviceResponse.request.path}`
      );
      const error = new Error(
        `Circuit to MediaService ${serviceResponse.message}`
      );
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

const callReccEngine = async (requestData) => {
  const { endPoint, methodName, requestBody } = requestData;

  const config = {
    method: methodName,
    url: `${RECC_ENGINE_SERVICE_HOSTNAME}/${endPoint}`,
    headers: {
      Authorization: `Basic ${base64.encode(
        `${RECC_ENGINE_USERNAME}:${RECC_ENGINE_PASSWORD}`
      )}`,
    },
    requestBody,
  };

  let result = [];
  await axios(config)
    .then(function (response) {
      result = response.data;
    })
    .catch(function (error) {
      logger.error(
        `Error occurred in callReccEngine, this may result in random instead of recommended prompts :: ${error.stack}}`
      );
    });
  return result;
};

const callTypesenseExternalService = async (requestData) => {
  const { endPoint, methodName, requestBody } = requestData;
  try {
    const config = {
      method: methodName,
      url: `${TYPESENSE_HOST_URL}/${endPoint}`,
      headers: {
        'X-TYPESENSE-API-KEY': TYPESENSE_MASTER_KEY,
      },
      requestBody,
    };
    const response = await axios(config);
    logger.info(`Response from typesense server external service ${response}`);
    return response;
  } catch (error) {
    logger.error('Error occurred in callTypesenseExternalService :: ');
    logger.error(error);
  }
};
module.exports = {
  callUserService,
  callMediaService,
  callMemoryService,
  callReccEngine,
  callTypesenseExternalService,
};
