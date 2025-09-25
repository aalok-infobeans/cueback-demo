const UserStatus = class {
  static getList() {
    return [UserStatus.Disable, UserStatus.Enable];
  }
};
UserStatus.Disable = 'disable';
UserStatus.Enable = 'enable';

module.exports = UserStatus;
