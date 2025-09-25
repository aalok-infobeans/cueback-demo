const MemoryViewType = class {
  static getList() {
    return [
      MemoryViewType.Public,
      MemoryViewType.Private,
      MemoryViewType.Friends,
    ];
  }
};

MemoryViewType.Public = 'public';
MemoryViewType.Private = 'private';
MemoryViewType.Friends = 'friends';

module.exports = MemoryViewType;
