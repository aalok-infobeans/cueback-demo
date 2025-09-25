const CognitoAccountStatus = class {
  static displayString(status) {
    if (status == CognitoAccountStatus.Confirmed) {
      return 'CONFIRMED';
    }
    if (CognitoAccountStatus == CognitoAccountStatus.UnConfirmed) {
      return 'UNCONFIRMED';
    }
    if (CognitoAccountStatus == CognitoAccountStatus.External) {
      return 'EXTERNAL_PROVIDER';
    }
    return '';
  }

  static getList() {
    return [
      CognitoAccountStatus.Confirmed,
      CognitoAccountStatus.UnConfirmed,
      CognitoAccountStatus.External,
    ];
  }
};
CognitoAccountStatus.Confirmed = 'CONFIRMED';
CognitoAccountStatus.UnConfirmed = 'UNCONFIRMED';
CognitoAccountStatus.External = 'EXTERNAL_PROVIDER';

module.exports = CognitoAccountStatus;
