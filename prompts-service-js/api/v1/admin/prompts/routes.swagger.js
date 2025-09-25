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
 *   /api/v1/admin/prompts/:
 *     post:
 *       summary: Create Prompts
 *       tags:
 *         - Prompts Admin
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
 *                   promptQuestion:
 *                     type: string
 *                     example: Describe what your perfect day looks like
 *                     required: true
 *                   alternatePromptTitle:
 *                     type: string
 *                     example: Your Beautiful Day
 *                     required: true
 *                   memoryTitle:
 *                     type: string
 *                     example: Day to Remember
 *                     required: true
 *                   categoryID:
 *                     type: string
 *                     example: y683583504
 *                     required: true
 *                   priority:
 *                     type: integer
 *                     example: 1
 *                     description: Enum values [P0=0, P1=1, P2=2, P3=3, P4=4, P5=5]
 *                   displayPreference:
 *                     type: integer
 *                     example: 1
 *                     description: Enum values [Always=1, Date=2, DayRange=3, DateRange=4]
 *                   fromYear:
 *                     type: integer
 *                     example: 2005
 *                   toYear:
 *                     type: integer
 *                     example: 2010
 *                   degreeID:
 *                     type: integer
 *                     example: 23
 *                   majorID:
 *                     type: integer
 *                     example: 1
 *                   minorID:
 *                     type: integer
 *                     example: 1
 *                   clubID:
 *                     type: integer
 *                     example: 3
 *                   sportID:
 *                     type: integer
 *                     example: 23
 *                   dormitoryID:
 *                     type: integer
 *                     example: 543
 *                   greekAffiliationID:
 *                     type: integer
 *                     example: 5
 *                   hideUser:
 *                     type: array
 *                     items:
 *                       type: string
 *                       example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                   isPromptOfWeek:
 *                     type: boolean
 *                     example: true
 *                   promptOfWeekDate:
 *                     type: string
 *                     example: 2022-08-03
 *                   customKeywords:
 *                     type: string
 *                     example: Good,Bad,Nice
 *                   image:
 *                     type: String
 *                     example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *       responses:
 *         '200':
 *           description: Prompt success response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     properties:
 *                       promptQuestion:
 *                         type: string
 *                         example: Describe what your perfect day looks like
 *                         required: true
 *                       alternatePromptTitle:
 *                         type: string
 *                         example: Your Beautiful Day
 *                         required: true
 *                       memoryTitle:
 *                         type: string
 *                         example: Day to Remember
 *                         required: true
 *                       categoryID:
 *                         type: string
 *                         example: y683583504
 *                         required: true
 *                       priority:
 *                         type: integer
 *                         example: 1
 *                         description: Enum values [P0=0, P1=1, P2=2, P3=3, P4=4, P5=5]
 *                       displayPreference:
 *                         type: integer
 *                         example: 1
 *                         description: Enum values [Always=1, Date=2, DayRange=3, DateRange=4]
 *                       fromYear:
 *                         type: integer
 *                         example: 2005
 *                       toYear:
 *                         type: integer
 *                         example: 2010
 *                       degreeID:
 *                         type: integer
 *                         example: 23
 *                       majorID:
 *                         type: integer
 *                         example: 1
 *                       minorID:
 *                         type: integer
 *                         example: 1
 *                       clubID:
 *                         type: integer
 *                         example: 3
 *                       sportID:
 *                         type: integer
 *                         example: 23
 *                       dormitoryID:
 *                         type: integer
 *                         example: 543
 *                       greekAffiliationID:
 *                         type: integer
 *                         example: 5
 *                       hideUser:
 *                         type: array
 *                         items:
 *                           type: string
 *                           example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                       isPromptOfWeek:
 *                         type: boolean
 *                         example: true
 *                       promptOfWeekDate:
 *                         type: string
 *                         example: 2022-08-03
 *                       customKeywords:
 *                         type: string
 *                         example: Good,Bad,Nice
 *                       image:
 *                         type: string
 *                         example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                       updatedAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                       createdAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                   message:
 *                     type: string
 *                     example: Prompt added successfully.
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
 *                     example: Processing create prompts request.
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
 *                     example: Returned same copy create prompts response from cache.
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
 *                     example: Too many requests for create prompts.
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
 *     get:
 *       summary: Get Prompts
 *       tags:
 *         - Prompts Admin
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
 *       responses:
 *         '200':
 *           description: Get Prompt response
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
 *                         promptID:
 *                           type: string
 *                           example: 9x834x0347
 *                         promptQuestion:
 *                           type: string
 *                           example: Describe what your perfect day looks like
 *                         alternatePromptTitle:
 *                           type: string
 *                           example: Your Beautiful Day
 *                         memoryTitle:
 *                           type: string
 *                           example: Day to Remember
 *                         categoryID:
 *                           type: string
 *                           example: 9x834x0347
 *                         priority:
 *                           type: integer
 *                           example: 1
 *                           description: Enum values [P0=0, P1=1, P2=2, P3=3, P4=4, P5=5]
 *                         displayPreference:
 *                           type: integer
 *                           example: 1
 *                           description: Enum values [Always=1, Date=2, DayRange=3, DateRange=4]
 *                         fromYear:
 *                           type: integer
 *                           example: 2005
 *                         toYear:
 *                           type: integer
 *                           example: 2010
 *                         degreeID:
 *                           type: integer
 *                           example: 23
 *                         majorID:
 *                           type: integer
 *                           example: 1
 *                         minorID:
 *                           type: integer
 *                           example: 1
 *                         clubID:
 *                           type: integer
 *                           example: 3
 *                         sportID:
 *                           type: integer
 *                           example: 23
 *                         dormitoryID:
 *                           type: integer
 *                           example: 543
 *                         greekAffiliationID:
 *                           type: integer
 *                           example: 5
 *                         hideUser:
 *                           type: array
 *                           items:
 *                             type: string
 *                             example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                         isPromptOfWeek:
 *                           type: boolean
 *                           example: true
 *                         promptOfWeekDate:
 *                           type: string
 *                           example: 2022-08-03
 *                         customKeywords:
 *                           type: string
 *                           example: Good,Bad,Nice
 *                         image:
 *                           type: String
 *                           example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                         updatedAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         createdAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                     message:
 *                       type: string
 *                       example: Prompt added successfully.
 *                     code:
 *                       type: number
 *                       example: 200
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
 *                     example: Processing Get prompt details request.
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
 *                     example: Returned same copy get prompt details response from cache.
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
 *                     example: The requested route is not found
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
 *                     example: request size exceeded the limit.
 *         '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for get prompt details.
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
 *   /api/v1/admin/prompts/list:
 *     get:
 *       summary: Get Prompts List
 *       tags:
 *         - Prompts Admin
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
 *       responses:
 *         '200':
 *           description: Get Prompt response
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
 *                         promptID:
 *                           type: string
 *                           example: 9x834x0347
 *                         promptQuestion:
 *                           type: string
 *                           example: Describe what your perfect day looks like
 *                         alternatePromptTitle:
 *                           type: string
 *                           example: Your Beautiful Day
 *                         memoryTitle:
 *                           type: string
 *                           example: Day to Remember
 *                         categoryID:
 *                           type: string
 *                           example: 9x834x0347
 *                         priority:
 *                           type: integer
 *                           example: 1
 *                           description: Enum values [P0=0, P1=1, P2=2, P3=3, P4=4, P5=5]
 *                         displayPreference:
 *                           type: integer
 *                           example: 1
 *                           description: Enum values [Always=1, Date=2, DayRange=3, DateRange=4]
 *                         fromYear:
 *                           type: integer
 *                           example: 2005
 *                         toYear:
 *                           type: integer
 *                           example: 2010
 *                         degreeID:
 *                           type: integer
 *                           example: 23
 *                         majorID:
 *                           type: integer
 *                           example: 1
 *                         minorID:
 *                           type: integer
 *                           example: 1
 *                         clubID:
 *                           type: integer
 *                           example: 3
 *                         sportID:
 *                           type: integer
 *                           example: 23
 *                         dormitoryID:
 *                           type: integer
 *                           example: 543
 *                         greekAffiliationID:
 *                           type: integer
 *                           example: 5
 *                         hideUser:
 *                           type: array
 *                           items:
 *                             type: string
 *                             example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                         isPromptOfWeek:
 *                           type: boolean
 *                           example: true
 *                         promptOfWeekDate:
 *                           type: string
 *                           example: 2022-08-03
 *                         customKeywords:
 *                           type: string
 *                           example: Good,Bad,Nice
 *                         image:
 *                           type: String
 *                           example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                         updatedAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         createdAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                     message:
 *                       type: string
 *                       example: Prompt added successfully.
 *                     code:
 *                       type: number
 *                       example: 200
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
 *                     example: Processing fetching of prompts request.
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
 *                     example: Returned same copy get prompt response from cache.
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
 *                     example: The requested route is not found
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
 *                     example: Too many requests for fetch prompts.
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
 *   /api/v1/admin/prompts/{promptID}:
 *     get:
 *       summary: Get Prompts Detail
 *       tags:
 *         - Prompts Admin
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
 *         - in: path
 *           name: promptID
 *           schema:
 *            type: string
 *            example: 9x834x0347
 *       responses:
 *         '200':
 *           description: Get Prompt response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     properties:
 *                       promptID:
 *                         type: string
 *                         example: 9x834x0347
 *                       promptQuestion:
 *                         type: string
 *                         example: Describe what your perfect day looks like
 *                       alternatePromptTitle:
 *                         type: string
 *                         example: Your Beautiful Day
 *                       memoryTitle:
 *                         type: string
 *                         example: Day to Remember
 *                       categoryID:
 *                         type: string
 *                         example: y683583504
 *                       priority:
 *                         type: integer
 *                         example: 1
 *                         description: Enum values [P0=0, P1=1, P2=2, P3=3, P4=4, P5=5]
 *                       displayPreference:
 *                         type: integer
 *                         example: 1
 *                         description: Enum values [Always=1, Date=2, DayRange=3, DateRange=4]
 *                       fromYear:
 *                         type: integer
 *                         example: 2005
 *                       toYear:
 *                         type: integer
 *                         example: 2010
 *                       degreeID:
 *                         type: integer
 *                         example: 23
 *                       majorID:
 *                         type: integer
 *                         example: 1
 *                       minorID:
 *                         type: integer
 *                         example: 1
 *                       clubID:
 *                         type: integer
 *                         example: 3
 *                       sportID:
 *                         type: integer
 *                         example: 23
 *                       dormitoryID:
 *                         type: integer
 *                         example: 543
 *                       greekAffiliationID:
 *                         type: integer
 *                         example: 5
 *                       hideUser:
 *                         type: array
 *                         items:
 *                           type: string
 *                           example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                       isPromptOfWeek:
 *                         type: boolean
 *                         example: true
 *                       promptOfWeekDate:
 *                         type: string
 *                         example: 2022-08-03
 *                       customKeywords:
 *                         type: string
 *                         example: Good,Bad,Nice
 *                       image:
 *                         type: String
 *                         example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                       updatedAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                       createdAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                   message:
 *                     type: string
 *                     example: Prompt added successfully.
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
 *                     example: Processing fetching of prompts detail request.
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
 *                     example: Returned same copy get prompt detail response from cache.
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
 *                     example: The requested route is not found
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
 *                     example: Too many requests for fetch prompts detail.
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
 * /api/v1/admin/prompts/{promptID}:
 *   patch:
 *     summary: Update Prompts
 *     tags:
 *       - Prompts Admin
 *     parameters:
 *       - in: header
 *         name: appType
 *         description: Enum values [Alumni = 0, Admin = 1, MicroService = 2, ExternalWebhook = 3]
 *         schema:
 *           $ref: '#/components/parameters/appType'
 *       - in: header
 *         name: platform
 *         description: Enum values [Andriod = 0, iOS = 1, Web = 2]
 *         schema:
 *           $ref: '#/components/parameters/platform'
 *       - in: header
 *         name: Accept-Language
 *         default: en
 *         schema:
 *           $ref: '#/components/parameters/Accept-Language'
 *       - in: header
 *         name: refreshtoken
 *         schema:
 *           $ref: '#/components/parameters/refreshtoken'
 *       - in: path
 *         name: ID
 *         schema:
 *          type: string
 *          example: 87538739xy
 *          required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               promptQuestion:
 *                 type: string
 *                 example: Describe what your perfect day looks like
 *                 required: true
 *               alternatePromptTitle:
 *                 type: string
 *                 example: Your Beautiful Day
 *                 required: true
 *               memoryTitle:
 *                 type: string
 *                 example: Day to Remember
 *                 required: true
 *               categoryID:
 *                 type: string
 *                 example: y683583504
 *                 required: true
 *               priority:
 *                 type: integer
 *                 example: 1
 *                 description: Enum values [P0=0, P1=1, P2=2, P3=3, P4=4, P5=5]
 *               displayPreference:
 *                 type: integer
 *                 example: 1
 *                 description: Enum values [Always=1, Date=2, DayRange=3, DateRange=4]
 *               fromYear:
 *                 type: integer
 *                 example: 2005
 *               toYear:
 *                 type: integer
 *                 example: 2010
 *               degreeID:
 *                 type: integer
 *                 example: 23
 *               majorID:
 *                 type: integer
 *                 example: 1
 *               minorID:
 *                 type: integer
 *                 example: 1
 *               clubID:
 *                 type: integer
 *                 example: 3
 *               sportID:
 *                 type: integer
 *                 example: 23
 *               dormitoryID:
 *                 type: integer
 *                 example: 543
 *               greekAffiliationID:
 *                 type: integer
 *                 example: 5
 *               hideUser:
 *                 type: array
 *                 items:
 *                   type: string
 *                   example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *     responses:
 *         '200':
 *           description: update memory success response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     promptQuestion:
 *                       type: string
 *                       example: Describe what your perfect day looks like
 *                       required: true
 *                     alternatePromptTitle:
 *                       type: string
 *                       example: Your Beautiful Day
 *                       required: true
 *                     memoryTitle:
 *                       type: string
 *                       example: Day to Remember
 *                       required: true
 *                     categoryID:
 *                       type: string
 *                       example: y683583504
 *                       required: true
 *                     priority:
 *                       type: integer
 *                       example: 1
 *                       description: Enum values [P0=0, P1=1, P2=2, P3=3, P4=4, P5=5]
 *                     displayPreference:
 *                       type: integer
 *                       example: 1
 *                       description: Enum values [Always=1, Date=2, DayRange=3, DateRange=4]
 *                     fromYear:
 *                       type: integer
 *                       example: 2005
 *                     toYear:
 *                       type: integer
 *                       example: 2010
 *                     degreeID:
 *                       type: integer
 *                       example: 23
 *                     majorID:
 *                       type: integer
 *                       example: 1
 *                     minorID:
 *                       type: integer
 *                       example: 1
 *                     clubID:
 *                       type: integer
 *                       example: 3
 *                     sportID:
 *                       type: integer
 *                       example: 23
 *                     dormitoryID:
 *                       type: integer
 *                       example: 543
 *                     greekAffiliationID:
 *                       type: integer
 *                       example: 5
 *                     hideUser:
 *                       type: array
 *                       items:
 *                         type: string
 *                         example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                     message:
 *                       type: string
 *                       example: Prompt updated successfully.
 *                     code:
 *                       type: number
 *                       example: 200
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
 *                     example: Processing update prompt request.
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
 *                     example: Returned same copy update prompt response from cache.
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
 *                     example: Too many requests for update prompt.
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
 *   delete:
 *     summary: Delete Prompt
 *     tags:
 *       - Prompts Admin
 *     parameters:
 *       - in: header
 *         name: appType
 *         description: Enum values [Alumni = 0, Admin = 1, MicroService = 2, ExternalWebhook = 3]
 *         schema:
 *           $ref: '#/components/parameters/appType'
 *       - in: header
 *         name: platform
 *         description: Enum values [Andriod = 0, iOS = 1, Web = 2]
 *         schema:
 *           $ref: '#/components/parameters/platform'
 *       - in: header
 *         name: Accept-Language
 *         default: en
 *         schema:
 *           $ref: '#/components/parameters/Accept-Language'
 *       - in: header
 *         name: refreshtoken
 *         schema:
 *           $ref: '#/components/parameters/refreshtoken'
 *       - in: path
 *         name: promptID
 *         schema:
 *          type: string
 *          example: 87538739xy
 *          required: true
 *     responses:
 *         '200':
 *           description: delete prompt success response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                   message:
 *                     type: string
 *                     example: Prompt deleted successfully.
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
 *                     example: Processing delete prompt request.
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
 *                     example: Returned same copy delete prompt response from cache.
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
 *                     example: Too many requests for delete prompt.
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
 */
