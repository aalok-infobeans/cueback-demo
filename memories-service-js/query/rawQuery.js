const db = require('../models');
const FilterType = require('../common/enumerations/FilterType');

const getAllRecentMemoryIDs = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT DISTINCT Memory.id, Memory.${reqData.orderMemoryBy} FROM memory as Memory LEFT OUTER JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id where (Memory.owner_id = '${reqData.userID}'  OR MemoryShare.user_id='${reqData.userID}' OR Memory.whocansee= '${reqData.whoCanSee}') AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${reqData.status}' ORDER BY Memory.${reqData.orderMemoryBy} DESC;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getMemoryDetails = async (collectionID, userID, isDeleted) => {
  const results = await db.sequelize.query(
    `SELECT m.subject,m.description,mc.memory_id FROM memory as m LEFT OUTER JOIN memory_collection as mc ON m.id = mc.memory_id LEFT OUTER JOIN memory_collaborator as mcc ON m.id = mcc.memory_id AND mcc.join_status=${true} WHERE mc.collection_id = '${collectionID}' AND (m.owner_id = '${userID}' OR (mcc.user_id='${userID}' AND mcc.join_status=${true})) AND m.is_deleted = ${isDeleted} ORDER BY m.updated_at DESC LIMIT 1;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getMemoryDetailsForRecentlyDeletedCollection = async (
  collectionID,
  userID,
  isDeleted
) => {
  const results = await db.sequelize.query(
    `SELECT m.subject,m.description,mc.memory_id FROM memory as m LEFT OUTER JOIN memory_collection as mc ON m.id = mc.memory_id WHERE mc.collection_id = '${collectionID}' AND m.owner_id = '${userID}' AND m.status = ${4} ORDER BY m.updated_at DESC LIMIT 1;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getMemoryDetailsForUnsortedCollection = async (memoryID) => {
  const results = await db.sequelize.query(
    `SELECT m.subject,m.description,m.id FROM memory as m where m.id = ${memoryID};`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getMemoryDetailsForSharedCollection = async (
  collectionID,
  userID,
  isDeleted
) => {
  const status = 1;
  const results = await db.sequelize.query(
    `SELECT m.subject,m.description,mc.memory_id FROM memory as m LEFT OUTER JOIN memory_collection as mc ON m.id = mc.memory_id  WHERE mc.collection_id = '${collectionID}'  AND m.is_deleted = ${isDeleted} AND m.status = '${status}' ORDER BY mc.updated_at DESC LIMIT 1;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getOnlySharedMemoryIDs = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT DISTINCT Memory.id, Memory.${reqData.orderMemoryBy} FROM memory as Memory LEFT OUTER JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id where (MemoryShare.user_id='${reqData.userID}' OR (Memory.owner_id in (${reqData.friends}) AND Memory.whocansee = 4)) AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${reqData.status}' ORDER BY Memory.${reqData.orderMemoryBy} DESC;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getMemoryIDsWithSharedMemoryIDs = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT DISTINCT Memory.id, Memory.${reqData.orderMemoryBy} FROM memory as Memory LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id where (Memory.owner_id = '${reqData.userID}' OR (Memory.owner_id in (${reqData.friends}) AND Memory.whocansee = 4) OR MemoryShare.user_id='${reqData.userID}') AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${reqData.status}' ORDER BY Memory.${reqData.orderMemoryBy} DESC;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const findAndCountAllMemoryIDs = async (reqData) => {
  let memoryShareUID = '';
  let ownerID = reqData.userID;
  let memoryCollaboratorUID = reqData.userID;
  const friendsIDs = reqData.friends;

  // only pick all the pinned memories which are okay to be displayed today
  const currentTimestamp = new Date()
    .toISOString()
    .replace('T', ' ')
    .split('.')[0]; // Format as YYYY-MM-DD HH:mm:ss

  if (reqData.filterBy === FilterType.MeAndFriends) {
    memoryShareUID = reqData.userID;
    const totalItems = await db.sequelize.query(
      `SELECT count(DISTINCT(Memory.id)) as count FROM memory as Memory LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id where ((Memory.owner_id in (${friendsIDs}) AND Memory.whocansee = 4) OR Memory.owner_id='${ownerID}'  OR MemoryShare.user_id='${memoryShareUID}' ) AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${reqData.status}'`,
      { type: db.sequelize.QueryTypes.SELECT }
    );
    const rows = await db.sequelize.query(
      `SELECT DISTINCT Memory.id, Memory.${reqData.orderMemoryBy} FROM memory as Memory LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id  where ((Memory.owner_id in (${friendsIDs}) AND Memory.whocansee = 4) OR Memory.owner_id='${ownerID}'  OR MemoryShare.user_id='${memoryShareUID}')  AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${reqData.status}' ORDER BY Memory.${reqData.orderMemoryBy} DESC LIMIT ${reqData.limit}  OFFSET ${reqData.offset}`,
      { type: db.sequelize.QueryTypes.SELECT }
    );

    return { count: totalItems[0].count, rows };
  }
  if (reqData.filterBy === FilterType.Friends) {
    memoryShareUID = reqData.userID;
    ownerID = '';
    memoryCollaboratorUID = '';

    const totalItems = await db.sequelize.query(
      `SELECT count(DISTINCT(Memory.id)) as count FROM memory as Memory LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id where ((Memory.owner_id in (${friendsIDs}) AND Memory.whocansee = 4)  OR MemoryShare.user_id='${memoryShareUID}' ) AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${reqData.status}'`,
      { type: db.sequelize.QueryTypes.SELECT }
    );
    const rows = await db.sequelize.query(
      `SELECT DISTINCT Memory.id, Memory.${reqData.orderMemoryBy} FROM memory as Memory LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id  where ((Memory.owner_id in (${friendsIDs}) AND Memory.whocansee = 4)  OR MemoryShare.user_id='${memoryShareUID}')  AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${reqData.status}' ORDER BY Memory.${reqData.orderMemoryBy} DESC LIMIT ${reqData.limit}  OFFSET ${reqData.offset}`,
      { type: db.sequelize.QueryTypes.SELECT }
    );

    return { count: totalItems[0].count, rows };
  }
  if (reqData.filterBy === FilterType.MeAndPublic) {
    memoryShareUID = '';
    const totalItems = await db.sequelize.query(
      `SELECT count(DISTINCT(Memory.id)) as count FROM memory as Memory 
      LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id 
      LEFT JOIN memory_collaborator as MemoryCollaborator ON Memory.id = MemoryCollaborator.memory_id AND MemoryCollaborator.join_status=${true} 
      where (Memory.owner_id = '${ownerID}'  
      OR MemoryShare.user_id='${memoryShareUID}' 
      OR (Memory.whocansee = 4 AND Memory.memory_approve = ${true}) 
      OR  (MemoryCollaborator.user_id='${memoryCollaboratorUID}' 
      AND MemoryCollaborator.join_status=${true} )) 
      AND Memory.is_deleted = '${reqData.isDeleted}' 
      AND Memory.status = '${reqData.status}'
      AND (Memory.pinned_display_start_date IS NULL OR Memory.pinned_display_start_date <= '${currentTimestamp}')`,
      { type: db.sequelize.QueryTypes.SELECT }
    );
    const rows = await db.sequelize.query(
      `SELECT DISTINCT Memory.id, Memory.${
        reqData.orderMemoryBy
      }, Memory.pinned_display_start_date FROM memory as Memory 
      LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id 
      LEFT JOIN memory_collaborator as MemoryCollaborator ON Memory.id = MemoryCollaborator.memory_id AND MemoryCollaborator.join_status=${true} 
      where (Memory.owner_id = '${ownerID}'  
      OR MemoryShare.user_id='${memoryShareUID}' 
      OR (Memory.whocansee = 4 AND Memory.memory_approve = ${true}) 
      OR (MemoryCollaborator.user_id='${memoryCollaboratorUID}' 
      AND MemoryCollaborator.join_status=${true} )) 
      AND Memory.is_deleted = '${reqData.isDeleted}' 
      AND Memory.status = '${reqData.status}' 
      AND (Memory.pinned_display_start_date IS NULL OR Memory.pinned_display_start_date <= '${currentTimestamp}')
      ORDER BY COALESCE( Memory.pinned_display_start_date, Memory.${
        reqData.orderMemoryBy
      } ) DESC, Memory.${reqData.orderMemoryBy} DESC LIMIT ${
        reqData.limit
      }  OFFSET ${reqData.offset}`,
      { type: db.sequelize.QueryTypes.SELECT }
    );

    return { count: totalItems[0].count, rows };
  }
  if (reqData.filterBy === FilterType.PublicAndFriends) {
    memoryShareUID = reqData.userID;
    ownerID = '';
    memoryCollaboratorUID = '';
    const totalItems = await db.sequelize.query(
      `SELECT count(DISTINCT(Memory.id)) as count FROM memory as Memory 
      LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id where ((Memory.owner_id in (${friendsIDs}) AND Memory.whocansee = 4)  
      OR MemoryShare.user_id='${memoryShareUID}'  
      OR (Memory.whocansee = 4 AND Memory.memory_approve = ${true}))  
      AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${
        reqData.status
      }' AND (Memory.pinned_display_start_date IS NULL OR Memory.pinned_display_start_date <= '${currentTimestamp}')`,
      { type: db.sequelize.QueryTypes.SELECT }
    );
    const rows = await db.sequelize.query(
      `SELECT DISTINCT Memory.id, Memory.${
        reqData.orderMemoryBy
      }, Memory.pinned_display_start_date FROM memory as Memory 
      LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id where ((Memory.owner_id in (${friendsIDs}) AND Memory.whocansee = 4)  
      OR MemoryShare.user_id='${memoryShareUID}' 
      OR (Memory.whocansee = 4 AND Memory.memory_approve = ${true}))  
      AND Memory.is_deleted = '${reqData.isDeleted}' 
      AND Memory.status = '${reqData.status}' 
      AND (Memory.pinned_display_start_date IS NULL OR Memory.pinned_display_start_date <= '${currentTimestamp}')
      ORDER BY COALESCE( Memory.pinned_display_start_date, Memory.${
        reqData.orderMemoryBy
      } ) DESC, Memory.${reqData.orderMemoryBy} DESC LIMIT ${
        reqData.limit
      }  OFFSET ${reqData.offset}`,
      { type: db.sequelize.QueryTypes.SELECT }
    );

    return { count: totalItems[0].count, rows };
  }
  if (reqData.filterBy === FilterType.MeFriendsAndPublic) {
    memoryShareUID = reqData.userID;
    const totalItems = await db.sequelize.query(
      `SELECT count(DISTINCT(Memory.id)) as count FROM memory as Memory 
      LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id 
      LEFT JOIN memory_collaborator as MemoryCollaborator ON Memory.id = MemoryCollaborator.memory_id AND MemoryCollaborator.join_status=${true} 
      where (Memory.owner_id = '${ownerID}' OR (Memory.owner_id in (${friendsIDs}) AND Memory.whocansee = 4)  
      OR MemoryShare.user_id='${memoryShareUID}' OR (Memory.whocansee = 4 AND Memory.memory_approve = ${true}) 
      OR (MemoryCollaborator.user_id='${memoryCollaboratorUID}' AND MemoryCollaborator.join_status=${true})) 
      AND (Memory.pinned_display_start_date IS NULL OR Memory.pinned_display_start_date <= '${currentTimestamp}')
      AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${
        reqData.status
      }'`,
      { type: db.sequelize.QueryTypes.SELECT }
    );
    const rows = await db.sequelize.query(
      `SELECT DISTINCT Memory.id, Memory.${
        reqData.orderMemoryBy
      }, Memory.pinned_display_start_date FROM memory as Memory 
      LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id 
      LEFT JOIN memory_collaborator as MemoryCollaborator ON Memory.id = MemoryCollaborator.memory_id AND MemoryCollaborator.join_status=${true} 
      where (Memory.owner_id = '${ownerID}' 
      OR (Memory.owner_id in (${friendsIDs}) AND Memory.whocansee = 4) 
      OR MemoryShare.user_id='${memoryShareUID}' 
      OR (Memory.whocansee = 4 AND Memory.memory_approve = ${true}) 
      OR (MemoryCollaborator.user_id='${memoryCollaboratorUID}' AND MemoryCollaborator.join_status=${true}))  
      AND Memory.is_deleted = '${reqData.isDeleted}' 
      AND Memory.status = '${reqData.status}' 
      AND (Memory.pinned_display_start_date IS NULL OR Memory.pinned_display_start_date <= '${currentTimestamp}')
      ORDER BY COALESCE( Memory.pinned_display_start_date, Memory.${
        reqData.orderMemoryBy
      } ) DESC, Memory.${reqData.orderMemoryBy} DESC LIMIT ${
        reqData.limit
      }  OFFSET ${reqData.offset}`,
      { type: db.sequelize.QueryTypes.SELECT }
    );

    return { count: totalItems[0].count, rows };
  }
  if (reqData.filterBy === FilterType.Public) {
    const totalItems = await db.sequelize.query(
      `SELECT count(DISTINCT(Memory.id)) as count FROM memory as Memory 
      where Memory.owner_id <> '${ownerID}' 
      AND Memory.is_deleted = '${reqData.isDeleted}' 
      AND Memory.status = '${reqData.status}' 
      AND Memory.whocansee = 4 
      AND Memory.memory_approve = ${true}
      AND (Memory.pinned_display_start_date IS NULL OR Memory.pinned_display_start_date <= '${currentTimestamp}')`,
      { type: db.sequelize.QueryTypes.SELECT }
    );
    const rows = await db.sequelize.query(
      `SELECT DISTINCT Memory.id, Memory.${
        reqData.orderMemoryBy
      }, Memory.pinned_display_start_date FROM memory as Memory 
      where Memory.owner_id <> '${ownerID}' 
      AND Memory.is_deleted = '${reqData.isDeleted}' 
      AND Memory.status = '${reqData.status}' 
      AND Memory.whocansee = 4 AND Memory.memory_approve = ${true} 
      AND (Memory.pinned_display_start_date IS NULL OR Memory.pinned_display_start_date <= '${currentTimestamp}')
      ORDER BY COALESCE( Memory.pinned_display_start_date, Memory.${
        reqData.orderMemoryBy
      } ) DESC, Memory.${reqData.orderMemoryBy} DESC  LIMIT ${
        reqData.limit
      }  OFFSET ${reqData.offset}`,
      { type: db.sequelize.QueryTypes.SELECT }
    );

    return { count: totalItems[0].count, rows };
  }
  const totalItems = await db.sequelize.query(
    `SELECT count(DISTINCT(Memory.id)) as count FROM memory as Memory LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id LEFT JOIN memory_collaborator as MemoryCollaborator ON Memory.id = MemoryCollaborator.memory_id AND MemoryCollaborator.join_status=${true} where (Memory.owner_id = '${ownerID}'  OR MemoryShare.user_id='${memoryShareUID}' OR (MemoryCollaborator.user_id='${memoryCollaboratorUID}' AND MemoryCollaborator.join_status=${true})) AND Memory.is_deleted = '${
      reqData.isDeleted
    }' AND Memory.status = '${reqData.status}'`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  const rows = await db.sequelize.query(
    `SELECT DISTINCT Memory.id, Memory.${
      reqData.orderMemoryBy
    } FROM memory as Memory LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id LEFT JOIN memory_collaborator as MemoryCollaborator ON Memory.id = MemoryCollaborator.memory_id AND MemoryCollaborator.join_status=${true} where (Memory.owner_id = '${ownerID}'  OR MemoryShare.user_id='${memoryShareUID}' OR (MemoryCollaborator.user_id='${memoryCollaboratorUID}' AND MemoryCollaborator.join_status=${true}))  AND Memory.is_deleted = '${
      reqData.isDeleted
    }' AND Memory.status = '${reqData.status}' ORDER BY Memory.${
      reqData.orderMemoryBy
    } DESC LIMIT ${reqData.limit}  OFFSET ${reqData.offset}`,
    { type: db.sequelize.QueryTypes.SELECT }
  );

  return { count: totalItems[0].count, rows };
};

const getPublicMemoryIDs = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT DISTINCT Memory.id, Memory.${
      reqData.orderMemoryBy
    }, Memory.pinned_display_start_date FROM memory as Memory where Memory.owner_id <> '${
      reqData.userID
    }' AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${
      reqData.status
    }' AND Memory.whocansee = 4 AND Memory.memory_approve = ${true} ORDER BY COALESCE( Memory.pinned_display_start_date, Memory.${
      reqData.orderMemoryBy
    } ) DESC;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getMeAndPublicMemoryIDs = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT DISTINCT Memory.id, Memory.${
      reqData.orderMemoryBy
    }, Memory.pinned_display_start_date FROM memory as Memory LEFT JOIN memory_collaborator as MemoryCollaborator ON Memory.id = MemoryCollaborator.memory_id AND MemoryCollaborator.join_status=${true} where (Memory.owner_id = '${
      reqData.userID
    }' OR (Memory.whocansee = 4 AND Memory.memory_approve = ${true}) OR (MemoryCollaborator.user_id='${
      reqData.userID
    }' AND MemoryCollaborator.join_status=${true}))  AND Memory.is_deleted = '${
      reqData.isDeleted
    }' AND Memory.status = '${
      reqData.status
    }' ORDER BY COALESCE( Memory.pinned_display_start_date, Memory.${
      reqData.orderMemoryBy
    } ) DESC;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getMeFriendsAndPublicMemoryIDs = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT DISTINCT Memory.id, Memory.${
      reqData.orderMemoryBy
    }, Memory.pinned_display_start_date FROM memory as Memory LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id LEFT JOIN memory_collaborator as MemoryCollaborator ON Memory.id = MemoryCollaborator.memory_id AND MemoryCollaborator.join_status=${true} where (Memory.owner_id = '${
      reqData.userID
    }'  OR MemoryShare.user_id='${reqData.userID}' OR (Memory.owner_id in (${
      reqData.friends
    }) AND Memory.whocansee = 4) OR (Memory.whocansee = 4 AND Memory.memory_approve = ${true}) OR (MemoryCollaborator.user_id='${
      reqData.userID
    }' AND MemoryCollaborator.join_status=${true}))  AND Memory.is_deleted = '${
      reqData.isDeleted
    }' AND Memory.status = '${
      reqData.status
    }' ORDER BY COALESCE( Memory.pinned_display_start_date, Memory.${
      reqData.orderMemoryBy
    } ) DESC;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getPublicAndFriendsMemoryIDs = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT DISTINCT Memory.id, Memory.${
      reqData.orderMemoryBy
    }, Memory.pinned_display_start_date FROM memory as Memory LEFT JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id where (MemoryShare.user_id='${
      reqData.userID
    }' OR (Memory.owner_id in (${
      reqData.friends
    }) AND Memory.whocansee = 4) OR (Memory.whocansee = 4 AND Memory.memory_approve = ${true})) AND Memory.is_deleted = '${
      reqData.isDeleted
    }' AND Memory.status = '${
      reqData.status
    }' ORDER BY COALESCE( Memory.pinned_display_start_date, Memory.${
      reqData.orderMemoryBy
    } ) DESC;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

