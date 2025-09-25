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
 *         required: true
 *     platform:
 *       in: header
 *       name: platform
 *       schema:
 *         type: integer
 *         required: true
 *     Accept-Language:
 *       in: header
 *       name: Accept-Language
 *       schema:
 *         type: string
 *         required: true
 *     refreshtoken:
 *        in: header
 *        name: refreshtoken
 *        schema:
 *          type: string
 *          example: jwt refreshtoken
 *          required: true
 * paths:
 *   /api/v1/admin/memories/list:
 *     get:
 *       summary: Get list of all pending public memories with pagintion option
 *       tags:
 *         - Admin
 *       parameters:
 *         - in: header
 *           name: appType
 *           description: Enum values [Alumni = 0, Admin = 1, MicroService = 2, ExternalWebhook = 3]
 *           schema:
 *             $ref: '#/components/parameters/appType'
 *         - in: header
 *           name: platform
 *           description: Enum values [Andriod = 0, iOS = 1, Web = 2]
 *           schema:
 *             $ref: '#/components/parameters/platform'
 *         - in: header
 *           name: Accept-Language
 *           default: en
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
 *       responses:
 *         '200':
 *           description: get list of pending public memories success response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         memoryID :
 *                           type: string
 *                           example: x834yyx034
 *                         title:
 *                           type: string
 *                           example: Muktagiri Trip
 *                         body:
 *                           type: object
 *                           properties:
 *                             content:
 *                               type: string
 *                               example: Muktagiri Trip was awesome
 *                             preview:
 *                               type: string
 *                               example: Muktagiri Trip was
 *                         approvalStatus:
 *                           type: integer
 *                           example: 123
 *                           description: Enum values [Pending= 0, Approved= 1,  Declined= 3]
 *                         visibility:
 *                           type: integer
 *                           example: 123
 *                           description: Enum values [Private=1, SelectFriends=2, AllFriends = 3,Public = 4]
 *                         status:
 *                           type: integer
 *                           example: 1
 *                           description: Enum values [Publish=1, Drafts=2, Archive = 3, Deleted = 4]
 *                         author:
 *                           type: string
 *                           example: 4dcc6a03-08dc-47af-b44e-267f8c075eba
 *                         occurred:
 *                           type: string
 *                           example: 2023-10-20T00:00:00.000Z
 *                         published:
 *                           type: string
 *                           example: 2023-10-20T00:00:00.000Z
 *                         updated:
 *                           type: string
 *                           example: 2023-10-20T00:00:00.000Z
 *                         created:
 *                           type: string
 *                           example: 2023-10-20T00:00:00.000Z
 *                         pinDate:
 *                           type: string
 *                           example: 2023-10-20T00:00:00.000Z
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
 *                         example: 37
 *                       totalPages:
 *                         type: number
 *                         example: 2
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
 *                     example: Processing get public memory list request.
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
 *                     example: Returned same copy get public memory list response from cache.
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
 *                     example: Too many requests for get memory list.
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
 * /api/v1/admin/memories/{memoryID}:
 *     patch:
 *       summary: Approve or decline Public Memory
 *       tags:
 *         - Admin
 *       parameters:
 *         - in: header
 *           name: appType
 *           description: Enum values [Alumni = 0, Admin = 1, MicroService = 2, ExternalWebhook = 3]
 *           schema:
 *             $ref: '#/components/parameters/appType'
 *         - in: header
 *           name: platform
 *           description: Enum values [Andriod = 0, iOS = 1, Web = 2]
 *           schema:
 *             $ref: '#/components/parameters/platform'
 *         - in: header
 *           name: Accept-Language
 *           default: en
 *           schema:
 *             $ref: '#/components/parameters/Accept-Language'
 *         - in: header
 *           name: refreshtoken
 *           schema:
 *             $ref: '#/components/parameters/refreshtoken'
 *         - in: path
 *           name: memoryID
 *           schema:
 *            type: string
 *            example: 5x3608734y
 *            required: true
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 approvalStatus:
 *                   type: number
 *                   description: Enum values [Approved = 1, Declined = 2]
 *                   example: 1
 *                   required: true
 *
 *       responses:
 *         '200':
 *           description: memory update success response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                   message:
 *                     type: string
 *                     example: Memory updated successfully..
 *                   code:
 *                     type: number
 *                     example: 200
 *         '201':
 *             description: Created
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: The request to update memory fulfilled and resource created. A URI for the created resource is returned in the Location header.
 *
 *         '202':
 *             description: Accepted
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Processing update memory request.
 *         '304':
 *             description: Not Modified
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Returned same copy update memory response from cache.
 *
 *         '400':
 *             description: Bad Request
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Incorrect update memory request.
 *         '401':
 *             description: Unauthorized
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Id Token or Refresh Token or Platform is missing from header
 *
 *         '403':
 *             description: Forbidden
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: User doesn't have permission to access this route
 *
 *         '404':
 *             description: Not Found
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: The requested route is not found.
 *         '405':
 *             description: Method Not Acceptable
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Incorrect HTTP Method
 *         '406':
 *             description: Unacceptable
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Incorrect content type in Accept header
 *         '413':
 *             description: Payload too large
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: request size exceeded the limit
 *         '429':
 *             description: Too Many Requests
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Too many requests for update memory.
 *         '500':
 *             description: Internal Server Error
 *             content:
 *               application/json:
 *                 schema:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Internal Server Error
 *
 *
 * /api/v1/admin/memories/pin-memory:
 *     post:
 *       summary: Pin a memory for a particular date
 *       tags:
 *         - Admin
 *       parameters:
 *         - in: header
 *           name: appType
 *           description: Enum values [Alumni = 0, Admin = 1, MicroService = 2, ExternalWebhook = 3]
 *           schema:
 *             $ref: '#/components/parameters/appType'
 *         - in: header
 *           name: platform
 *           description: Enum values [Andriod = 0, iOS = 1, Web = 2]
 *           schema:
 *             $ref: '#/components/parameters/platform'
 *         - in: header
 *           name: Accept-Language
 *           default: en
 *           schema:
 *             $ref: '#/components/parameters/Accept-Language'
 *         - in: header
 *           name: refreshtoken
 *           schema:
 *             $ref: '#/components/parameters/refreshtoken'
 *       requestBody:
 *         required: true
 *         content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  pin:
 *                    type: boolean
 *                    example: true/false
 *                    required: true
 *                  memoryID:
 *                    type: string
 *                    example: 5x36978734
 *                    required: true
 *                  pinDate:
 *                    type: string
 *                    example: 2024-04-13
 *                    description: Only required if pin is true
 *                    required: true
 *
 *       responses:
 *         '200':
 *           description: Response is based on pin/unpin behaviour
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     properties:
 *                       pinDate:
 *                          type: string
 *                          example: 2024-03-13
 *                   message:
 *                     type: string
 *                     example: Memory pinned successfully.
 *                   code:
 *                     type: number
 *                     example: 200
 *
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
 *                     example: Too many requests for get memory list.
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
 */
