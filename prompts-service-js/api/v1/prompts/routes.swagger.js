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
 *   /api/v1/prompts/:
 *     get:
 *       summary: Get all prompts and get all prompts by category ID
 *       tags:
 *         - Prompts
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
 *           name: categoryID
 *           schema:
 *            type: string
 *            example: y683583504, 50z3703769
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
 *         - in: query
 *           name: sort
 *           schema:
 *            type: string
 *            example: recommended or popular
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
 *                         image:
 *                           type: String
 *                           example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                         updatedAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         createdAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         subprompts:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               subpromptID:
 *                                 type: string
 *                               subpromptQuestion:
 *                                 type: string
 *                               subpromptImage:
 *                                 type: string
 *                                 nullable: true
 *                               alternateSubpromptTitle:
 *                                 type: string
 *                                 nullable: true
 *                             example:
 *                               subpromptID: y683583504
 *                               subpromptQuestion: Subprompt for Describe what your perfect day looks like
 *                               subpromptImage: link-to-subprompt-image
 *                               alternateSubpromptTitle: Alternate Subprompt Title for Describe what your perfect day looks like
 *                         ageUpperBound:
 *                           type: integer
 *                           example: null
 *                         ageLowerBound:
 *                           type: integer
 *                           example: null
 *                         isChallengePrompt:
 *                           type: boolean
 *                           example: false
 *                         challengeName:
 *                           type: string
 *                           example: ""
 *                         challengePromptPosition:
 *                           type: integer
 *                           example: null
 *                     message:
 *                       type: string
 *                       example: Data fetched successfully.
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
 *                     example: Processing fetch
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
 *
 *   /api/v1/recommended/{count}:
 *     get:
 *       summary: Get 'count' number of recommended prompts, if the user does not have enough interaction data to generate recommendations,  the remaining prompts will be filled with random prompts.
 *       tags:
 *         - Prompts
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
 *           name: username
 *           schema:
 *             type: string
 *             example: admin
 *         - in: header
 *           name: password
 *           schema:
 *             type: string
 *             example: admin
 *         - in: path
 *           name: count
 *           schema:
 *            type: integer
 *            example: 10
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 userID:
 *                   type: string
 *                   example: yT || this needs to be sequential ID of the user, not the cognito UID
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
 *                         image:
 *                           type: String
 *                           example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                         updatedAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         createdAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         subprompts:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               subpromptID:
 *                                 type: string
 *                               subpromptQuestion:
 *                                 type: string
 *                               subpromptImage:
 *                                 type: string
 *                                 nullable: true
 *                               alternateSubpromptTitle:
 *                                 type: string
 *                                 nullable: true
 *                             example:
 *                               subpromptID: y683583504
 *                               subpromptQuestion: Subprompt for Describe what your perfect day looks like
 *                               subpromptImage: link-to-subprompt-image
 *                               alternateSubpromptTitle: Alternate Subprompt Title for Describe what your perfect day looks like
 *                         ageUpperBound:
 *                           type: integer
 *                           example: null
 *                         ageLowerBound:
 *                           type: integer
 *                           example: null
 *                         isChallengePrompt:
 *                           type: boolean
 *                           example: false
 *                         challengeName:
 *                           type: string
 *                           example: ""
 *                         challengePromptPosition:
 *                           type: integer
 *                           example: null
 *                     message:
 *                       type: string
 *                       example: Data fetched successfully.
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
 *                     example: Processing fetch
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
 *
 *   /api/v1/prompts/{promptID}:
 *     get:
 *       summary: Get Prompt Detail
 *       tags:
 *         - Prompts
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
 *           type: string
 *           example: 9x834x0347
 *           required: true
 *       responses:
 *         '200':
 *           description: Get Prompt detail response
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
 *                         example: 9x834x0347
 *                       image:
 *                         type: String
 *                         example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                       updatedAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                       createdAt:
 *                         type: string
 *                         example: 2022-08-03T12:45:26.566Z
 *                       subprompts:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             subpromptID:
 *                               type: string
 *                             subpromptQuestion:
 *                               type: string
 *                             subpromptImage:
 *                               type: string
 *                               nullable: true
 *                             alternateSubpromptTitle:
 *                               type: string
 *                               nullable: true
 *                           example:
 *                             subpromptID: y683583504
 *                             subpromptQuestion: Subprompt for Describe what your perfect day looks like
 *                             subpromptImage: link-to-subprompt-image
 *                             alternateSubpromptTitle: Alternate Subprompt Title for Describe what your perfect day looks like
 *                       ageUpperBound:
 *                         type: integer
 *                         example: null
 *                       ageLowerBound:
 *                         type: integer
 *                         example: null
 *                       isChallengePrompt:
 *                         type: boolean
 *                         example: false
 *                       challengeName:
 *                         type: string
 *                         example: ""
 *                       challengePromptPosition:
 *                         type: integer
 *                         example: null
 *                   message:
 *                     type: string
 *                     example: Data fetched successfully.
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
 * /api/v1/prompts/list:
 *     get:
 *       summary: Get all prompts list
 *       tags:
 *         - Prompts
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
 *           name: categoryID
 *           schema:
 *            type: string
 *            example: y683583504, 50z3703769
 *         - in: query
 *           name: pageIndex
 *           description: (when pageIndex value is negative, then we list all prompts without pagination)
 *           schema:
 *            type: integer
 *            example: 0
 *         - in: query
 *           name: pageSize
 *           description: (when pageSize value is negative, then we list all prompts without pagination)
 *           schema:
 *            type: integer
 *            example: 20
 *         - in: query
 *           name: sort
 *           schema:
 *            type: string
 *            example: recommended or popular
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
 *                         image:
 *                           type: String
 *                           example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                         updatedAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         createdAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         subprompts:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               subpromptID:
 *                                 type: string
 *                               subpromptQuestion:
 *                                 type: string
 *                               subpromptImage:
 *                                 type: string
 *                                 nullable: true
 *                               alternateSubpromptTitle:
 *                                 type: string
 *                                 nullable: true
 *                             example:
 *                               subpromptID: y683583504
 *                               subpromptQuestion: Subprompt for Describe what your perfect day looks like
 *                               subpromptImage: link-to-subprompt-image
 *                               alternateSubpromptTitle: Alternate Subprompt Title for Describe what your perfect day looks like
 *                         ageUpperBound:
 *                           type: integer
 *                           example: null
 *                         ageLowerBound:
 *                           type: integer
 *                           example: null
 *                         isChallengePrompt:
 *                           type: boolean
 *                           example: false
 *                         challengeName:
 *                           type: string
 *                           example: ""
 *                         challengePromptPosition:
 *                           type: integer
 *                           example: null
 *                     message:
 *                       type: string
 *                       example: Data fetched successfully.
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
 * /api/v1/prompts/interaction:
 *   post:
 *     summary: Create Prompts Interaction
 *     tags:
 *       - Prompts
 *     parameters:
 *       - in: header
 *         name: appType
 *         schema:
 *           $ref: '#/components/parameters/appType'
 *       - in: header
 *         name: platform
 *         schema:
 *           $ref: '#/components/parameters/platform'
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           $ref: '#/components/parameters/Accept-Language'
 *       - in: header
 *         name: refreshtoken
 *         schema:
 *           $ref: '#/components/parameters/refreshtoken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               promptInteractions:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     promptID:
 *                       type: string
 *                       example: 00f123c573
 *                     interaction:
 *                       type: array
 *                       items:
 *                         type: string
 *                         example: clicked
 *                       description: Enum values [Viewed = viewed, Responded = responded, Collaborated = collaborated, Clicked = clicked, Hide = hide]
 *     responses:
 *         '200':
 *           description: Prompt interaction success response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                   message:
 *                     type: string
 *                     example: Prompt interaction added successfully.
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
 *                     example: Processing Add Prompt interaction request.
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
 *                     example: Returned same copy Add Prompt interaction response from cache.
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
 *                     example: Too many requests for Add Prompt interaction.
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
 * /api/v1/prompts/hideprompt:
 *   post:
 *     summary: hide prompt interaction
 *     tags:
 *       - Prompts
 *     parameters:
 *       - in: header
 *         name: appType
 *         schema:
 *           $ref: '#/components/parameters/appType'
 *       - in: header
 *         name: platform
 *         schema:
 *           $ref: '#/components/parameters/platform'
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           $ref: '#/components/parameters/Accept-Language'
 *       - in: header
 *         name: refreshtoken
 *         schema:
 *           $ref: '#/components/parameters/refreshtoken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               promptID:
 *                 type: string
 *                 example: 00f123c573
 *     responses:
 *         '200':
 *           description: Hide prompt interaction success response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                   message:
 *                     type: string
 *                     example: Hide prompt added successfully.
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
 *                     example: Processing Hide prompts request.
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
 *                     example: Returned same copy hide prompt response from cache.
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
 *                     example: Too many requests for hide prompts.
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
 * /api/v1/prompts/timeline/list:
 *     get:
 *       summary: Get onboarding and age-bound prompts for timeline view
 *       tags:
 *         - Prompts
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
 *                 birthYear:
 *                   type: integer
 *                   example: 1993
 *       responses:
 *         '200':
 *           description: Get Timeline Prompt response
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     properties:
 *                       onboardingPrompts:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             promptID:
 *                               type: string
 *                               example: 9x834x0347
 *                             promptQuestion:
 *                               type: string
 *                               example: Describe what your perfect day looks like
 *                             alternatePromptTitle:
 *                               type: string
 *                               example: Your Beautiful Day
 *                             memoryTitle:
 *                               type: string
 *                               example: Day to Remember
 *                             categoryID:
 *                               type: string
 *                               example: 9x834x0347
 *                             image:
 *                               type: String
 *                               example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                             updatedAt:
 *                               type: string
 *                               example: 2022-08-03T12:45:26.566Z
 *                             createdAt:
 *                               type: string
 *                               example: 2022-08-03T12:45:26.566Z
 *                             subprompts:
 *                               type: array
 *                               items:
 *                                 type: object
 *                                 properties:
 *                                   subpromptID:
 *                                     type: string
 *                                   subpromptQuestion:
 *                                     type: string
 *                                   subpromptImage:
 *                                     type: string
 *                                     nullable: true
 *                                   alternateSubpromptTitle:
 *                                     type: string
 *                                     nullable: true
 *                                 example:
 *                                   subpromptID: y683583504
 *                                   subpromptQuestion: Subprompt for Describe what your perfect day looks like
 *                                   subpromptImage: link-to-subprompt-image
 *                                   alternateSubpromptTitle: Alternate Subprompt Title for Describe what your perfect day looks like
 *                       ageBoundPrompts:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             promptID:
 *                               type: string
 *                               example: 9x834x0347
 *                             promptQuestion:
 *                               type: string
 *                               example: Describe what your perfect day looks like
 *                             alternatePromptTitle:
 *                               type: string
 *                               example: Your Beautiful Day
 *                             memoryTitle:
 *                               type: string
 *                               example: Day to Remember
 *                             categoryID:
 *                               type: string
 *                               example: 9x834x0347
 *                             image:
 *                               type: String
 *                               example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                             updatedAt:
 *                               type: string
 *                               example: 2022-08-03T12:45:26.566Z
 *                             createdAt:
 *                               type: string
 *                               example: 2022-08-03T12:45:26.566Z
 *                             subprompts:
 *                               type: array
 *                               items:
 *                                 type: object
 *                                 properties:
 *                                   subpromptID:
 *                                     type: string
 *                                   subpromptQuestion:
 *                                     type: string
 *                                   subpromptImage:
 *                                     type: string
 *                                     nullable: true
 *                                   alternateSubpromptTitle:
 *                                     type: string
 *                                     nullable: true
 *                                 example:
 *                                   subpromptID: y683583504
 *                                   subpromptQuestion: Subprompt for Describe what your perfect day looks like
 *                                   subpromptImage: link-to-subprompt-image
 *                                   alternateSubpromptTitle: Alternate Subprompt Title for Describe what your perfect day looks like
 *                       message:
 *                         type: string
 *                         example: Data fetched successfully.
 *                       code:
 *                         type: number
 *                         example: 200
 *         '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing getTimelinePrompts request.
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
 *                     example: Returned same copy getTimelinePrompts response from cache.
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
 *                     example: Too many requests for getTimelinePrompts.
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