/**
 * The query aggregates unique user interactions with a specific memory identified by `memoryID`.
 * selecting from a unified dataset that combines entries from multiple sources of interaction: direct memory views
 *, reactions, comments, and replies to comments. Each source is queried to select the `user_id` and the date of the interaction
 * (`created_at`) to count them by the user and the day they occurred.
 *
 * The UNION operator is used to combine these selections into a single dataset of interactions without duplicating any
 * entries that might exist across different types of interactions. This is for ensuring that if a user has multiple
 * types of interactions with the memory on the same day, they are still counted only once for that day.
 *
 * Finally, the query groups the results by the date of interaction, counting the distinct `user_id`s for each day. This count
 * represents the total unique views for the memory per day, providing a daily breakdown of user engagement by ensuring that
 * each user's multiple interactions within a single day are consolidated into a single unique view.
 */
const getTotalUniqueViews = async (memoryID) => {
  const results = db.sequelize.query(
    `SELECT 
      DATE(interactions.created_at) AS date, 
      COUNT(DISTINCT interactions.user_id) AS count
    FROM (
      SELECT user_id, created_at FROM memory_view WHERE memory_id = :memoryID
      UNION
      SELECT user_id, created_at FROM reaction WHERE memory_id = :memoryID
      UNION
      SELECT user_id, created_at FROM comment WHERE memory_id = :memoryID
      UNION
      SELECT r.user_id, r.created_at FROM reply AS r
      INNER JOIN comment AS c ON r.comment_id = c.id AND c.memory_id = :memoryID
    ) AS interactions
    GROUP BY DATE(interactions.created_at)`,
    {
      replacements: { memoryID },
      type: db.sequelize.QueryTypes.SELECT,
    }
  );
  return results;
};

const getSharedAndPublicMemoryIDs = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT DISTINCT Memory.id, Memory.${reqData.orderMemoryBy} FROM memory as Memory LEFT OUTER JOIN memory_share as MemoryShare ON Memory.id = MemoryShare.memory_id where (MemoryShare.user_id='${reqData.userID}' OR (Memory.owner_id in (${reqData.friends}) AND Memory.whocansee = 4)) AND Memory.is_deleted = '${reqData.isDeleted}' AND Memory.status = '${reqData.status}' ORDER BY Memory.${reqData.orderMemoryBy} DESC;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

module.exports = {
  getAllRecentMemoryIDs,
  getMemoryDetails,
  getOnlySharedMemoryIDs,
  getMemoryIDsWithSharedMemoryIDs,
  findAndCountAllMemoryIDs,
  getMemoryDetailsForSharedCollection,
  getPublicMemoryIDs,
  getMeAndPublicMemoryIDs,
  getMeFriendsAndPublicMemoryIDs,
  getPublicAndFriendsMemoryIDs,
  getMemoryDetailsForRecentlyDeletedCollection,
  getTotalUniqueViews,
  getMemoryDetailsForUnsortedCollection,
  getSharedAndPublicMemoryIDs,
};
