const Platform = class {
  static getList() {
    return [Platform.Andriod, Platform.iOS, Platform.Web, Platform.Other];
  }
};
Platform.Andriod = 0;
Platform.iOS = 1;
Platform.Web = 2;
Platform.Other = 3;

module.exports = Platform;
