// #Prerequisite to run this Script
// 1. Install cognito-export-users npm package globally.
// 2. Package version used 2.0.0
// 3. Install aws cli on your machine.
// 4. Configure aws cli using a command:
//                                     aws configure: set the value ask during configuration.
// 5. Need to do some modification on installed package [cognito-export-users].
// 6. Go to location where package installed and open its index.js
// 6. Modify index.js as per below mentioned changes:
//  First change:
//               replace this code block
//  const writeStream = fs.createWriteStream(file);
//               with below code block
// const writeStream = fs.createWriteStream(file, {
//   highWaterMark: 1024 * 1024 * 10,
// });
// Second change:
//              add this line of code block
//   // Emitting finish event
//   writeStream.on("finish", function () {
//     term.cyan("File write operation completed successfully\n");
//   });
//              below this code block
//   writeStream.end();
// Run below commands from root (user service) to fetch users from cognito user pool
// command: cognito-export-users <YOUR AWS_COGNITO_POOL_ID> --file /services/cognito/cognito_user_details.json
// This execution will create a file i.e cognito_user_details.json
// After that run the script you have written to convert json data to CSV
// command to run on terminal from root (user service): node ./services/cognito/CognitoUserStatistics.js
// After the succesfull execution a CSV file will be created.
// We are deleting the json file after the CSV conversion has been done.

const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'CognitoUserStatistics.js',
});

const filePath = path.join(__dirname, 'cognito_user_details.json');

if (fs.existsSync(filePath)) {
  fs.readFile(filePath, 'utf8', (err, jsonString) => {
    let totalGoogleUser = 0;
    let totalInactiveGoogleUser = 0;
    let totalActiveGoogleUser = 0;
    let totalVerifiedGoogleEmail = 0;

    let totalAppleUser = 0;
    let totalInactiveAppleUser = 0;
    let totalActiveAppleUser = 0;
    let totalVerifiedAppleEmail = 0;

    let totalCognitoUser = 0;
    let totalInactiveCognitoUser = 0;
    let totalActiveCognitoUser = 0;
    let totalVerifiedCognitoEmail = 0;
    let totalNotVerifiedCognitoEmail = 0;
    let confirmedButNotEmailVerified = 0;
    let totalNotVerifiedAppleEmail = 0;
    let totalNotVerifiedGoogleEmail = 0;
    try {
      const cognitoUserList = [];
      const cognitoUserData = JSON.parse(jsonString);

      for (let i = 0; i < cognitoUserData.length; i += 1) {
        let providerName = '';
        let userStatus = '';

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

        const cognitoUserDetails = {
          Username: Username || '',
          UserStatus: UserStatus || '',
          FullName: name || '',
          FirstName: given_name || '',
          LastName: family_name || '',
          BirthYear: custom_birthyear || '',
          Email: email || '',
          CognitoUid: sub || '',
          EmailVerified: email_verified,
          UserCreateDate: UserCreateDate || '',
          UserLastModifiedDate: UserLastModifiedDate || '',
          isActiveUser: Enabled,
        };

        cognitoUserList.push(cognitoUserDetails);
        /* eslint-disable prefer-destructuring */
        providerName = cognitoUserList[i].Username.split('_')[0];
        const isActive = cognitoUserList[i].isActiveUser;
        const isEmailVerified = cognitoUserList[i].EmailVerified;
        userStatus = cognitoUserList[i].UserStatus;

        // Google user count

        if (providerName === 'google' && userStatus === 'EXTERNAL_PROVIDER') {
          totalGoogleUser += 1;
        }
        if (providerName === 'google' && isActive === true) {
          totalActiveGoogleUser += 1;
        }
        if (providerName === 'google' && isActive === false) {
          totalInactiveGoogleUser += 1;
        }
        if (providerName === 'google' && isEmailVerified === 'true') {
          totalVerifiedGoogleEmail += 1;
        }
        if (providerName === 'google' && isEmailVerified === 'false') {
          totalNotVerifiedGoogleEmail += 1;
        }

        // Apple user count

        if (
          providerName === 'signinwithapple' &&
          userStatus === 'EXTERNAL_PROVIDER'
        ) {
          totalAppleUser += 1;
        }
        if (providerName === 'signinwithapple' && isActive === true) {
          totalActiveAppleUser += 1;
        }
        if (providerName === 'signinwithapple' && isActive === false) {
          totalInactiveAppleUser += 1;
        }
        if (providerName === 'signinwithapple' && isEmailVerified === 'true') {
          totalVerifiedAppleEmail += 1;
        }
        if (providerName === 'signinwithapple' && isEmailVerified === 'false') {
          totalNotVerifiedAppleEmail += 1;
        }

        // Cognito user count

        if (userStatus === 'CONFIRMED' || userStatus === 'UNCONFIRMED') {
          totalCognitoUser += 1;
        }
        if (userStatus === 'CONFIRMED' && isActive === true) {
          totalActiveCognitoUser += 1;
        }
        if (userStatus === 'UNCONFIRMED') {
          totalInactiveCognitoUser += 1;
        }
        if (userStatus !== 'EXTERNAL_PROVIDER' && isEmailVerified === 'true') {
          totalVerifiedCognitoEmail += 1;
        }
        if (isEmailVerified === 'false' && userStatus !== 'EXTERNAL_PROVIDER') {
          totalNotVerifiedCognitoEmail += 1;
        }
        if (isEmailVerified === 'false' && userStatus === 'CONFIRMED') {
          confirmedButNotEmailVerified += 1;
        }
      }
      const totalUsersAccount =
        totalCognitoUser + totalAppleUser + totalGoogleUser;
      const totalUnvarifiedEmailUser =
        totalInactiveCognitoUser +
        totalInactiveAppleUser +
        totalInactiveGoogleUser;

      const UnverifiedEmailPercent =
        (totalUnvarifiedEmailUser / totalUsersAccount) * 100;

      //   Consolidated data of users record

      const usersRecord = [
        {
          Total_Google_User: totalGoogleUser,
          Active_Google_User: totalActiveGoogleUser,
          Inactive_Google_User: totalInactiveGoogleUser,
          Verfied_Email_Google_User: totalVerifiedGoogleEmail,
          Not_Verfied_Email_Google_User: totalNotVerifiedGoogleEmail,

          Total_Apple_User: totalAppleUser,
          Active_Apple_User: totalActiveAppleUser,
          Inactive_Apple_User: totalInactiveAppleUser,
          Verfied_Email_Apple_User: totalVerifiedAppleEmail,
          Not_Verfied_Email_Apple_User: totalNotVerifiedAppleEmail,

          Total_Cognito_User: totalCognitoUser,
          Inactive_Cognito_User: totalInactiveCognitoUser,
          Active_Cognito_User: totalActiveCognitoUser,
          Cognito_User_Verified_Email: totalVerifiedCognitoEmail,
          Cognito_User_Not_Verified_Email: totalNotVerifiedCognitoEmail,
          Confirmed_But_Not_Email_Verified: confirmedButNotEmailVerified,
          Total_Users_Account: totalUsersAccount,
          Unverified_Email_Percent: UnverifiedEmailPercent,
        },
      ];

      if (usersRecord && usersRecord.length > 0) {
        const workBook = XLSX.utils.book_new();
        const workSheet = XLSX.utils.json_to_sheet(usersRecord);
        XLSX.utils.book_append_sheet(workBook, workSheet, 'data');
        XLSX.writeFile(workBook, 'cognitoUsersReport.csv');
        logger.info(`File exported successfully`);
      } else {
        logger.info(`Record not found`);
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
