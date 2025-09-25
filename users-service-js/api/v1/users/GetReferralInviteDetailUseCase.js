/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { mapReferralInvitationUserData } = require('../../../core/usersUtils');
const { User } = require('../../../models');

const { envData } = require('../../../config/config');

const { USER_SERVICE_API_HOSTNAME } = envData;

module.exports = class GetReferralInviteDetailUseCase extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'GetReferralInviteDetailUseCase.js',
    });
  }

  validate(userData) {
    if (userData == null) {
      throw new HttpError(400, this.request.t('USER_NOT_FOUND'));
    }
  }

  async findUserDetails(userID) {
    try {
      const userDetailObj = await this.user.findOne({
        where: { cognito_uid: userID },
        attributes: [
          'referral_code',
          'invite_background_image',
          'first_name',
          'last_name',
          'profile_picture',
          'cognito_uid',
        ],
        raw: true,
      });
      return userDetailObj;
    } catch (error) {
      this.logger.error('Error occurred in findUserDetails ::');
      this.logger.error(error);
      throw error;
    }
  }

  async execute() {
    const { token } = this.request.params;
    const decryptedData = atob(token);
    const result = decryptedData.split(':');
    const [userID, refCode] = result;
    try {
      let msgCode;
      let data;
      let profilePictureImage = '';
      let inviteBackgroundImage = '';
      const userData = await this.findUserDetails(userID);
      this.validate(userData);
      const profilePicture = userData.profile_picture;
      if (!profilePicture || Object.keys(profilePicture).length === 0) {
        throw new HttpError(404, this.request.t('PROFILE_PIC_NOT_FOUND'));
      }
      if (profilePicture && profilePicture.upload) {
        profilePictureImage = `${USER_SERVICE_API_HOSTNAME}/api/v1/users/profilepicture/${userID}`;
      }

      if (userData) {
        const mappedData = mapReferralInvitationUserData(userData);
        const { fullName, referralCode, backgroundImageUrlPath, referralID } =
          mappedData;
        if (refCode != referralCode) {
          throw new HttpError(400, this.request.t('REFERRAL_CODE_MISMATCH'));
        }

        if (backgroundImageUrlPath) {
          inviteBackgroundImage = `${USER_SERVICE_API_HOSTNAME}/api/v1/users/backgroundimage/${userID}`;
        }
        data = {
          fullName,
          referralCode,
          inviteBackgroundImage,
          profilePictureImage,
          referralID,
        };
        msgCode = 'DATA_SUCCESS';
      }
      return { data, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetReferralInviteDetailUseCase ::');
      this.logger.error(error);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetReferralInviteDetailUseCase(request, response, User);
    return useCase;
  }
};
