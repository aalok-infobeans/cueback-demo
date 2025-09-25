const getAppType = (req) => {
  const appType = +req.headers.apptype;
  switch (appType) {
    case 0:
      return 'Alumni';
    case 1:
      return 'Admin';
    default:
      return '';
  }
};

const getPlatform = (req) => {
  const platform = +req.headers.platform;
  switch (platform) {
    case 0:
      return 'Android';
    case 1:
      return 'iOS';
    case 2:
      return 'web';
    default:
      return '';
  }
};

const getAppVersion = (req) => {
  return req.headers.appversion || '';
};

const getReqId = (req) => {
  return req.id;
};

module.exports = {
  getAppType,
  getReqId,
  getPlatform,
  getAppVersion,
};
