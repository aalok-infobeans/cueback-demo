/* eslint-disable camelcase */
const mapCreateFriendCircle = (body) => {
  const { circleName } = body;
  return {
    name: circleName,
  };
};

const mapCreateFriendCircleResponse = (responseData) => {
  const { id, name, creator, created_at, updated_at } = responseData;
  const mappedData = {
    circleID: id,
    circleName: name,
    creatorUid: creator,
    createdAt: created_at,
    updatedAt: updated_at,
  };
  return mappedData;
};

const mapUpdateFriendCircleData = (body) => {
  const { circleName } = body;
  return {
    name: circleName,
  };
};

const mapCreateFriendInCircle = (body) => {
  const { friendCircleID, friendID } = body;
  return {
    friend_circle_id: +friendCircleID,
    user_id: friendID,
  };
};

const mapCreateFriendInCircleResponse = (responseData) => {
  const { id, name, user_id, created_at, updated_at } = responseData;
  const mappedData = {
    friendCircleID: id,
    circleName: name,
    friendID: user_id,
    createdAt: created_at,
    updatedAt: updated_at,
  };
  return mappedData;
};

module.exports = {
  mapCreateFriendCircle,
  mapCreateFriendCircleResponse,
  mapUpdateFriendCircleData,
  mapCreateFriendInCircle,
  mapCreateFriendInCircleResponse,
};
