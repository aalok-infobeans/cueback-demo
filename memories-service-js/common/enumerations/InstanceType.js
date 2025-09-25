const InstanceType = class {
  static displayString(status) {
    if (status == InstanceType.Public) {
      return 'public';
    }
    if (InstanceType == InstanceType.Private) {
      return 'private';
    }
    return '';
  }

  static getList() {
    return [InstanceType.Public, InstanceType.Private];
  }
};
InstanceType.Public = 'public';
InstanceType.Private = 'private';

module.exports = InstanceType;
