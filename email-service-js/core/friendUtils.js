/* eslint-disable camelcase */
const mapCreateFriend = (body) => {
  const { requesteeID } = body;
  return {
    requestee_id: requesteeID,
  };
};

const mapCreateFriendResponse = (responseData) => {
  const { requester_id, requestee_id, is_approved, created_at, updated_at } =
    responseData;
  const mappedData = {
    requesterID: requester_id,
    requesteeID: requestee_id,
    isApproved: is_approved,
    createdAt: created_at,
    updatedAt: updated_at,
  };

  return mappedData;
};

const mapData = (body) => {
  const { isApproved } = body;
  return {
    is_approved: isApproved,
  };
};

module.exports = {
  mapCreateFriend,
  mapCreateFriendResponse,
  mapData,
};
