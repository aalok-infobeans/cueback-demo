const LanguageType = class {
  static getList() {
    return [LanguageType.English, LanguageType.Japanese, LanguageType.Spanish];
  }
};
LanguageType.English = 0;
LanguageType.Japanese = 1;
LanguageType.Spanish = 2;

module.exports = LanguageType;
