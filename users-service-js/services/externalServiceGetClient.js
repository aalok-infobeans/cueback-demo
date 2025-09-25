const axios = require('axios');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'externalServiceGetClient.js',
});

const createQueryStringFromParams = (params = {}) =>
  Object.keys(params).reduce(
    (acc, curr) => `${acc}${acc === '' ? '' : '&'}${curr}=${params[curr]}`,
    ''
  );

module.exports = ({
  urlEndPoint,
  params = {},
  headers = {},
  methodName = 'GET',
  requestBody = '{}',
}) => {
  return new Promise((resolve, reject) => {
    const requestUrl =
      params && Object.keys(params).length === 0
        ? `${urlEndPoint}`
        : `${urlEndPoint}?${createQueryStringFromParams(params)}`;
    axios({
      url: requestUrl,
      method: methodName,
      data: requestBody || '{}',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    })
      .then((response) => {
        if (response.status !== 200 && response.status !== 202) {
          reject(
            new Error(
              `Expected status code 200, instead got ${response.status}`
            )
          );
        }
        resolve(response.data);
      })
      .catch((error) => {
        logger.error(error);
        reject(error);
      });
  });
};
