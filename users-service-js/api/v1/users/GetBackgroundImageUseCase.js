const HttpError = require('standard-http-error');
const UserStatusType = require('../../../common/enumerations/UserStatusType');
const { User } = require('../../../models');
const { mapInviteImageData } = require('../../../core/usersUtils');
const { getObjectFromS3Url } = require('../../../services/S3/s3');
const contextLogger = require('../../../core/logger');

const logger = contextLogger.getContext('', { file: 'config.js' });
module.exports = class GetBackgroundImageUseCase {
  constructor(request, response, user) {
    this.request = request;
    this.response = response;
    this.user = user;
  }

  validate() {}

  async getUserByCognitoUID(userID) {
    try {
      const userDetailObj = await this.user.findOne({
        where: { cognito_uid: userID },
        raw: true,
      });
      return userDetailObj;
    } catch (error) {
      this.logger.error('Error occurred in getUserByCognitoUID ::');
      this.logger.error(error);
      throw error;
    }
  }

  async authorize(requiredRoleTypes, loggedInUser) {
    const dbUser = await this.getUserByCognitoUID(loggedInUser.sub);
    if (!dbUser || dbUser.status !== UserStatusType.Active) {
      throw new HttpError(401, this.request.t('UNAUTHORIZED'));
    }
    if (requiredRoleTypes.indexOf(dbUser.role_id) === -1) {
      throw new HttpError(401, this.request.t('UNAUTHORIZED'));
    }
  }

  async execute() {
    const { userId } = this.request.params;
    // const loggedInUser = this.request.user;
    // const userID = loggedInUser.sub;

    try {
      // await this.authorize(
      //   [Role.Alumni, Role.Superadmin, Role.Supervisor],
      //   loggedInUser
      // );
      // if (userId != userID) {
      //   throw new HttpError(404, this.request.t('UUID_NOT_EXIST'));
      // }
      let imageObject;
      const userData = await this.getUserByCognitoUID(userId);
      const mappedData = await mapInviteImageData(userData);
      const { inviteImageUrl } = mappedData;

      if (!userData) {
        throw new HttpError(404, this.request.t('USER_NOT_FOUND'));
      }
      if (!inviteImageUrl) {
        throw new HttpError(404, this.request.t('RECORD_NOT_FOUND'));
      }

      if (inviteImageUrl) {
        imageObject = await getObjectFromS3Url(inviteImageUrl);
      }
      this.response.set('Content-Type', imageObject.ContentType);
      this.response.send(imageObject.Body);
    } catch (error) {
      logger.error('Error occurred in GetBackgroundImageUseCase ::');
      logger.error(error);

      const message = error.message || error.statusMessage;
      const code =
        error.code || error.statusCode ? error.code || error.statusCode : 400;
      const data = { code, message };
      this.response.status(code >= 100 && code < 600 ? code : 500).json(data);
    }
  }

  static create(request, response) {
    const useCase = new GetBackgroundImageUseCase(request, response, User);
    return useCase;
  }
};
