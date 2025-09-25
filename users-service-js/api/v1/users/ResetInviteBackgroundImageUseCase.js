/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const { User } = require('../../../models');
const { mapInviteImageData } = require('../../../core/usersUtils');
const { updateInviteBgImageInDb } = require('../../../query/rawQuery');

module.exports = class ResetInviteBackgroundImageUseCase extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'ResetInviteBackgroundImageUseCase.js',
    });
  }

  async findUser(userID) {
    try {
      const userDetailObj = await this.user.findOne({
        where: { cognito_uid: userID },
        attributes: ['invite_background_image'],
        raw: true,
      });
      return userDetailObj;
    } catch (error) {
      this.logger.error('Error occurred in findUser ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    const userID = loggedInUser.sub;
    let msgCode;
    try {
      const userData = await this.findUser(userID);
      const mappedData = mapInviteImageData(userData);
      const { inviteImageUrl } = mappedData;
      if (!inviteImageUrl) {
        throw new HttpError(400, this.request.t('RECORD_NOT_FOUND'));
      }
      const requestData = {
        imageUrlObject: null,
        userID,
      };
      const result = await updateInviteBgImageInDb(requestData);
      if (result && result.length) {
        msgCode = 'DATA_UPDATED';
      }
      return {
        data: {},
        msgCode,
      };
    } catch (error) {
      this.logger.error(
        'Error occurred in ResetInviteBackgroundImageUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new ResetInviteBackgroundImageUseCase(
      request,
      response,
      User
    );
    return useCase;
  }
};
