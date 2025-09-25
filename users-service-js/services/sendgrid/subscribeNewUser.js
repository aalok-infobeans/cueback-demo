const client = require('@sendgrid/client');
const { envData } = require('../../config/config');

const {
  SEND_GRID_API_KEY,
  DEVELOPER_CONTACT_LIST,
  PRODUCTION_CONTACT_LIST,
  QA_CONTACT_LIST,
  COLLABORATION_CONTACT_LIST,
} = envData;
client.setApiKey(SEND_GRID_API_KEY);
const { ENVIRONMENT } = process.env;

const contextLogger = require('../../core/logger');

let listID;
if (ENVIRONMENT == 'production') {
  listID = PRODUCTION_CONTACT_LIST;
} else if (ENVIRONMENT == 'qa') {
  listID = QA_CONTACT_LIST;
} else {
  listID = DEVELOPER_CONTACT_LIST;
}
const logger = contextLogger.getContext('', {
  file: 'subscribeNewUser.js',
});

const newUserSubscription = async (responseData) => {
  const { email, firstName, lastName } = responseData;
  const data = {
    contacts: [
      {
        email,
        first_name: firstName,
        last_name: lastName,
      },
    ],
    list_ids: [listID],
  };

  const request = {
    url: `/v3/marketing/contacts`,
    method: 'PUT',
    body: data,
  };
  try {
    const response = await client.request(request);
    logger.info(
      `New subscription with status ${response[0].statusCode} and job ID ${response[0].body.job_id}`
    );
    return response;
  } catch (error) {
    logger.error('Error occurred in newUserSubscription ::');
    logger.error(error.stack);
  }
};

const subscribeUserToCollaborationList = async (userEmail) => {
  const data = {
    contacts: [
      {
        email: userEmail,
      },
    ],
    list_ids: [COLLABORATION_CONTACT_LIST],
  };

  const request = {
    url: `/v3/marketing/contacts`,
    method: 'PUT',
    body: data,
  };
  try {
    const response = await client.request(request);
    logger.info(
      `New subscription with status ${response[0].statusCode} and job ID ${response[0].body.job_id}`
    );
    return response;
  } catch (error) {
    logger.error('Error occurred in subscribeUserToCollaborationList ::');
    logger.error(error.stack);
  }
};

module.exports = { newUserSubscription, subscribeUserToCollaborationList };
