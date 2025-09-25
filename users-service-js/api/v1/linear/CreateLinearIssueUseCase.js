const { LinearClient } = require('@linear/sdk');

const BaseUseCase = require('../../BaseUseCase');
const { envData } = require('../../../config/config');
const { generateIssueDesc } = require('../../../core/linearUtils');

const { LINEAR_API_KEY } = envData;
class CreateLinearIssueUseCase extends BaseUseCase {
  constructor(request, response) {
    super(request, response);
    this.request = request;
    this.response = response;
    this.logger = this.logger.getContext('', {
      file: 'CreateLinearIssueUseCase.js',
    });
  }

  getDefaultResponse() {
    const defaultResponse = {
      success: false,
      query: this.request.query,
      message: '',
      error: null,
    };
    return defaultResponse;
  }

  async createBookOrder(bookOrderPayloadSchema) {
    const descriptionData = generateIssueDesc(bookOrderPayloadSchema);
    const linearClient = new LinearClient({
      apiKey: LINEAR_API_KEY,
    });
    const defaultResponse = this.getDefaultResponse();
    const res = await linearClient
      .createIssue({
        teamId: 'e9d55110-f42b-4aaa-884b-f22c072f7d0b',
        templateId: '5969958f-94d7-4515-b996-8613da26695a',
        title: `${
          this.request.body.recipient?.name ?? this.request.body.sender.name
        } Book Order`,
        descriptionData,
        stateId: 'a9e399cf-0faa-4332-bfa9-b5738eb05279',
        // assigneeId: body.member,
      })
      .catch((error) => {
        this.logger.error(`Unable to create linear issue for book order`);
        this.logger.error(error.stack);
        return {
          success: false,
          error,
        };
      });

    if (!res.success) {
      defaultResponse.message = 'Something went wrong.';
      defaultResponse.success = false;
      defaultResponse.error = res.error;
    } else {
      defaultResponse.success = true;
      defaultResponse.message = 'Your feedback is stored';
    }

    return defaultResponse;
  }

  async createDefaultIssue() {
    const defaultResponse = this.getDefaultResponse();

    const includeGSheetTemplate =
      this.request.body.includeGSheetTemplate === true ||
      (this.request.body.includeGSheetTemplate === undefined &&
        this.request.body.team === 'fbaa6204-9bc5-4c39-8c71-4ad28adf3e08');

    const desc = `${this.request.body.description}\n\n${
      includeGSheetTemplate
        ? '[Last Email: — ]\n[Status: Needs Response]\n[Email Thread: — ]'
        : ''
    }`;

    const linearClient = new LinearClient({
      apiKey: LINEAR_API_KEY,
    });

    const res = await linearClient
      .createIssue({
        title: `[${this.request.body.source}] [${this.request.body.email}] ${this.request.body.title}`,
        description: desc,
        teamId: this.request.body.team,
        // stateId: getStateId(),
        assigneeId: this.request.body.member,
        labelIds: [
          ...('labels' in this.request.body ? this.request.body.labels : []),
          ...(includeGSheetTemplate
            ? ['c4540902-6f2e-428c-9b99-fe5768cb3e2c']
            : []),
        ],
      })
      .catch((error) => {
        this.logger.error('Unable to create default linear issue');
        this.logger.error(error.stack);
        return {
          success: false,
          error,
        };
      });

    if (res.success) {
      defaultResponse.success = true;
      defaultResponse.message = 'Your feedback is stored.';
    } else {
      defaultResponse.message = 'Something went wrong.';
      defaultResponse.success = false;
      defaultResponse.error = res.error;
    }

    return defaultResponse;
  }

  async execute() {
    let data;
    try {
      if (this.request.body.email) {
        data = await this.createDefaultIssue();
      } else {
        // create a book order
        data = await this.createBookOrder(this.request.body);
      }
      if (data.success) {
        return {
          data,
          msgCode: 'LINEAR_ISSUE_CREATED',
        };
      }

      throw data.error;
    } catch (error) {
      this.logger.error(`Error in creating linear issue`);
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    return new CreateLinearIssueUseCase(request, response);
  }
}

module.exports = CreateLinearIssueUseCase;
