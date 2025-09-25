const CollectionVisibility = class {
  static getList() {
    return [
      CollectionVisibility.Private,
      CollectionVisibility.Public,
      CollectionVisibility.Shared,
    ];
  }

  static displayString(type) {
    if (type === CollectionVisibility.Private) {
      return 'Private';
    }
    if (type === CollectionVisibility.Public) {
      return 'Public';
    }
    if (type === CollectionVisibility.Shared) {
      return 'Shared';
    }
    return '';
  }
};

CollectionVisibility.Private = 1;
CollectionVisibility.Public = 2;
CollectionVisibility.Shared = 3;

module.exports = CollectionVisibility;
