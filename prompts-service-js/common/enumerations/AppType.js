const AppType = class {
  static getList() {
    return [
      AppType.Admin,
      AppType.Alumni,
      AppType.MicroService,
      AppType.ExternalWebhook,
    ];
  }

  static displayString(type) {
    if (type === AppType.Admin) {
      return 'Admin Portal';
    }
    if (type === AppType.Alumni) {
      return 'Alumni App';
    }
    if (type === AppType.MicroService) {
      return 'Micro Service';
    }
    if (type === AppType.ExternalWebhook) {
      return 'External Webhook';
    }
    return '';
  }

  static getEnumFromString(type) {
    switch (type) {
      case 'Admin Portal':
        return AppType.Admin;
      case 'Alumni App':
        return AppType.Alumni;
      case 'Micro Service':
        return AppType.MicroService;
      case 'External Webhook':
        return AppType.ExternalWebhook;
      default:
        return '';
    }
  }
};

AppType.Alumni = 0;
AppType.Admin = 1;
AppType.MicroService = 2;
AppType.ExternalWebhook = 3;

module.exports = AppType;
