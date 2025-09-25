const Role = require('../../../common/enumerations/Role');
const BaseUseCase = require('../../BaseUseCase');
const { deleteProfilePicFromS3 } = require('../../../services/S3/s3');
const { User } = require('../../../models');
const { deleteCachedData } = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;
const ProfilePicturePath = require('../../../common/enumerations/ProfilePicturePath');

module.exports = class DeleteProfilePictureUseCase extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response, user);
    this.user = user;
    this.logger = this.logger.getContext('', { file: 'DeleteProfilePicture' });
  }

  async deleteProfilePictureFromDB(userID, profilePicture) {
    const response = await this.user.update(
      { profile_picture: profilePicture },
      { where: { cognito_uid: userID } }
    );
    return response;
  }

  async deleteUserProfilePicture(userID, provider) {
    try {
      const user = await this.user.findOne({ where: { cognito_uid: userID } });
      const profilePicture = user.profile_picture;
      if (profilePicture) {
        const path = profilePicture[provider];
        if (provider === ProfilePicturePath.Upload) {
          await deleteProfilePicFromS3(path);
        }
        // empty the path of the provider we are deleting the image for.
        profilePicture[provider] = '';
        await this.deleteProfilePictureFromDB(userID, profilePicture);
      }
    } catch (error) {
      this.logger.error('Error occurred in deleteUserProfilePicture ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    // TODO: remove this once we have the google/apple profile pic feature
    const provider = ProfilePicturePath.Upload;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    const userID = loggedInUser.sub;
    try {
      await this.deleteUserProfilePicture(userID, provider);
      await deleteCachedData(`${redisKey}-${userID}`);
      return { data: {}, msgCode: 'PROFILE_PIC_DELETED' };
    } catch (error) {
      this.logger.error('Error occurred in DeleteUserProfilePictureUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeleteProfilePictureUseCase(request, response, User);
    return useCase;
  }
};
