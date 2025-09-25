const MemoryStatusType = class {
  static getList() {
    return [
      MemoryStatusType.Publish,
      MemoryStatusType.Drafts,
      MemoryStatusType.Archive,
      MemoryStatusType.Deleted,
    ];
  }

  static displayString(type) {
    if (type === MemoryStatusType.Publish) {
      return 'Publish';
    }
    if (type === MemoryStatusType.Drafts) {
      return 'Drafts';
    }
    if (type === MemoryStatusType.Archive) {
      return 'Archive';
    }
    if (type === MemoryStatusType.Deleted) {
      return 'Deleted';
    }
    return '';
  }

  static getEnumFromString(type) {
    switch (type) {
      case 'Publish':
        return MemoryStatusType.Publish;
      case 'Drafts':
        return MemoryStatusType.Drafts;
      case 'Archive':
        return MemoryStatusType.Archive;
      case 'Deleted':
        return MemoryStatusType.Deleted;
      default:
        return '';
    }
  }
};

MemoryStatusType.Publish = 1;
MemoryStatusType.Drafts = 2;
MemoryStatusType.Archive = 3;
MemoryStatusType.Deleted = 4;

module.exports = MemoryStatusType;
