/**
 * @swagger
 * components:
 *   parameters:
 *     appType:
 *       in: header
 *       name: appType
 *       schema:
 *         type: string
 *     platform:
 *       in: header
 *       name: platform
 *       schema:
 *         type: string
 *     Accept-Language:
 *       in: header
 *       name: Accept-Language
 *       schema:
 *         type: string
 *     username:
 *       in: header
 *       name: username
 *       schema:
 *         type: string
 *     password:
 *       in: header
 *       name: password
 *       schema:
 *         type: string
 *     refreshtoken:
 *       in: header
 *       name: refreshtoken
 *       schema:
 *         type: string
 *         example: en
 *         required: true
 *   responses:
 *     202_Accepted:
 *       description: Accepted
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Processing search request.
 *     304_NotModified:
 *       description: Not Modified
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Returned same copy search response from cache.
 *     400_BadRequest:
 *       description: Bad Request
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Bad Request.
 *     401_Unauthorized:
 *       description: Unauthorized
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Id Token or Refresh Token or Platform is missing from the header.
 *     403_Forbidden:
 *       description: Forbidden
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: User doesn't have permission to access this route.
 *     404_NotFound:
 *       description: Not Found
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: The requested route is not found.
 *     405_MethodNotAcceptable:
 *       description: Method Not Acceptable
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Incorrect HTTP Method.
 *     406_Unacceptable:
 *       description: Unacceptable
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Incorrect content type in the Accept header.
 *     413_PayloadTooLarge:
 *       description: Payload too large
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Request size exceeded the limit.
 *     429_TooManyRequests:
 *       description: Too Many Requests
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Too many requests for the search request.
 *     500_InternalServerError:
 *       description: Internal Server Error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Internal Server Error.
 *
 *   objects:
 *     PostNotificationParams:
 *       type: object
 *       description: Notification object
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               notificationType:
 *                 type: integer
 *                 description: Notification Type (1- FriendRequestReceived, 2- FriendRequestAccepted)
 *                 example: 1
 *                 required: true
 *               fromUserId:
 *                 type: string
 *                 description: User ID of the user who sent the notification
 *                 example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *               toUserId:
 *                 type: string
 *                 description: User ID of the user who received the notification
 *                 example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                 required: true
 *               data:
 *                 type: object
 *                 description: Extra Notification data
 *
 *     PostNotificationResponse:
 *       type: object
 *       description: Notification Success Response
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               data:
 *                 type: object
 *                 properties:
 *                   toUser:
 *                     type: string
 *                     example: eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2
 *                   fromUser:
 *                     type: string
 *                     example: e6e6697f-6269-46c3-8c6f-d3f995669b6d
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     example: '2023-07-10T20:11:41.758Z'
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                     example: '2023-07-10T20:11:41.758Z'
 *               message:
 *                 type: string
 *                 example: Notification created successfully
 *               code:
 *                 type: integer
 *                 example: 200
 *
 *     GetNotificationsResponse:
 *       type: object
 *       description: Get Notifications Success Response
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               data:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["6y4305430x","6y43054388"]
 *                     notificationText:
 *                       type: string
 *                     notificationType:
 *                       type: number
 *                     notificationFlagId:
 *                       type: number
 *                     fromUser:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: object
 *                             properties:
 *                               first:
 *                                 type: string
 *                               last:
 *                                 type: string
 *                         userID:
 *                           type: string
 *                         profilePicture:
 *                           type: object
 *                           properties:
 *                             upload:
 *                               type: string
 *                         createdAt:
 *                           type: string
 *                         updatedAt:
 *                           type: string
 *                         previewImage:
 *                           type: string
 *                         memoryID:
 *                           type: string
 *                         commentID:
 *                           type: string
 *                         replyID:
 *                           type: string
 *                 example:
 *                   - id: ["6y4305430x","6y43054388"]
 *                     notificationText: "John Doe accepted your friend request! You can now begin sharing memories with one another."
 *                     fromUser:
 *                     - name:
 *                         first: "John"
 *                         last: "Doe"
 *                       userID: "e6e6697f-6269-46c3-8c6f-d3f995669b6d"
 *                       profilePicture: "https://msm-dev-profile-pics.s3.amazonaws.com/eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2-1689019594607.jpg"
 *                     - name:
 *                         first: "Jane"
 *                         last: "Doe"
 *                       userID: "3hh2m22f-6269-46c3-8c6f-dasfasfasfsw"
 *                       profilePicture: "https://msm-dev-profile-pics.s3.amazonaws.com/eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2-1689019594607.jpg"
 *                     createdAt: "2023-07-26T07:36:29.000Z"
 *                     updatedAt: "2023-07-26T07:39:29.000Z"
 *                     notificationType: 2
 *                     notificationFlagId: 2
 *                     previewImage: "https://msm-dev-profile-pics.s3.amazonaws.com/eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2-1689019594607.jpg"
 *                     memoryID: 893y906375
 *                     commentID: 9x834y0347
 *                     replyID: 9x834y0347
 *                   - id: 9x834x0347
 *                     notificationText: "Wants to be friends with you to share memories with one another. Only accept friend requests from people you know."
 *                     fromUser:
 *                       name:
 *                         first: "John"
 *                         last: "Doe"
 *                       userID: "e6e6697f-6269-46c3-8c6f-d3f995669b6d"
 *                       profilePicture: "https://msm-dev-profile-pics.s3.amazonaws.com/eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2-1689019594607.jpg"
 *                       createdAt: "2023-07-26T07:36:29.000Z"
 *                       updatedAt: "2023-07-26T07:39:29.000Z"
 *                       notificationType: 1
 *                       notificationFlagId: 2
 *                       previewImage: "https://msm-dev-profile-pics.s3.amazonaws.com/eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2-1689019594607.jpg"
 *                       memoryID: 893y906375
 *                       commentID: 9x834y0347
 *                       replyID: 9x834y0347
 *               page:
 *                 type: object
 *                 properties:
 *                   totalItems:
 *                     type: number
 *                     example: 1
 *                   totalPages:
 *                     type: number
 *                     example: 1
 *                   currentPage:
 *                     type: number
 *                     example: 0
 *                   pageSize:
 *                     type: number
 *                     example: 10
 *               count:
 *                 type: number
 *                 example: 2
 *               message:
 *                 type: string
 *                 example: Data fetched successfully.
 *               code:
 *                 type: integer
 *                 example: 200
 *
 *     PatchNotificationParams:
 *       type: object
 *       description: Patch Notification Params
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               notificationFlagId:
 *                 type: integer
 *                 description: Notification Flag (1- Unsent, 2- Sent, 3 - Delivered, 4 - Read, 5 - Deleted, 6 - FailedToSend)
 *                 example: 2
 *               notificationType:
 *                 type: integer
 *                 description: Notification notificationType (1 -FriendRequestReceived,2- FriendRequestAccepted,3-FriendRequestReceivedAndDeclined,4-FriendRequestReceivedAndApproved)
 *                 example: 2
 *
 *     PatchNotificationResponse:
 *       type: object
 *       description: Patch Notification Response
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               message:
 *                 type: string
 *                 example: Notification updated successfully
 *               code:
 *                 type: integer
 *                 example: 200
 *
 *     NotificationNotFoundResponse:
 *       type: object
 *       description: Notification not found response.
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               message:
 *                 type: string
 *                 example: Notification not found
 *               code:
 *                 type: integer
 *                 example: 240400
 *     PatchMarkAsReadNotificationResponse:
 *       type: object
 *       description: Patch Notification Mark As Read Response
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               message:
 *                 type: string
 *                 example: Notifiactions marked as read done successfully
 *               code:
 *                 type: integer
 *                 example: 200
 *
 *     GetUnreadNotificationsResponse:
 *       type: object
 *       description: Get Notifications Success Response
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               data:
 *                 type: object
 *                 properties:
 *                   notificationUnreadCount:
 *                     type: number
 *                     example: 2
 *               message:
 *                 type: string
 *                 example: Data fetched successfully.
 *               code:
 *                 type: integer
 *                 example: 200
 *
 */
