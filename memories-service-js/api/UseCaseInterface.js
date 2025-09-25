module.exports = class UserCaseInterface {
  constructor() {
    if (this.validate === undefined) {
      throw new TypeError('Concrete UseCaseInterface must implement -validate');
    }
    if (this.execute === undefined) {
      throw new TypeError('Concrete UseCaseInterface must implement -execute');
    }
  }
};
