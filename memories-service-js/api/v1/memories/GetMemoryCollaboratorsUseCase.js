const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { MemoryCollaborator } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const {
  mapMemoryCollaboratorResponseData,
} = require('../../../core/memoryUtils');
const { callUserService } = require('../../../core/serviceCallUtils');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const { envData } = require('../../../config/config');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;
module.exports = class GetMemoryCollaboratorsUseCase extends BaseUseCase {
  constructor(request, response, memoryCollaborator) {
    super(request, response);
    this.memoryCollaborator = memoryCollaborator;
    this.logger = this.logger.getContext('', {
      file: 'GetMemoryCollaboratorsUseCase.js',
    });
  }

  validate() {
    const { memoryID } = this.request.params;
    const mID = memoryID;
    if (!mID || typeof mID !== 'string') {
      throw new HttpError(400, this.request.t('MEMORY_ID_REQUIRED'));
    }
  }

  async buildMemoryCollaboratorData(collaborators) {
    const getUserEndPoint = '/v1/users/userbyid/';
    try {
      const headers = {
        username: INTERNAL_CALL_USERNAME,
        password: INTERNAL_CALL_PASSWORD,
        apptype: AppType.MicroService,
        platform: Platform.Other,
      };
      const collaboratorsUserIDs = collaborators
        .map((item) => item.user_id)
        .toString();

      const memoryCollaboratorsUserObj = await callUserService({
        endPoint: `${getUserEndPoint}${collaboratorsUserIDs}`,
        headers,
      });
      if (Array.isArray(memoryCollaboratorsUserObj.data)) {
        const memoryCollaboratorsUserObjects = memoryCollaboratorsUserObj.data;
        const collaboratorsNew = collaborators.map((item) => {
          const userObj = item;
          const userdata = memoryCollaboratorsUserObjects.filter(
            (user) => item.user_id === user.userID
          );
          const [userDataObj] = userdata;
          userObj.user = userDataObj;
          return userObj;
        });
        return collaboratorsNew;
      }
      return memoryCollaboratorsUserObj.data;
    } catch (error) {
      this.logger.error(
        'Error occurred in buildMemoryCollaboratorData during User Service call ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { status } = this.request.query;
    const { memoryID } = this.request.params;
    const { headers } = this.request;
    const loggedInUser = this.request.user;
    this.validate();
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    try {
      let msgCode;
      const predicate = {
        where: {
          memory_id: +memoryID,
        },
        raw: true,
      };
      if (status) {
        predicate.where.action_status = +status;
      }
      const getdMemoryCollaboratorsData = await this.memoryCollaborator.findAll(
        predicate
      );
      this.logger.info(
        `Get Memory Collaborators data :: ${JSON.stringify(
          getdMemoryCollaboratorsData
        )}`
      );
      const data = await this.buildMemoryCollaboratorData(
        getdMemoryCollaboratorsData
      );
      if (getdMemoryCollaboratorsData && getdMemoryCollaboratorsData.length) {
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }

      const collaborators = mapMemoryCollaboratorResponseData(data);

      return {
        data: collaborators,
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetMemoryCollaboratorsUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetMemoryCollaboratorsUseCase(
      request,
      response,
      MemoryCollaborator
    );
    return useCase;
  }
};
