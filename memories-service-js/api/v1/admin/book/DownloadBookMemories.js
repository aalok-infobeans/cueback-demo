/* eslint-disable no-useless-escape */
/* eslint-disable no-await-in-loop */
/* eslint-disable security/detect-child-process */
const HttpError = require('standard-http-error');
const { fork } = require('child_process');
const path = require('path');
const moment = require('moment');

const BaseUseCase = require('../../../BaseUseCase');
const EmailService = require('../../../../services/email/SendgridEmailByDynamicTemplate');
const {
  Memory,
  MemoryBookMapper,
  MemoryIntoCollection,
  Collection,
  Comment,
  Reply,
} = require('../../../../models');
const {
  mapBookMemoryDataList,
  mapMemoryIDs,
  mapmemoryIntoCollectionRes,
} = require('../../../../core/bookUtils');

const { envData } = require('../../../../config/config');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const { getCachedData } = require('../../../../core/redisUtils');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');
const { callUserService } = require('../../../../core/serviceCallUtils');

const { CACHE_PREFIX, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;
const redisKeyForUser = `${CACHE_PREFIX}-Users`;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

const getUserEndPoint = '/v1/users/';

module.exports = class DownloadBookMemories extends BaseUseCase {
  constructor(
    request,
    response,
    memorybookmapper,
    memory,
    comment,
    emailService
  ) {
    super(request, response);
    this.memory = memory;
    this.memorybookmapper = memorybookmapper;
    this.comment = comment;
    this.emailService = emailService;
    this.logger = this.logger.getContext('', {
      file: 'DownloadBookMemories.js',
    });
  }

  filterUserObjectData(usersData) {
    const filterData = usersData.map((item) => ({
      name: item.name,
      userID: item.userID,
      email: item.email,
    }));
    return filterData;
  }

  async getUserObject(userID, headers) {
    // get author user object from cache
    const authorObject = await getCachedData(`${redisKeyForUser}-${userID}`);
    if (authorObject && authorObject.data.length) {
      const filterAuthorObj = this.filterUserObjectData(authorObject.data);
      return filterAuthorObj;
    }
    const userObject = await callUserService({
      endPoint: `${getUserEndPoint}`,
      headers: { ...headers, userid: userID },
    });
    const filterAuthorObj = this.filterUserObjectData(userObject.data);
    return filterAuthorObj;
  }

  async mapCommentAndReply(responseData, newHeaders) {
    const memoryCollectionObject = await Promise.all(
      responseData.map(async (item) => ({
        user: await this.getUserObject(item.user_id, newHeaders),
        commentText: item.comment_text,
        reply: await Promise.all(
          item.Replies.map(async (reply) => ({
            replyText: reply.reply_text,
            replyUser: await this.getUserObject(reply.user_id, newHeaders),
          }))
        ),
      }))
    );
    return memoryCollectionObject;
  }

  getUserFullName(user) {
    const [userDetails] = user;
    const authorName = `${userDetails.name.first} ${userDetails.name.last}`;
    return authorName;
  }

  async getMemoryList(predicate) {
    try {
      let response = await this.memorybookmapper.findAll({
        ...predicate,
        distinct: true,
        attributes: ['memory_id'],
        raw: true,
      });
      response = mapMemoryIDs(response);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in getMemoryList ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async collectionAndCommentReplyData(memoryIDs, newHeaders) {
    try {
      let bookMemoryData = [];
      const memories = await this.memory.findAll({
        where: { id: memoryIDs },
        include: [
          {
            model: MemoryIntoCollection,
            attributes: ['collection_id', 'memory_id'],
            include: Collection,
            where: { is_deleted: false },
          },
        ],
        distinct: true,
        attributes: [
          'id',
          'subject',
          'description',
          'owner_id',
          'date',
          'location',
        ],
      });

      for (let i = 0; i < memories.length; i += 1) {
        const memory = memories[i];
        const { MemoryIntoCollections, id } = memory;
        const commentandReply = await this.comment.findAll({
          where: { memory_id: id },
          include: [
            {
              model: Reply,
              attributes: ['id', 'reply_text', 'user_id'],
            },
          ],
          attributes: ['id', 'comment_text', 'user_id'],
        });
        if (MemoryIntoCollections && MemoryIntoCollections.length) {
          const MemoryIntoCollectionsObj = mapmemoryIntoCollectionRes(
            MemoryIntoCollections
          );

          memory.MemoryIntoCollections = MemoryIntoCollectionsObj;
        }
        memory.commentandReply = [];
        if (commentandReply && commentandReply.length) {
          const commentandReplyObj = await this.mapCommentAndReply(
            commentandReply,
            newHeaders
          );

          memory.commentandReply = commentandReplyObj;
        }
        bookMemoryData.push(memory);
      }
      bookMemoryData = mapBookMemoryDataList(bookMemoryData);
      return bookMemoryData;
    } catch (error) {
      this.logger.error('Error occurred in collectionAndCommentReplyData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { bookID } = this.request.params;
    const { headers } = this.request;

    // commented below code for automated email send to kelly
    // const loggedInUser = this.request.user;

    // await this.authorize(
    //   [Role.Superadmin, Role.Supervisor],
    //   loggedInUser,
    //   headers
    // );

    const decodeBookID = decodeHashIDToSequenceID(bookID);
    const [decodedBookID] = decodeBookID;
    const userID = headers.userid;

    const predicate = {
      where: {
        book_id: decodedBookID,
      },
    };

    try {
      headersObj.userid = userID;
      const newHeaders = headersObj;
      const memoryIDs = await this.getMemoryList(predicate);
      const bookMemoryData = await this.collectionAndCommentReplyData(
        memoryIDs,
        newHeaders
      );

      if (memoryIDs.length === 0) {
        throw new HttpError(400, this.request.t('NO_DATA_FOUND'));
      }

      const ownerID = bookMemoryData.map((memory) => memory.ownerID);
      const user = await this.getUserObject(ownerID[0], newHeaders);
      const [userDetails] = user;
      const authorName = `${userDetails.name.first} ${userDetails.name.last}`;
      const authorEmail = userDetails.email;
      const folderName = `${userDetails.userID}-${userDetails.name.first}-${
        userDetails.name.last
      }-${moment().format('yyyy-MM-DD-HH-mm-ss')}`;

      // Send response immediately - before any file processing
      const responseData = {
        data: {
          zipfolderName: `${folderName}.zip`,
          status: 'processing',
          message:
            'Book download request received. Processing RTF files, images, and email in background.',
        },
        msgCode: 'DOWNLOAD_PROCESSING',
      };

      // Start background processing using child process fork
      const workerData = {
        bookMemoryData,
        folderName,
        authorName,
        authorEmail,
        envData,
        __dirname,
      };

      const workerPath = path.join(__dirname, 'ZipAndSendBookSubmission.js');
      const childProcess = fork(workerPath);

      childProcess.send(workerData);

      childProcess.on('message', (message) => {
        this.logger.info('Background worker message:', message);
      });

      childProcess.on('error', (error) => {
        this.logger.error('Background worker error:', error);
      });

      childProcess.on('exit', (code) => {
        this.logger.info(`Background worker exited with code ${code}`);
      });

      return responseData;
    } catch (error) {
      this.logger.error('Error occurred in DownloadBookMemories ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DownloadBookMemories(
      request,
      response,
      MemoryBookMapper,
      Memory,
      Comment,
      new EmailService()
    );
    return useCase;
  }
};
