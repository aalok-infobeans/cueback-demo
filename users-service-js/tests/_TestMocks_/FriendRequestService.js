const mapData = (body) => {
  const { requesterID, requesteeID, isApproved } = body;
  return {
    requester_id: requesterID,
    requestee_id: requesteeID,
    is_approved: isApproved,
  };
};

module.exports = {
  mapData,
};
