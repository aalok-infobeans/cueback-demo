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
  PROMPT_SERVICE_HOSTNAME,
  SENDGRID_URL,
  SEND_GRID_API_KEY,
  URL_TO_VERIFY_AUTH_TOKEN,
  NOTIFICATION_SERVICE_HOSTNAME,
  MEMORY_SERVICE_HOSTNAME,
  MEDIA_SERVICE_HOSTNAME,
  USER_SERVICE_HOSTNAME,
} = envData;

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
      throw error;
    }
    return serviceResponse;
  } catch (error) {
    logger.error('Error occurred in callPromptService ::');
    logger.error(error.stack);
    throw error;
  }
};

const callSendgridExternalService = async (config) => {
  try {
    const response = await axios(config);
    logger.info(`Response from sendgrid external service ${response}`);
    return response;
  } catch (error) {
    logger.error('Error occurred in callSendgridExternalService :: ');
    logger.error(error);
  }
};

const callSendgridApiToFetchUser = async () => {
  const config = {
    method: 'GET',
    url: `${SENDGRID_URL}/v3/asm/suppressions`,
    headers: {
      Authorization: `Bearer ${SEND_GRID_API_KEY}`,
    },
  };
  const response = await callSendgridExternalService(config);
  const result = response.data;
  return result;
};

const removeUserFromUnsubscribeGroup = async (reqObj) => {
  const { email, groupID } = reqObj;
  const config = {
    method: 'DELETE',
    url: `${SENDGRID_URL}/v3/asm/groups/${groupID}/suppressions/${email}`,
    headers: {
      Authorization: `Bearer ${SEND_GRID_API_KEY}`,
    },
  };
  const response = await callSendgridExternalService(config);
  const result = response.status;
  return result;
};

const verifyCsrfToken = async (authtoken) => {
  try {
    const params = {
      url: URL_TO_VERIFY_AUTH_TOKEN,
      method: 'POST',
      headers: {
        'X-CSRF-TOKEN': authtoken,
        'Content-Type': 'application/json',
      },
    };
    const response = await axios(params);
    return response.data;
  } catch (error) {
    logger.error(`Error occurred in verifyCsrfToken :: ${error}`);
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
        `Error occurred in executing memory service call for callMemoryService endpoint, '${serviceResponse.request.method}' on URL : ${serviceResponse.request.path}`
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

const callLinearService = async ({
  endPoint,
  headers: { username, password, apptype, platform },
  methodName,
  requestBody,
}) => {
  try {
    const serviceResponse = await getDataServiceWrapper({
      urlEndPoint: `${USER_SERVICE_HOSTNAME}/api${endPoint}`,
      headers: {
        username,
        password,
        apptype,
        platform,
      },
      requestBody,
      methodName,
    });
    if (isResponseErroneous(serviceResponse)) {
      logger.error(
        `Error occurred in executing linear service call for callLinearService endpoint, '${serviceResponse.request.method}' on URL : ${serviceResponse.request.path}`
      );
      const error = new Error(`Circuit Breaker ${serviceResponse.message}`);
      error.code = serviceResponse.code;
      error.stack = serviceResponse.response;
      throw error;
    }
    return serviceResponse;
  } catch (error) {
    logger.error('Error occurred in callLinearService ::');
    logger.error(error.stack);
    throw error;
  }
};

module.exports = {
  callPromptService,
  callSendgridApiToFetchUser,
  removeUserFromUnsubscribeGroup,
  verifyCsrfToken,
  callNotificationService,
  callMemoryService,
  callMediaService,
  callLinearService,
};
