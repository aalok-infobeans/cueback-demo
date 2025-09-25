/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const memorydb = require('../models/memorymodels');
const userdb = require('../models/usermodels');
const { envData } = require('../config/config');

const { DB_MEMORY_SERVICE_NAME, DB_USER_SERVICE_NAME } = envData;

const getAllMemoriesByUserID = async (userID) => {
  const results = await memorydb.sequelize.query(
    `SELECT Memory.id, Memory.subject AS title, Memory.description AS content, Memory.owner_id AS ownerID
FROM memory AS Memory LEFT OUTER JOIN memory_collaborator AS MemoryCollaborators ON Memory.id = MemoryCollaborators.memory_id 
LEFT OUTER JOIN comment AS Comment ON Memory.id = Comment.memory_id 
WHERE (Memory.owner_id = '${userID}' OR (MemoryCollaborators.user_id = '${userID}' AND MemoryCollaborators.join_status = true)) AND Memory.is_deleted = false AND Memory.status = 1 and Comment.is_deleted = false GROUP BY Memory.id  order by MAX(Comment.updated_at) desc;`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getAllReplies = async (userID) => {
  const results = await memorydb.sequelize.query(
    `SELECT m.id, m.subject AS title, m.description AS content, m.owner_id AS ownerID, c.id as commentID, c.memory_id as memoryID, c.comment_text as commentText, c.user_id as cuserID, r.id as replyID,  r.reply_text as replyText, r.user_id as ruserID
FROM memory AS m RIGHT JOIN comment AS c ON m.id = c.memory_id RIGHT JOIN reply AS r ON c.id = r.comment_id WHERE 
c.user_id = '${userID}' AND r.user_id != '${userID}' AND DATE(r.updated_at) = CURDATE() - INTERVAL 1 DAY ORDER BY r.updated_at DESC;`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getWordsWroteCount = async (userID) => {
  const memoryWords = await memorydb.sequelize.query(
    `SELECT
    SUM(LENGTH(description) - LENGTH(REPLACE(description, ' ', '')) + 1) AS total_word_count FROM memory WHERE owner_id = '${userID}'  GROUP BY
    owner_id;`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  const commentWords = await memorydb.sequelize.query(
    `SELECT
    SUM(LENGTH(comment_text) - LENGTH(REPLACE(comment_text, ' ', '')) + 1) AS total_comment_word_count FROM comment WHERE user_id = '${userID}'  GROUP BY
    user_id;`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );

  const memoryWordCount = memoryWords.length
    ? +memoryWords[0].total_word_count
    : 0;
  const commentWordCount = commentWords.length
    ? +commentWords[0].total_comment_word_count
    : 0;
  return memoryWordCount + commentWordCount;
};

const getMemoryAndMindPopsCount = async (userID) => {
  const results = await memorydb.sequelize.query(
    `SELECT 
    SUM(count) AS total_count
FROM
    (SELECT 
        COUNT(*) AS count
    FROM
        memory
    WHERE
        status IN (1 , 2)
            AND owner_id = '${userID}'
             UNION SELECT 
        COUNT(*) AS count
    FROM
        mindpop
    WHERE
        user_id = '${userID}'
            ) AS subquery;`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getAnsweredPromptsCount = async (userID) => {
  const results = await memorydb.sequelize.query(
    `SELECT 
    COUNT(*) AS promptCount
FROM
    memory
WHERE
    prompt_id IS NOT NULL 
        AND owner_id = '${userID}';`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getPhotosCount = async (userID) => {
  // we don't have images for mindpop so not adding here in query
  const results = await memorydb.sequelize.query(
    `SELECT 
    SUM((CHAR_LENGTH(description) - CHAR_LENGTH(REPLACE(description,
                '"type":"image"',
                ''))) / LENGTH('"type":"image"')) AS photo_count
FROM
    memory
WHERE
    description IS NOT NULL 
        AND owner_id = '${userID}';`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};
const getTopPublishedMemoryByWordCount = async (userID) => {
  const results = await memorydb.sequelize.query(
    `SELECT 
    LENGTH(description) - LENGTH(REPLACE(description, ' ', '')) + 1 AS wordCount,
    subject as title, description as content
FROM
    memory
WHERE
    owner_id = '${userID}'
        AND status = 1
ORDER BY LENGTH(description) - LENGTH(REPLACE(description, ' ', '')) + 1 DESC
LIMIT 1;
`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};
// const getTopPublishedMemoryByInteraction = async (memoryIDs) => {
//   const results = await memorydb.sequelize.query(
//     `select memory_id, count(memory_id) as views from memory_view where memory_id in (${memoryIDs}) AND YEAR(created_at) = 2023 group by memory_id  order by views desc limit 1;`,
//     { type: memorydb.sequelize.QueryTypes.SELECT }
//   );
//   return results;
// };
const getTopPublishedMemoryByInteraction = async (userID) => {
  const results = await memorydb.sequelize.query(
    `SELECT m.id, m.subject As title, m.description As content, 
       COUNT(DISTINCT c.id) AS comment_count,
       COUNT(DISTINCT r.id) AS reply_count,
       COUNT(DISTINCT ra.id) AS reaction_count,
       COUNT(DISTINCT v.id) AS view_count 
       FROM memory m
LEFT JOIN comment c ON m.id = c.memory_id
LEFT JOIN reply r ON c.id = r.comment_id
LEFT JOIN reaction ra ON m.id = ra.memory_id
LEFT JOIN memory_view v ON m.id = v.memory_id
WHERE m.owner_id = '${userID}' AND m.status = 1
GROUP BY m.id
ORDER BY (comment_count + reply_count + reaction_count + view_count) DESC
LIMIT 1;`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getSharedMemoryIDs = async (userID) => {
  const results = await memorydb.sequelize.query(
    `SELECT id FROM memory WHERE owner_id = '${userID}' AND whocansee in (2,3,4,5) AND status = 1`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getCommentIDByMemoryIDs = async (memoryIDs) => {
  const results = await memorydb.sequelize.query(
    `select id from comment where memory_id in (${memoryIDs});`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getReplyIDByCommentIDs = async (commentIDs) => {
  const results = await memorydb.sequelize.query(
    `select id from reply where comment_id in (${commentIDs});`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getMemoryView = async (memoryIDs) => {
  const results = await memorydb.sequelize.query(
    `select count(*) as count from memory_view where memory_id in (${memoryIDs});`,
    { type: memorydb.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getViewsLikesCommentsCount = async (userID) => {
  let memoryIDs = [];
  let commentIDs = [];
  let replyIDs = [];
  let viewsCounts = { count: 0 };
  memoryIDs = await getSharedMemoryIDs(userID);
  memoryIDs = memoryIDs.map((item) => item.id);
  if (memoryIDs && memoryIDs.length) {
    commentIDs = await getCommentIDByMemoryIDs(memoryIDs);
    commentIDs = commentIDs.map((item) => item.id);
    const viewsCount = await getMemoryView(memoryIDs);
    [viewsCounts] = viewsCount;
  }

  if (commentIDs && commentIDs.length) {
    replyIDs = await getReplyIDByCommentIDs(commentIDs);
    replyIDs = replyIDs.map((item) => item.id);
  }

  let totolCount =
    memoryIDs.length + commentIDs.length + replyIDs.length + viewsCounts.count;

  memoryIDs = memoryIDs && memoryIDs.length ? memoryIDs : 0;
  commentIDs = commentIDs && commentIDs.length ? commentIDs : 0;
  replyIDs = replyIDs && replyIDs.length ? replyIDs : 0;

  const interactionsCount = await memorydb.sequelize.query(
    `select count(*) as count from reaction where (memory_id in (${
      memoryIDs || 0
    }) OR comment_id in (${commentIDs || 0}) OR reply_id in (${
      replyIDs || 0
    }));`,
    {
      type: memorydb.sequelize.QueryTypes.SELECT,
    }
  );
  const [interactionsCounts] = interactionsCount;
  totolCount += interactionsCounts.count;
  return totolCount;
};

const userHasPublicSharedMemory = async (userID) => {
  let memoryIDs = await getSharedMemoryIDs(userID);
  memoryIDs = memoryIDs.map((item) => item.id);
  return memoryIDs;
};

const getNonMigratedUsersCreated24HoursAgo = async (
  twentyFourHoursAgo,
  twentyFourHoursAndFiveMinutesAgo
) => {
  const results = await userdb.sequelize.query(
    `SELECT cognito_uid as cognitoUid, created_at as createdAt, first_name as firstName, primary_email as primaryEmail 
     FROM user 
     WHERE is_24hr_no_memory_survey_sent = false
     AND is_msm_user = false
     AND created_at BETWEEN :start AND :end`,
    {
      replacements: {
        start: twentyFourHoursAndFiveMinutesAgo,
        end: twentyFourHoursAgo,
      },
      type: userdb.sequelize.QueryTypes.SELECT,
    }
  );
  return results;
};

const getFirstMemoryWithinTheTimeWindow = async (
  windowStartTime,
  windowEndTime,
  ownerID
) => {
  const results = await memorydb.sequelize.query(
    `SELECT subject as title, description as content 
     FROM memory 
     WHERE owner_id = :ownerID 
     AND created_at BETWEEN :startTime AND :endTime
     ORDER BY created_at ASC 
     LIMIT 1`,
    {
      replacements: {
        ownerID,
        startTime: windowStartTime,
        endTime: windowEndTime,
      },
      type: memorydb.sequelize.QueryTypes.SELECT,
    }
  );
  return results;
};

// gets a memory created within the last five minutes
// makes sure that this memory is the first memory and no other memory with creation time less than this memory exists
// makes sure that the user associated with this memory was created more than 24 hours ago from current time.
const getMemoryCreatedWithinLastFiveMinutes = async (fiveMinutesAgo) => {
  const memoryTable = `${DB_MEMORY_SERVICE_NAME}.memory`;
  const userTable = `${DB_USER_SERVICE_NAME}.user`;
  const results = await memorydb.sequelize.query(
    `
    SELECT m.subject as title, m.description as content, m.owner_id as cognitoUid, m.created_at as createdAt, u.primary_email as primaryEmail
    FROM ${memoryTable} m
    JOIN ${userTable} u ON m.owner_id = u.cognito_uid
    WHERE u.is_first_memory_survey_sent = false 
    AND m.created_at > :fiveMinutesAgo   
    AND u.created_at < DATE_SUB(m.created_at, INTERVAL 24 HOUR)
    AND NOT EXISTS (
      SELECT 1 FROM ${memoryTable} m2
      WHERE m2.owner_id = m.owner_id AND m2.created_at < m.created_at
    )`,
    {
      replacements: { fiveMinutesAgo, memoryTable, userTable },
      type: memorydb.sequelize.QueryTypes.SELECT,
    }
  );

  return results;
};

const updateUnsubscribeUserConfigData = async (reqData) => {
  const { key, value, userID } = reqData;
  await userdb.sequelize.query(
    `UPDATE user SET config = json_set(config, '$.${key}', '${value}') WHERE cognito_uid= '${userID}';`
  );
};

const updateUnsubscribeUserConfigForBooleanData = async (reqData) => {
  const { key, value, userID } = reqData;
  await userdb.sequelize.query(
    `UPDATE user SET config = json_set(config, '$.${key}', ${value}) WHERE cognito_uid = '${userID}';`
  );
};

const getNonMigratedUsersCreated72HoursAgoWithNoMemoriesYet = async (
  windowStartTime,
  windowEndTime
) => {
  const memoryTable = `${DB_MEMORY_SERVICE_NAME}.memory`;
  const userTable = `${DB_USER_SERVICE_NAME}.user`;

  // Query to select users who meet the criteria
  // users have no memories
  // users are not migrated
  // users have received 24 hour mark mail
  // users have not received first memory mail
  // users have not received 72 hour mark mail
  const results = await memorydb.sequelize.query(
    `
    SELECT u.cognito_uid as cognitoUid, u.created_at as createdAt, u.first_name as firstName, u.primary_email as primaryEmail 
    FROM ${userTable} u
    LEFT JOIN ${memoryTable} m ON u.cognito_uid = m.owner_id
    WHERE m.owner_id IS NULL  
    AND u.created_at BETWEEN :windowStartTime AND :windowEndTime  
    AND u.is_msm_user = 0  
    AND u.is_24hr_no_memory_survey_sent = 1  
    AND u.is_first_memory_survey_sent = 0  
    AND u.is_72hr_no_memory_survey_sent = 0  
    GROUP BY u.cognito_uid  
    `,
    {
      replacements: { windowStartTime, windowEndTime },
      type: memorydb.sequelize.QueryTypes.SELECT,
    }
  );

  return results;
};

const getUsersWithMoreThanOneMemory = async () => {
  const memoryTable = `${DB_MEMORY_SERVICE_NAME}.memory`;
  const userTable = `${DB_USER_SERVICE_NAME}.user`;
  const query = `
    SELECT u.primary_email, u.created_at, COUNT(m.id) as num_memories, MIN(m.created_at) as first_memory_created_at
    FROM ${userTable} u
    LEFT JOIN ${memoryTable} m ON u.cognito_uid = m.owner_id
    WHERE u.created_at > '2023-12-31 00:00:00'
    GROUP BY u.primary_email, u.created_at
    HAVING COUNT(m.id) > 1
    ORDER BY COUNT(m.id) DESC;
  `;

  const results = await memorydb.sequelize.query(query, {
    type: memorydb.sequelize.QueryTypes.SELECT,
  });
  return results;
};

const getUserCountsByStatusAndProvider = async (date) => {
  const userTable = `${DB_USER_SERVICE_NAME}.user`;
  const query = `
    SELECT COUNT(*) as count, status, provider_name
    FROM ${userTable}
    WHERE created_at > '${date}'
    GROUP BY status, provider_name;
  `;

  const results = await memorydb.sequelize.query(query, {
    type: memorydb.sequelize.QueryTypes.SELECT,
  });
  return results;
};

const getLoginCountsByUserType = async (date) => {
  const userTable = `${DB_USER_SERVICE_NAME}.user`;
  const query = `
    SELECT COUNT(*) as count, is_msm_user
    FROM ${userTable}
    WHERE last_active_time > '${date}'
    GROUP BY is_msm_user;
  `;

  const results = await memorydb.sequelize.query(query, {
    type: memorydb.sequelize.QueryTypes.SELECT,
  });
  return results;
};

const getSuccessfulLoginCountsByProvider = async () => {
  const userTable = `${DB_USER_SERVICE_NAME}.user`;
  const query = `
    SELECT COUNT(*) as count, provider_name
    FROM ${userTable}
    WHERE last_active_time IS NOT NULL AND is_msm_user = 1
    GROUP BY provider_name;
  `;

  const results = await memorydb.sequelize.query(query, {
    type: memorydb.sequelize.QueryTypes.SELECT,
  });
  return results;
};

module.exports = {
  getAllMemoriesByUserID,
  getAllReplies,
  getWordsWroteCount,
  getMemoryAndMindPopsCount,
  getAnsweredPromptsCount,
  getViewsLikesCommentsCount,
  getPhotosCount,
  getTopPublishedMemoryByWordCount,
  getTopPublishedMemoryByInteraction,
  userHasPublicSharedMemory,
  getNonMigratedUsersCreated24HoursAgo,
  getFirstMemoryWithinTheTimeWindow,
  getMemoryCreatedWithinLastFiveMinutes,
  getNonMigratedUsersCreated72HoursAgoWithNoMemoriesYet,
  updateUnsubscribeUserConfigData,
  updateUnsubscribeUserConfigForBooleanData,
  getUsersWithMoreThanOneMemory,
  getUserCountsByStatusAndProvider,
  getLoginCountsByUserType,
  getSuccessfulLoginCountsByProvider,
};
