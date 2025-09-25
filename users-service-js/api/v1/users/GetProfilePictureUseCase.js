const HttpError = require('standard-http-error');
const { User } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const { getObjectFromS3Url } = require('../../../services/S3/s3');
const UserStatusType = require('../../../common/enumerations/UserStatusType');
const contextLogger = require('../../../core/logger');
const AppType = require('../../../common/enumerations/AppType');

const logger = contextLogger.getContext('', { file: 'config.js' });
module.exports = class GetProfilePictureUseCase {
  constructor(request, response, user) {
    this.request = request;
    this.response = response;
    this.user = user;
  }

  async getUserByCognitoUID(cognitoUID) {
    return this.user.findOne({ where: { cognito_uid: cognitoUID } });
  }

  validate() {}

  async authorize(requiredRoleTypes, loggedInUser) {
    const dbUser = await this.getUserByCognitoUID(loggedInUser.sub);
    if (!dbUser || dbUser.status !== UserStatusType.Active) {
      throw new HttpError(401, this.request.t('UNAUTHORIZED'));
    }
    if (requiredRoleTypes.indexOf(dbUser.role_id) === -1) {
      throw new HttpError(401, this.request.t('UNAUTHORIZED'));
    }
  }

  async getObjectFromAppleUrl() {
    // Placeholder function to be implemented later
    return null;
  }

  async getObjectFromGoogleUrl() {
    // Placeholder function to be implemented later
    return null;
  }

  async execute() {
    const { imageId } = this.request.params;
    // const { headers } = this.request;

    try {
      // let userID;
      // if (headers.apptype != AppType.MicroService) {
      //   const loggedInUser = this.request.user;
      //   userID = loggedInUser.sub;
      //   await this.authorize(
      //     [Role.Alumni, Role.Superadmin, Role.Supervisor],
      //     loggedInUser
      //   );
      // } else {
      //   // For the internal service call, userid should pass in the request headers
      //   userID = headers.userid;
      // }
      // if (imageId != userID) {
      //   throw new HttpError(404, this.request.t('UUID_NOT_EXIST'));
      // }

      const dbUser = await this.getUserByCognitoUID(imageId);
      if (!dbUser) {
        throw new HttpError(404, this.request.t('USER_NOT_FOUND'));
      }

      const profilePicture = dbUser.profile_picture;
      if (!profilePicture || Object.keys(profilePicture).length === 0) {
        throw new HttpError(404, this.request.t('PROFILE_PIC_NOT_FOUND'));
      }

      let imageObject;
      if (profilePicture && profilePicture.upload) {
        imageObject = await getObjectFromS3Url(profilePicture.upload);
      } else {
        throw new HttpError(404, this.request.t('PROFILE_PIC_NOT_FOUND'));
      }

      this.response.set('Content-Type', imageObject.ContentType);
      this.response.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      this.response.send(imageObject.Body);
    } catch (error) {
      logger.error('Error occurred in GetProfilePictureUseCase ::');
      logger.error(error.stack);
      const message = error.message || error.statusMessage;
      const code =
        error.code || error.statusCode ? error.code || error.statusCode : 400;
      const data = { code, message };
      this.response.status(code >= 100 && code < 600 ? code : 500).json(data);
    }
  }

  static create(request, response) {
    const useCase = new GetProfilePictureUseCase(request, response, User);
    return useCase;
  }
};
