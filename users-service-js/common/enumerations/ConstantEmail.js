const ConstantEmail = class {
  static getGeneralUpdatesList() {
    return [ConstantEmail.BCC_FOR_ACCOUNT_VERIFICATION_EMAIL];
  }
};

ConstantEmail.BCC_FOR_ACCOUNT_VERIFICATION_EMAIL = 'verify@cueback.com';
module.exports = ConstantEmail;
