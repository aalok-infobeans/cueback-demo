const pjson = require('../../package.json');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'GetVersionUseCase.js',
});

module.exports = class GetVersionUseCase {
  constructor(request, response) {
    this.request = request;
    this.response = response;
  }

  async execute() {
    try {
      const { version } = pjson;

      // for future use
      //   const responseJson = {
      //     buttons: {
      //       primary: {
      //         text: 'example text',
      //         to: 'example to',
      //       },
      //       secondary: {
      //         text: 'example text',
      //         to: 'example to',
      //       },
      //       title: 'Title',
      //       subTitle: 'subtitle',
      //       body: 'string',
      //       version: 'String',
      //     },
      //   };

      // Use these to bump the version up
      // npm version major
      // npm version minor
      // npm version patch
      this.response.status(200).json({ version });
    } catch (error) {
      logger.error(`Error occured in getting version: ${error.message}`);
      logger.error(error.stack);
      this.response.status(500).json({ error: 'Something went wrong' });
    }
  }

  static create(request, response) {
    const useCase = new GetVersionUseCase(request, response);
    return useCase;
  }
};
