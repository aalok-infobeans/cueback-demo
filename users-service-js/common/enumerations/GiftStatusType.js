const GiftStatusType = class {
  static getList() {
    return [
      GiftStatusType.Scheduled,
      GiftStatusType.EmailSent,
      GiftStatusType.EmailFailed,
      GiftStatusType.Accepted,
      GiftStatusType.Expired,
    ];
  }

  static displayString(status) {
    switch (status) {
      case GiftStatusType.Scheduled:
        return 'Scheduled';
      case GiftStatusType.EmailSent:
        return 'Email Sent';
      case GiftStatusType.EmailFailed:
        return 'Email Failed';
      case GiftStatusType.Accepted:
        return 'Accepted';
      case GiftStatusType.Expired:
        return 'Expired';
      default:
        return '';
    }
  }

  static getEnumFromString(str) {
    switch (str) {
      case 'Scheduled':
        return GiftStatusType.Scheduled;
      case 'Email Sent':
        return GiftStatusType.EmailSent;
      case 'Email Failed':
        return GiftStatusType.EmailFailed;
      case 'Accepted':
        return GiftStatusType.Accepted;
      case 'Expired':
        return GiftStatusType.Expired;
      default:
        return '';
    }
  }
};

GiftStatusType.Scheduled = 1;
GiftStatusType.EmailSent = 2;
GiftStatusType.EmailFailed = 3;
GiftStatusType.Accepted = 4;
GiftStatusType.Expired = 5;

module.exports = GiftStatusType;
