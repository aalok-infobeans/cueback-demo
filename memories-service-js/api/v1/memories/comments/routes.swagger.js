/**
 *
 * @swagger
 * components:
 *   parameters:
 *     appType:
 *       in: header
 *       name: appType
 *       schema:
 *         type: integer
 *         example: 1
 *         required: true
 *     platform:
 *       in: header
 *       name: platform
 *       schema:
 *         type: integer
 *         example: 2
 *         required: true
 *     Accept-Language:
 *       in: header
 *       name: Accept-Language
 *       schema:
 *         type: string
 *         example: en
 *         required: true
 *     refreshtoken:
 *        in: header
 *        name: refreshtoken
 *        schema:
 *          type: string
 *          example: en
 *          required: true
 * paths:
 *   /api/v1/memories/comments/:
 *     post:
 *       summary: Post comments on a memory | Post reply on comments | Control with level variable
 *       tags:
 *         - Comments
 *       parameters:
 *         - in: header
 *           name: appType
 *           schema:
 *             $ref: '#/components/parameters/appType'
 *         - in: header
 *           name: platform
 *           schema:
 *             $ref: '#/components/parameters/platform'
 *         - in: header
 *           name: Accept-Language
 *           schema:
 *             $ref: '#/components/parameters/Accept-Language'
 *         - in: header
 *           name: refreshtoken
 *           schema:
 *             $ref: '#/components/parameters/refreshtoken'
 *       requestBody:
 *        required: true
 *        content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                   level:
 *                     type: string
 *                     example: comment/reply
 *                   memoryID:
 *                     type: integer
 *                     example: y4306x430x (encoded memoryID only allowed if level is set as comment)
 *                     required: true
 *                   commentID:
 *                     type: integer
 *                     example: 50z37y0376 (encoded commentID only allowed if level is set as reply)
 *                     required: true
 *                   text:
 *                     type: string
 *                     example: This is the text of comment or reply
 *                     required: true
 *       responses:
 *         '200':
 *           description: Comment success response
 *
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     properties:
 *                       commentID:
 *                         type: string
 *                         example: 50z37y0376
 *                       memoryID:
 *                         type: string
 *                         example: y4306x430x
 *                       text:
 *                         type: string
 *                         example: This is a comment/reply text
 *                       userID:
 *                         type: string
 *                         example: f358c09d-dbf4-44b6-b3e1-9bc6b6021f00
 *                       isDeleted:
 *                         type: boolean
 *                         example: false
 *                       updatedAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                       createdAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                   message:
 *                     type: string
 *                     example: Data updated successfully.
 *                   code:
 *                     type: number
 *                     example: 200
 *
 *         '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing post comments  request.
 *
 *         '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy for post comments response from cache.
 *         '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *         '401':
 *           description: Unauthorized
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Id Token or Refresh Token or Platform is missing from header
 *
 *         '403':
 *           description: Forbidden
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: User doesn't have permission to access this route
 *
 *         '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *         '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *         '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *         '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *         '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for post comments.
 *         '500':
 *           description: Internal Server Error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Internal Server Error
 *
 *     patch:
 *       summary: Edit Comments | Edit Replies | pass commentID/replyID and text.
 *       tags:
 *         - Comments
 *       parameters:
 *         - in: header
 *           name: appType
 *           schema:
 *             $ref: '#/components/parameters/appType'
 *         - in: header
 *           name: platform
 *           schema:
 *             $ref: '#/components/parameters/platform'
 *         - in: header
 *           name: Accept-Language
 *           schema:
 *             $ref: '#/components/parameters/Accept-Language'
 *         - in: header
 *           name: refreshtoken
 *           schema:
 *             $ref: '#/components/parameters/refreshtoken'
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                   replyID:
 *                     type: integer
 *                     example: y4306x430x (either replyID or commentID is allowed in the payload)
 *                     required: true
 *                   commentID:
 *                     type: integer
 *                     example: 50z37y0376 (either replyID or commentID is allowed in the payload)
 *                     required: true
 *                   text:
 *                     type: string
 *                     example: Updated text of comment or reply.
 *                     required: true
 *
 *       responses:
 *         '200':
 *           description: Comment updated successfully
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     properties:
 *                       commentID/replyID:
 *                         type: string
 *                         example: 50z37y0376
 *                       text:
 *                         type: string
 *                         example:  Updated text of comment or reply.
 *                       userID:
 *                         type: string
 *                         example: f358c09d-dbf4-44b6-b3e1-9bc6b6021f00
 *                       isDeleted:
 *                         type: boolean
 *                         example: false
 *                       updatedAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                       createdAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                   message:
 *                     type: string
 *                     example: Data updated successfully.
 *                   code:
 *                     type: number
 *                     example: 200
 *
 *         '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing update comments request.
 *
 *         '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy create memory response from cache.
 *         '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *         '401':
 *           description: Unauthorized
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Id Token or Refresh Token or Platform is missing from header
 *
 *         '403':
 *           description: Forbidden
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: User doesn't have permission to access this route
 *
 *         '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *         '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *         '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *         '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *         '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for update comments.
 *         '500':
 *           description: Internal Server Error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Internal Server Error
 *
 *     delete:
 *       summary: Delete Comments | Delete Replies | pass commentID/replyID and text.
 *       tags:
 *         - Comments
 *       parameters:
 *         - in: header
 *           name: appType
 *           schema:
 *             $ref: '#/components/parameters/appType'
 *         - in: header
 *           name: platform
 *           schema:
 *             $ref: '#/components/parameters/platform'
 *         - in: header
 *           name: Accept-Language
 *           schema:
 *             $ref: '#/components/parameters/Accept-Language'
 *         - in: header
 *           name: refreshtoken
 *           schema:
 *             $ref: '#/components/parameters/refreshtoken'
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                   replyID:
 *                     type: integer
 *                     example: y4306x430x (either replyID or commentID is allowed in the payload)
 *                     required: true
 *                   commentID:
 *                     type: integer
 *                     example: 50z37y0376 (either replyID or commentID is allowed in the payload)
 *                     required: true
 *
 *       responses:
 *         '200':
 *           description: Data Deletion Success response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                   message:
 *                     type: string
 *                     example: Comment and Replies deleted successfully.
 *                   code:
 *                     type: number
 *                     example: 200
 *
 *         '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing delete comments request.
 *
 *         '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy delete comments response from cache.
 *         '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *         '401':
 *           description: Unauthorized
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Id Token or Refresh Token or Platform is missing from header
 *
 *         '403':
 *           description: Forbidden
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: User doesn't have permission to access this route
 *
 *         '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *         '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *         '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *         '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *         '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for delete comments.
 *         '500':
 *           description: Internal Server Error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Internal Server Error
 *
 *   /api/v1/memories/comments/{memoryID}/comment/{commentID}:
 *     get:
 *       summary: Get Single Comment Detail
 *       tags:
 *         - Comments
 *       parameters:
 *         - in: header
 *           name: appType
 *           schema:
 *             $ref: '#/components/parameters/appType'
 *         - in: header
 *           name: platform
 *           schema:
 *             $ref: '#/components/parameters/platform'
 *         - in: header
 *           name: Accept-Language
 *           schema:
 *             $ref: '#/components/parameters/Accept-Language'
 *         - in: header
 *           name: refreshtoken
 *           schema:
 *             $ref: '#/components/parameters/refreshtoken'
 *         - in: query
 *           name: pageIndex
 *           schema:
 *            type: integer
 *            example: 0
 *         - in: query
 *           name: pageSize
 *           schema:
 *            type: integer
 *            example: 20
 *         - in: path
 *           memoryID:
 *           type: string
 *           example: 87538739xy
 *           required: true
 *         - in: path
 *           commentID:
 *           type: string
 *           example: 63538739xy
 *           required: true
 *
 *       responses:
 *         '200':
 *           description: Comment success response
 *
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     properties:
 *                       memoryID:
 *                         type: string
 *                         example: y4306x430x
 *                       comments:
 *                         type: array
 *                         items:
 *                           properties:
 *                             commentID:
 *                                type: string
 *                                example: 50z37y0376
 *                             commentText:
 *                                type: string
 *                                example: This is a test comment for memory 82.
 *                             author:
 *                                type: object
 *                                properties:
 *                                  userID:
 *                                    type: string
 *                                    example: e6e6697f-6269-46c3-8c6f-d3f995669b6d
 *                                  name:
 *                                    type: string
 *                                    example: john paul
 *                                  profilePicture:
 *                                    type: string
 *                                    example: imageUrl
 *                             createdAt:
 *                                type: date
 *                                example: 2021-08-06T18:30:00.000Z
 *                             updatedAt:
 *                                type: date
 *                                example: 2021-08-06T18:30:00.000Z
 *                             reactions:
 *                               type: array
 *                               items:
 *                                 properties:
 *                                   reactionEmoji:
 *                                     type: string
 *                                     example: U+2764 U+AB0C
 *                                   commentID:
 *                                     type: string
 *                                     example: 50z37y0376
 *                                   count:
 *                                     type: number
 *                                     example: 2
 *                                   user:
 *                                     type: array
 *                                     items:
 *                                       properties:
 *                                         reactionID:
 *                                           type: string
 *                                           example: 4893y96375
 *                                         userID:
 *                                           type: string
 *                                           example: e6e6697f-6269-46c3-8c6f-d3f995669b6d
 *                                         name:
 *                                           type: string
 *                                           example: john paul
 *                                         createdAt:
 *                                           type: date
 *                                           example: 2021-08-06T18:30:00.000Z
 *                                         updatedAt:
 *                                           type: date
 *                                           example: 2021-08-06T18:30:00.000Z
 *                             replyCount:
 *                               type: integer
 *                               example: 2
 *                             replies:
 *                                type: array
 *                                items:
 *                                  properties:
 *                                    replyID:
 *                                      type: string
 *                                      example: 6y430430x5
 *                                    replyText:
 *                                      type: string
 *                                      example: This is reply to comment with comment ID 1
 *                                    author:
 *                                      type: object
 *                                      properties:
 *                                        userID:
 *                                          type: string
 *                                          example: e6e6697f-6269-46c3-8c6f-d3f995669b6d
 *                                        name:
 *                                          type: string
 *                                          example: john paul
 *                                        profilePicture:
 *                                          type: string
 *                                          example: imageUrl
 *                                    createdAt:
 *                                      type: date
 *                                      example: 2021-08-06T18:30:00.000Z
 *                                    updatedAt:
 *                                      type: date
 *                                      example: 2021-08-06T18:30:00.000Z
 *                                    reactions:
 *                                      type: array
 *                                      items:
 *                                        properties:
 *                                          reactionEmoji:
 *                                            type: string
 *                                            example: U+2764 U+AB0C
 *                                          replyID:
 *                                            type: string
 *                                            example: 6y430430x5
 *                                          count:
 *                                            type: number
 *                                            example: 2
 *                                          user:
 *                                            type: array
 *                                            items:
 *                                              properties:
 *                                                reactionID:
 *                                                  type: string
 *                                                  example: 4893y96375
 *                                                userID:
 *                                                  type: string
 *                                                  example: e6e6697f-6269-46c3-8c6f-d3f995669b6d
 *                                                name:
 *                                                  type: string
 *                                                  example: john paul
 *                                                createdAt:
 *                                                  type: date
 *                                                  example: 2021-08-06T18:30:00.000Z
 *                                                updatedAt:
 *                                                  type: date
 *                                                  example: 2021-08-06T18:30:00.000Z
 *                   message:
 *                     type: string
 *                     example: Data fetched successfully.
 *                   code:
 *                     type: number
 *                     example: 200
 *                   page:
 *                     type: object
 *                     properties:
 *                       totalItems:
 *                         type: number
 *                         example: 5
 *                       totalPages:
 *                         type: number
 *                         example: 1
 *                       currentPage:
 *                         type: number
 *                         example: 0
 *                       pageSize:
 *                         type: number
 *                         example: 20
 *
 *         '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing get comments request.
 *
 *         '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy for get comments response from cache.
 *         '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *         '401':
 *           description: Unauthorized
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Id Token or Refresh Token or Platform is missing from header
 *
 *         '403':
 *           description: Forbidden
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: User doesn't have permission to access this route
 *
 *         '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *         '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *         '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *         '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *         '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for get comments.
 *         '500':
 *           description: Internal Server Error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Internal Server Error
 *
 *   /api/v1/memories/comments/recover-comment-reply:
 *     patch:
 *       summary: Recover soft deleted comments and replies.
 *       tags:
 *         - Comments
 *       parameters:
 *         - in: header
 *           name: appType
 *           schema:
 *             $ref: '#/components/parameters/appType'
 *         - in: header
 *           name: platform
 *           schema:
 *             $ref: '#/components/parameters/platform'
 *         - in: header
 *           name: Accept-Language
 *           schema:
 *             $ref: '#/components/parameters/Accept-Language'
 *         - in: header
 *           name: refreshtoken
 *           schema:
 *             $ref: '#/components/parameters/refreshtoken'
 *
 *       requestBody:
 *        required: true
 *        content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                   replyID:
 *                     type: string
 *                     example: y4306x430x (either of the one must be passed in body)
 *                     required: true
 *                   commentID:
 *                     type: string
 *                     example: 50z37y0376 (either of the one must be passed in body)
 *                     required: true
 *
 *       responses:
 *         '200':
 *           description: Comment success response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     example: {}
 *                   message:
 *                     type: string
 *                     example: Comments and replies recovered successfully.
 *                   code:
 *                     type: number
 *                     example: 200
 *         '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *         '401':
 *           description: Unauthorized
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Id Token or Refresh Token or Platform is missing from header
 *
 */
