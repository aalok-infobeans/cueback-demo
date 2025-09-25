const ProviderType = class {
  static getList() {
    return [ProviderType.Cognito, ProviderType.Google, ProviderType.Apple];
  }
};
ProviderType.Cognito = 'cognito';
ProviderType.Google = 'google';
ProviderType.Apple = 'apple';

module.exports = ProviderType;
