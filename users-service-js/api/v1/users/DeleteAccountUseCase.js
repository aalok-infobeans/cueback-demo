const BaseUseCase = require('../../BaseUseCase');
const { User, DeletedUsers } = require('../../../models');
const AppType = require('../../../common/enumerations/AppType');
const Role = require('../../../common/enumerations/Role');
const Cognito = require('../../../services/cognito/CognitoAuthControls');
const UserStatusType = require('../../../common/enumerations/UserStatusType');

module.exports = class DeleteAccountUseCase extends BaseUseCase {
  constructor(request, response, user, deletedusers, cognito) {
    super(request, response);
    this.user = user;
    this.deletedusers = deletedusers;
    this.cognito = cognito;
    this.logger = this.logger.getContext('', {
      file: 'DeleteAccountUseCase.js',
    });
  }

  async markUserForDataDeletion(userID, reason) {
    // make entry in the deletedusers table so cron job
    // can pick this up later
    const userToBeDeleted = await this.deletedusers.create({
      user_id: userID,
      reason,
      is_data_deleted: false,
    });
    this.logger.info(`Account inserted in deleted users table`);
    const result = this.user.update(
      { status: UserStatusType.Deleted },
      {
        where: { cognito_uid: userID },
      }
    );

    this.logger.info(`User marked for deletion : ${result}`);
  }

  async execute() {
    let userID;
    let reason;
    const { body, headers } = this.request;
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      userID = loggedInUser.sub;
      await this.authorize([Role.Alumni], loggedInUser, headers);
      reason = 'Requested by user';
    } else {
      userID = headers.userid;
      reason = body.reason;
    }

    try {
      // invalidate users session
      await this.cognito.invalidateUserSession(userID);
      this.logger.info(`Invalidated ${userID} user's session`);
      // disable users account
      await this.cognito.disableUser(userID);
      this.logger.info(`Disable the ${userID} user's account on cognito`);

      // put the user in deleted_users with is_deleted = false
      await this.markUserForDataDeletion(userID, reason);
      this.logger.info(`Marked ${userID} user's account for data deletion`);

      return { data: {}, msgCode: 'USER_ACCOUNT_DELETED' };
    } catch (error) {
      this.logger.info(
        `Error occured in DeleteAccountUseCase :: ${error.message}`
      );
      this.logger.error(error.stack);
      throw new Error(`Error occcured in DeleteAccountUsecase`);
    }
  }

  static create(request, response) {
    const useCase = new DeleteAccountUseCase(
      request,
      response,
      User,
      DeletedUsers,
      Cognito
    );
    return useCase;
  }
};
