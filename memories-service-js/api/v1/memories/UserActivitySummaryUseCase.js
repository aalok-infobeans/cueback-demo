/* eslint-disable no-return-assign, no-restricted-syntax, no-await-in-loop, no-unused-vars, no-param-reassign */
const HttpError = require('standard-http-error');
const { Comment, Reply, Reaction, Mindpop } = require('../../../models');
const BaseUseCase = require('../../BaseUseCase');
const { sequelize } = require('../../../models');
const AppType = require('../../../common/enumerations/AppType');
const {
  getImageUrlsFromMemoryContent,
  extractParagraph,
} = require('../../../core/memoryUtils');

// this endpoint will return the count of comment, reply, reaction and mindpop for the userIds
module.exports = class UserActivitySummaryUseCase extends BaseUseCase {
  constructor(request, response, comment, reply, reaction, mindpop) {
    super(request, response);
    this.comment = comment;
    this.reply = reply;
    this.reaction = reaction;
    this.mindpop = mindpop;
    this.logger = this.logger.getContext('', {
      file: 'UserActivitySummaryUseCase.js',
    });
  }

  async getActivityStats(userIds) {
    const query = `
          SELECT 
          user_activities.user_id,
          memories.id AS memory_id,
          memories.subject,
          memories.description,
          memories.date,
          user_activities.activity_type
      FROM (
          SELECT comment.user_id, comment.memory_id, 'commented' AS activity_type FROM comment WHERE comment.user_id IN (:userIds) AND comment.is_deleted = 0
          UNION
          SELECT reply.user_id, comment.memory_id, 'replied' AS activity_type FROM reply JOIN comment AS comment ON reply.comment_id = comment.id WHERE reply.user_id IN (:userIds) AND reply.is_deleted = 0
          UNION
          SELECT reaction.user_id, reaction.memory_id, 'reacted' AS activity_type FROM reaction WHERE reaction.user_id IN (:userIds) AND reaction.is_deleted = 0
      ) AS user_activities
      JOIN memory AS memories ON user_activities.memory_id = memories.id
    `;

    const results = await sequelize.query(query, {
      replacements: { userIds },
      type: sequelize.QueryTypes.SELECT,
    });

    for (const result of results) {
      result.images = await getImageUrlsFromMemoryContent(result.description);
      result.preview = await extractParagraph(result.description);
    }

    return results;
  }

  async execute() {
    try {
      const { headers } = this.request;
      if (headers.apptype != AppType.MicroService) {
        throw new HttpError(401, this.request.t('UNAUTHORIZED'));
      }

      const { userIds } = this.request.body;
      if (!userIds || !userIds.length) {
        throw new HttpError(400, this.request.t('INVALID_USER_IDS'));
      }

      const activityStats = await this.getActivityStats(userIds);
      const map = {};

      activityStats.forEach((item) => {
        if (!map[item.user_id]) {
          // If the user_id doesn't exist in the map, create a new entry
          map[item.user_id] = {};
        }

        if (!map[item.user_id][item.activity_type]) {
          // If the activity_type for this user_id doesn't exist, create a new array
          map[item.user_id][item.activity_type] = [];
        }

        // Add the memory (item) to the array for this activity_type
        map[item.user_id][item.activity_type].push(item);
      });

      return { data: map || {}, msgCode: 'DATA_SUCCESS' };
    } catch (error) {
      this.logger.error(
        `Error occured in the execute of UserActivitySummaryUseCase :: ${error.message}`
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    return new UserActivitySummaryUseCase(
      request,
      response,
      Comment,
      Reply,
      Reaction,
      Mindpop
    );
  }
};
