const CollectionType = class {
  static displayString(collectionType) {
    if (collectionType === CollectionType.default) {
      return 'default';
    }
    if (collectionType === CollectionType.system) {
      return 'system';
    }
    if (collectionType === CollectionType.user) {
      return 'user';
    }
    return '';
  }

  static getList() {
    return [CollectionType.default, CollectionType.system, CollectionType.user];
  }
};
CollectionType.default = 'default';
CollectionType.system = 'system';
CollectionType.user = 'user';

module.exports = CollectionType;
