/**
 * @swagger
 * paths:
 *   /api/v1/notifications:
 *     post:
 *       summary: Create a new notification
 *       tags:
 *         - Internal APIs
 *       parameters:
 *         - $ref: '#/components/parameters/appType'
 *         - $ref: '#/components/parameters/platform'
 *         - $ref: '#/components/parameters/Accept-Language'
 *         - $ref: '#/components/parameters/username'
 *         - $ref: '#/components/parameters/password'
 *       requestBody:
 *         $ref: '#/components/objects/PostNotificationParams'
 *       responses:
 *         '200':
 *           $ref: '#/components/objects/PostNotificationResponse'
 *         '400':
 *           $ref: '#/components/responses/400_BadRequest'
 *         '401':
 *           $ref: '#/components/responses/401_Unauthorized'
 *         '403':
 *           $ref: '#/components/responses/403_Forbidden'
 *         '500':
 *           $ref: '#/components/responses/500_InternalServerError'
 *
 *   /api/v1/notifications/list/:
 *     get:
 *       summary: Get all unsent notifications for a user | marks the notification as 'sent' or 'failed to send' depending on the processing status
 *       tags:
 *         - Notifications
 *       parameters:
 *         - $ref: '#/components/parameters/appType'
 *         - $ref: '#/components/parameters/platform'
 *         - $ref: '#/components/parameters/Accept-Language'
 *         - $ref: '#/components/parameters/refreshtoken'
 *         - in: query
 *           name: pageIndex
 *           schema:
 *            type: integer
 *            example: 0
 *         - in: query
 *           name: pageSize
 *           schema:
 *            type: integer
 *            example: 10
 *       responses:
 *         '200':
 *           $ref: '#/components/objects/GetNotificationsResponse'
 *         '400':
 *           $ref: '#/components/responses/400_BadRequest'
 *         '401':
 *           $ref: '#/components/responses/401_Unauthorized'
 *         '403':
 *           $ref: '#/components/responses/403_Forbidden'
 *         '500':
 *           $ref: '#/components/responses/500_InternalServerError'
 *
 *   /api/v1/notifications/{notificationID}:
 *     patch:
 *       summary: Update the mail status and/or flag of the notification for given notification id
 *       tags:
 *         - Notifications
 *       parameters:
 *         - $ref: '#/components/parameters/appType'
 *         - $ref: '#/components/parameters/platform'
 *         - $ref: '#/components/parameters/Accept-Language'
 *         - $ref: '#/components/parameters/refreshtoken'
 *         - in: path
 *           name: notificationID
 *           description: Notification ID
 *           required: true
 *           schema:
 *             type: string
 *             example: 9x834x0347
 *       requestBody:
 *         $ref: '#/components/objects/PatchNotificationParams'
 *       responses:
 *         '200':
 *           $ref: '#/components/objects/PatchNotificationResponse'
 *         '400':
 *           $ref: '#/components/responses/400_BadRequest'
 *         '404':
 *           $ref: '#/components/objects/NotificationNotFoundResponse'
 *         '401':
 *           $ref: '#/components/responses/401_Unauthorized'
 *         '403':
 *           $ref: '#/components/responses/403_Forbidden'
 *         '500':
 *           $ref: '#/components/responses/500_InternalServerError'
 *
 *   /api/v1/notifications/markallread:
 *     patch:
 *       summary: update all the unread notification status to read.
 *       tags:
 *         - Notifications
 *       parameters:
 *         - $ref: '#/components/parameters/appType'
 *         - $ref: '#/components/parameters/platform'
 *         - $ref: '#/components/parameters/Accept-Language'
 *         - $ref: '#/components/parameters/refreshtoken'
 *       responses:
 *         '200':
 *           $ref: '#/components/objects/PatchMarkAsReadNotificationResponse'
 *         '400':
 *           $ref: '#/components/responses/400_BadRequest'
 *         '401':
 *           $ref: '#/components/responses/401_Unauthorized'
 *         '403':
 *           $ref: '#/components/responses/403_Forbidden'
 *         '500':
 *           $ref: '#/components/responses/500_InternalServerError'
 *
 *   /api/v1/notifications/unread-count:
 *     get:
 *       summary: Get unread notification count
 *       tags:
 *         - Notifications
 *       parameters:
 *         - $ref: '#/components/parameters/appType'
 *         - $ref: '#/components/parameters/platform'
 *         - $ref: '#/components/parameters/Accept-Language'
 *         - $ref: '#/components/parameters/refreshtoken'
 *       responses:
 *         '200':
 *           $ref: '#/components/objects/GetUnreadNotificationsResponse'
 *         '400':
 *           $ref: '#/components/responses/400_BadRequest'
 *         '401':
 *           $ref: '#/components/responses/401_Unauthorized'
 *         '403':
 *           $ref: '#/components/responses/403_Forbidden'
 *         '500':
 *           $ref: '#/components/responses/500_InternalServerError'
 */
