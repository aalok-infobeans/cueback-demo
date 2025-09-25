const PublicMemoryStatus = class {
  static getList() {
    return [
      PublicMemoryStatus.Pending,
      PublicMemoryStatus.Approved,
      PublicMemoryStatus.Declined,
    ];
  }

  static displayString(type) {
    if (type === PublicMemoryStatus.Pending) {
      return 'Pending';
    }
    if (type === PublicMemoryStatus.Approved) {
      return 'Approved';
    }
    if (type === PublicMemoryStatus.Declined) {
      return 'Declined';
    }
    return '';
  }

  static getEnumFromString(type) {
    switch (type) {
      case 'Pending':
        return PublicMemoryStatus.Pending;
      case 'Approved':
        return PublicMemoryStatus.Approved;
      case 'Declined':
        return PublicMemoryStatus.Declined;
      default:
        return '';
    }
  }
};

PublicMemoryStatus.Pending = 0;
PublicMemoryStatus.Approved = 1;
PublicMemoryStatus.Declined = 2;

module.exports = PublicMemoryStatus;
