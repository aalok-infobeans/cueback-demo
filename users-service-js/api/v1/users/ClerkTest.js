module.exports = class ClerkTestUseCase {
  constructor(request, response) {
    this.request = request;
    this.response = response;
  }

  async execute() {
    const { request } = this;

    try {
      return this.response.status(200).send({
        code: 'OK',
        message: request.auth,
      });
    } catch (error) {
      return this.response.status(500).send({
        code: 'INTERNAL_SERVER_ERROR',
        message: error.message,
      });
    }
  }

  static create(request, response) {
    const useCase = new ClerkTestUseCase(request, response);
    return useCase;
  }
};
