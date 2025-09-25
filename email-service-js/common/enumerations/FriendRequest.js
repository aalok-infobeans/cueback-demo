const FriendRequest = class {
  static displayString(requestStatus) {
    if (requestStatus == FriendRequest.Pending) {
      return 'Pending';
    }
    if (requestStatus == FriendRequest.Decline) {
      return 'Decline';
    }
    if (requestStatus == FriendRequest.Approved) {
      return 'Approved';
    }
    if (requestStatus == FriendRequest.Unfriend) {
      return 'Unfriend';
    }
    return '';
  }

  static getList() {
    return [
      FriendRequest.Pending,
      FriendRequest.Decline,
      FriendRequest.Approved,
      FriendRequest.Unfriend,
    ];
  }
};
FriendRequest.Pending = 0;
FriendRequest.Decline = 1;
FriendRequest.Approved = 2;
FriendRequest.Unfriend = 3;

module.exports = FriendRequest;
