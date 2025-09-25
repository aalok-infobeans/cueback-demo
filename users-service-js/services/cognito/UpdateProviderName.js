const fs = require('fs');
const path = require('path');
const contextLogger = require('../../core/logger');
const { updateProviderNameInDb } = require('../../query/rawQuery');

const logger = contextLogger.getContext('', {
  file: 'UpdateProviderName.js',
});

const filePath = path.join(__dirname, 'cognito_user_details.json');

if (fs.existsSync(filePath)) {
  fs.readFile(filePath, 'utf8', async (err, jsonString) => {
    try {
      const cognitoUserData = JSON.parse(jsonString);

      for (let i = 0; i < cognitoUserData.length; i += 1) {
        let providerName = '';

        const UserAttributes = cognitoUserData[i].Attributes;
        const UserAttribute = UserAttributes.reduce(function (preVal, curVal) {
          const obj = preVal;
          const keyName = curVal.Name.includes(':')
            ? curVal.Name.replace(':', '_')
            : curVal.Name;
          obj[keyName] = curVal.Value;
          return obj;
        }, Object.create(null));
        /* eslint-disable camelcase */
        const { sub } = UserAttribute;
        const userID = sub;
        /* eslint-disable prefer-destructuring */
        providerName = cognitoUserData[i].Username.split('_')[0];
        let name;
        if (providerName === 'google' || providerName === 'signinwithapple') {
          name = providerName;
        } else if (
          providerName != 'google' &&
          providerName != 'signinwithapple'
        ) {
          name = 'cognito';
        }
        const data = {
          providerName: name,
          userID,
        };
        if (data) {
          /* eslint-disable no-await-in-loop */
          await updateProviderNameInDb(data);
        }
      }
    } catch (error) {
      this.logger.error('Error occurred in UpdateProviderName ::');
      this.logger.error(error.stack);
      throw error;
    }
  });
} else {
  logger.info(`File not found`);
}
