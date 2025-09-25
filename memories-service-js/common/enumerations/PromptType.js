const PromptType = class {
  static getList() {
    return [PromptType.General, PromptType.Internal];
  }

  static displayString(type) {
    if (type === PromptType.General) {
      return 'General';
    }
    if (type === PromptType.Internal) {
      return 'Internal';
    }
    return '';
  }

  static getEnumFromString(type) {
    switch (type) {
      case 'General':
        return PromptType.General;
      case 'Internal':
        return PromptType.Internal;
      default:
        return '';
    }
  }
};

PromptType.General = 1;
PromptType.Internal = 2;

module.exports = PromptType;
