const UserStatusType = class {
  static displayString(status) {
    if (status == UserStatusType.InActive) {
      return 'InActive';
    }
    if (UserStatusType == UserStatusType.Active) {
      return 'Active';
    }
    if (UserStatusType == UserStatusType.Approved) {
      return 'Approved';
    }
    if (UserStatusType == UserStatusType.Denied) {
      return 'Denied';
    }
    if (UserStatusType == UserStatusType.ActiveWithLimitedAccess) {
      return 'ActiveWithLimitedAccess';
    }

    if (UserStatusType == UserStatusType.Deleted) {
      return 'Deleted';
    }
    return '';
  }

  static getList() {
    return [
      // used to be the status of user after logging in with email password
      // till they verify their email, the user state in cognito used to be inactive as well
      UserStatusType.InActive,
      // status of user on succesful email verification or signup with google/apple
      UserStatusType.Active,
      // not in use
      UserStatusType.Approved,
      // not in use
      UserStatusType.Denied,

      // the new "inactive" state, where user is activated in cognito even if their email is not verified
      // we provide limited access on the UI with this
      // only used for signup with apple or google.
      UserStatusType.ActiveWithLimitedAccess,

      // marked for deletion will be the status of user when
      // they request their account for deletion
      // we delete their account from cognito right away
      // but we delete their data from db asynchronously
      // till the cron runs which deletes all their data, the user is marked for deletion
      UserStatusType.Deleted,
    ];
  }
};
UserStatusType.InActive = 0;
UserStatusType.Active = 1;
UserStatusType.Approved = 2; // not in use
UserStatusType.Denied = 3; // not in user
UserStatusType.ActiveWithLimitedAccess = 4;
UserStatusType.Deleted = 5;

module.exports = UserStatusType;
