const MemoryStatusType = class {
  static getList() {
    return [
      MemoryStatusType.Active,
      MemoryStatusType.Contributed,
      MemoryStatusType.Removed,
      MemoryStatusType.Left,
      MemoryStatusType.Rejoined,
    ];
  }

  static displayString(type) {
    if (type === MemoryStatusType.Active) {
      return 'Active';
    }
    if (type === MemoryStatusType.Contributed) {
      return 'Contributed';
    }
    if (type === MemoryStatusType.Removed) {
      return 'Removed';
    }
    if (type === MemoryStatusType.Left) {
      return 'Left';
    }
    if (type === MemoryStatusType.Rejoined) {
      return 'Rejoined';
    }
    return '';
  }

  static getEnumFromString(type) {
    switch (type) {
      case 'Active':
        return MemoryStatusType.Active;
      case 'Contributed':
        return MemoryStatusType.Contributed;
      case 'Removed':
        return MemoryStatusType.Removed;
      case 'Left':
        return MemoryStatusType.Left;
      case 'Rejoined':
        return MemoryStatusType.Rejoined;
      default:
        return '';
    }
  }
};

MemoryStatusType.Active = 0;
MemoryStatusType.Contributed = 1;
MemoryStatusType.Removed = 2;
MemoryStatusType.Left = 3;
MemoryStatusType.Rejoined = 4;

module.exports = MemoryStatusType;
