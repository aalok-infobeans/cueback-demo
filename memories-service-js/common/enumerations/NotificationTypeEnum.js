const NotificationTypeEnum = class {};

NotificationTypeEnum.FriendRequestReceived = 1;
NotificationTypeEnum.FriendRequestAccepted = 2;
NotificationTypeEnum.FriendRequestReceivedAndDeclined = 3;
NotificationTypeEnum.FriendRequestReceivedAndApproved = 4;
NotificationTypeEnum.CommentOnMemoryAuthor = 5;
NotificationTypeEnum.ReplyOnCommentAuthor = 6;
NotificationTypeEnum.ReplyOnCommentMemoryAuthor = 7;
NotificationTypeEnum.ReactionOnMemoryAuthor = 8;
NotificationTypeEnum.MemorySharedWithUser = 9;

module.exports = NotificationTypeEnum;
