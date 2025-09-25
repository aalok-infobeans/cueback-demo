const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const LanguageType = require('../../common/enumerations/LanguageType');

const userStatusUpdateRequestObject = {
  email: 'madhav.singh@infobeans.com',
};
const commonHeaders = {
  authorization: '',
  platform: Platform.Web,
  apptype: AppType.Alumni,
  'Accept-Language': LanguageType.English,
};

module.exports = {
  userStatusUpdateRequestObject,
  commonHeaders,
};
