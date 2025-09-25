const WhoCanSeeMemory = class {
  static getList() {
    return [
      WhoCanSeeMemory.Private,
      WhoCanSeeMemory.SelectedFriends,
      WhoCanSeeMemory.AllFriends,
      WhoCanSeeMemory.Public,
      WhoCanSeeMemory.CollectionMembers,
    ];
  }

  static displayString(type) {
    if (type === WhoCanSeeMemory.Private) {
      return 'Private';
    }
    if (type === WhoCanSeeMemory.SelectedFriends) {
      return 'Select Friends';
    }
    if (type === WhoCanSeeMemory.AllFriends) {
      return 'All Friends';
    }
    if (type === WhoCanSeeMemory.Public) {
      return 'Public';
    }
    if (type === WhoCanSeeMemory.CollectionMembers) {
      return 'Collection Members';
    }
    return '';
  }
};

WhoCanSeeMemory.Private = 1;
WhoCanSeeMemory.SelectedFriends = 2;
WhoCanSeeMemory.AllFriends = 3;
WhoCanSeeMemory.Public = 4;
WhoCanSeeMemory.CollectionMembers = 5;

module.exports = WhoCanSeeMemory;
