const IdentityProvider = class {
  static getList() {
    return [
      IdentityProvider.Cognito,
      IdentityProvider.Google,
      IdentityProvider.Apple,
    ];
  }
};
IdentityProvider.Cognito = 'cognito';
IdentityProvider.Google = 'google';
IdentityProvider.Apple = 'apple';

module.exports = IdentityProvider;
