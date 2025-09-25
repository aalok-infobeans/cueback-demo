const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'ExportCognitoUsers.js',
});
const filePath = path.join(__dirname, 'cognito_user_details.json');
if (fs.existsSync(filePath)) {
  fs.readFile(filePath, 'utf8', (err, jsonString) => {
    try {
      const cognitoUserList = [];
      const cognitoUserData = JSON.parse(jsonString);
      for (let i = 0; i < cognitoUserData.length; i += 1) {
        const UserName = cognitoUserData[i].Username;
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
        const { given_name, family_name, email, sub } = UserAttribute;
        const providerName = UserName.split('_')[0];
        const cognitoUserDetails = {
          UserID: sub || '',
          FirstName: given_name || '',
          LastName: family_name || '',
          Email: email || '',
          ProviderName: providerName || '',
        };
        cognitoUserList.push(cognitoUserDetails);
      }
      if (cognitoUserList && cognitoUserList.length > 0) {
        const workBook = XLSX.utils.book_new();
        const workSheet = XLSX.utils.json_to_sheet(cognitoUserList);
        XLSX.utils.book_append_sheet(workBook, workSheet, 'data');
        XLSX.writeFile(workBook, 'cognitoUsers.csv');
        logger.info(`File exported successfully`);
      } else {
        logger.info(`Record not found`);
      }
    } catch (error) {
      logger.error('Error occurred in exporting file ::');
      logger.error(error.stack);
      throw error;
    } finally {
      fs.unlink(filePath, function (error) {
        if (error) {
          this.logger.error('File did not unlink ::');
          this.logger.error(error.stack);
          throw error;
        }
      });
    }
  });
} else {
  logger.info(`File not found`);
}
