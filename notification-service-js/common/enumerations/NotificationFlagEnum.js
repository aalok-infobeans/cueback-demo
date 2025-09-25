const NotificationFlagEnum = class {};
NotificationFlagEnum.Unsent = 1;
NotificationFlagEnum.Sent = 2;
NotificationFlagEnum.Delivered = 3;
NotificationFlagEnum.Read = 4;
NotificationFlagEnum.Deleted = 5;
NotificationFlagEnum.FailedToSend = 6;

module.exports = NotificationFlagEnum;
