const CognitoAccountStatus = class {
  static displayString(status) {
    if (status == CognitoAccountStatus.Confirmed) {
      return 'CONFIRMED';
    }
    if (CognitoAccountStatus == CognitoAccountStatus.UnConfirmed) {
      return 'UNCONFIRMED';
    }
    return '';
  }

  static getList() {
    return [CognitoAccountStatus.Confirmed, CognitoAccountStatus.UnConfirmed];
  }
};
CognitoAccountStatus.Confirmed = 'CONFIRMED';
CognitoAccountStatus.UnConfirmed = 'UNCONFIRMED';

module.exports = CognitoAccountStatus;
