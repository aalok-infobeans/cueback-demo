const fs = require('fs');
const path = require('path');
const JsonToCsv = require('json-2-csv');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'CognitoUserStatistics.js',
});
const filePath = path.join(__dirname, 'cognito_user_details.json');
const userRecords = [];
if (fs.existsSync(filePath)) {
  fs.readFile(filePath, 'utf8', (err, jsonString) => {
    try {
      const cognitoUserData = JSON.parse(jsonString);
      // Retreive data from json file
      for (let i = 0; i < cognitoUserData.length; i += 1) {
        const {
          UserStatus,
          Username,
          UserCreateDate,
          UserLastModifiedDate,
          Enabled,
        } = cognitoUserData[i];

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
        const {
          given_name,
          family_name,
          email,
          custom_birthyear,
          sub,
          email_verified,
          name,
        } = UserAttribute;

        //   Consolidated data of users record
        const usersRecordJsonData = [
          {
            name,
            given_name,
            family_name,
            middle_name: '',
            nickname: '',
            preferred_username: '',
            profile: '',
            picture: '',
            website: '',
            email,
            email_verified,
            gender: '',
            birthdate: '',
            zoneinfo: '',
            locale: '',
            phone_number: '',
            phone_number_verified: '',
            address: '',
            updated_at: UserLastModifiedDate,
            'custom:birthyear': custom_birthyear,
            'cognito:mfa_enabled': Enabled,
            'cognito:username': Username,
          },
        ];
        userRecords.push(usersRecordJsonData[0]);
        if (userRecords && userRecords.length > 0) {
          const csvData = JsonToCsv.json2csv(userRecords, {
            emptyFieldValue: '',
          });
          fs.writeFileSync('cognitoUsers.csv', csvData);
          logger.info(`File exported successfully`);
        } else {
          logger.info(`Record not found`);
        }
      }
    } catch (error) {
      this.logger.error('Error occurred in exporting file ::');
      this.logger.error(error.stack);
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
