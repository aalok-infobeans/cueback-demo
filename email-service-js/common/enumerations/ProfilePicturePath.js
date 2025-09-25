const ProfilePicturePath = class {
  static getList() {
    return [
      ProfilePicturePath.Upload,
      ProfilePicturePath.Google,
      ProfilePicturePath.Apple,
    ];
  }
};
ProfilePicturePath.Upload = 'upload';
ProfilePicturePath.Google = 'google';
ProfilePicturePath.Apple = 'apple';

module.exports = ProfilePicturePath;
