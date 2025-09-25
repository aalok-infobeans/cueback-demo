const contextLogger = require('../../core/logger');
const DailyMailService = require('../../services/cronServices/DailyMailService');

const logger = contextLogger.getContext('', {
  file: 'RunCronUseCase.js',
});
module.exports = class RunCronUseCase {
  constructor(request, response) {
    this.request = request;
    this.response = response;
    this.logger = logger;
  }

  async execute() {
    const { cronName } = this.request.params;
    let service = null;
    let serviceResponse = null;
    switch (cronName) {
      case 'daily-mail':
        service = DailyMailService.create();
        serviceResponse = await service.execute();
        this.response.send(serviceResponse);
        break;
      default:
        this.response.send(
          `Invalid Cron Name: Current supported cron names are: 'daily-mail'`
        );
        break;
    }
  }

  static create(request, response) {
    return new RunCronUseCase(request, response);
  }
};
