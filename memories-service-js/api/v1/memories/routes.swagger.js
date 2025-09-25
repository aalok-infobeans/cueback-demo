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
 *   /api/v1/memories/:
 *     post:
 *       summary: Create Memory
 *       tags:
 *         - Memories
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
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 title:
 *                   type: string
 *                   example: Muktagiri Trip
 *                   required: true
 *                 content:
 *                   type: string
 *                   example: Muktagiri Trip was awesome
 *                 media:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: https://cueback-demo.s3.amazonaws.com/pdf-test.pdf?key=pdf-test.pdf&isBlackAndWhite=true&colorise=true
 *                 isDigitalArchive:
 *                   type: boolean
 *                   example: true
 *                 visibility:
 *                   type: integer
 *                   example: 1
 *                   description: Enum values [Private=1, SelectFriends=2, AllFriends = 3,Public = 4]
 *                 selectedFriends:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                 location:
 *                   type: string
 *                   example: mumbai
 *                 hasTag:
 *                   type: boolean
 *                   example: true
 *                 tags:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: tagID1
 *                 allowComment:
 *                   type: boolean
 *                   example: true
 *                 isCollaborative:
 *                   type: boolean
 *                   example: true
 *                 collaborators:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                 whoElseWasThere:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                 previewImage:
 *                   type: string
 *                   example: imageURL
 *                 imageCount:
 *                   type: integer
 *                   example: 1
 *                 promptType:
 *                   type: integer
 *                   example: 1
 *                   description: Enum values [General=1, Internal=2]
 *                 promptID:
 *                   type: string
 *                   example: 8x53x74304
 *                 status:
 *                   type: integer
 *                   example: 1
 *                   description: Enum values [Publish=1, Drafts=2, Archive = 3, Deleted = 4]
 *                 mindpopID:
 *                   type: string
 *                   example: 6x53x74304
 *                 author:
 *                   type: string
 *                   example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                   required: true
 *                 occurred:
 *                   type: date
 *                   example: 2021-08-06T18:30:00.000Z
 *                   required: true
 *                 collectionID:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: 5x53x74304
 *                 oldCueNID:
 *                   type: string
 *                   example: exampleID1293019
 *                 isSeason:
 *                   type: boolean
 *                   example: true
 *
 *       responses:
 *         '200':
 *           description: create memory success response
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
 *                         example: 8x53x74304
 *                       title:
 *                         type: string
 *                         example: Muktagiri Trip
 *                         required: true
 *                       body:
 *                         type: object
 *                         properties:
 *                           content:
 *                             type: string
 *                             example: Muktagiri Trip was awesome
 *                           preview:
 *                             type: string
 *                             example: Muktagiri Trip was
 *                       isImage:
 *                         type: boolean
 *                         example: true
 *                       isDigitalArchive:
 *                         type: boolean
 *                         example: true
 *                       visibility:
 *                         type: integer
 *                         example: 123
 *                         description: Enum values [Private=1, SelectFriends=2, AllFriends = 3,Public = 4]
 *                       location:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: string
 *                             example: Mumbai
 *                           coordinates:
 *                             type: object
 *                             properties:
 *                               x:
 *                                 type: number
 *                                 example: 1234
 *                               y:
 *                                 type: number
 *                                 example: -1234
 *                       hasTag:
 *                         type: boolean
 *                         example: true
 *                       tags:
 *                         type: array
 *                         items:
 *                           type: string
 *                           example: tagID1
 *                       allowComment:
 *                         type: boolean
 *                         example: true
 *                       isCollaborative:
 *                         type: boolean
 *                         example: true
 *                       whoElseWasThere:
 *                         type: array
 *                         items:
 *                           type: string
 *                           example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                       collaborators:
 *                         type: array
 *                         items:
 *                           type: string
 *                           example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                       previewImage:
 *                         type: string
 *                         example: imageURL
 *                       imageCount:
 *                         type: integer
 *                         example: 1
 *                       promptType:
 *                         type: integer
 *                         example: 1
 *                         description: Enum values [General=1, Internal=2]
 *                       promptID:
 *                         type: string
 *                         example: 8x53x74391
 *                       status:
 *                         type: integer
 *                         example: 1
 *                         description: Enum values [Publish=1, Drafts=2, Archive = 3, Deleted = 4]
 *                       mindpopID:
 *                         type: string
 *                         example: 8i53x74304
 *                       author:
 *                         type: string
 *                         example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                       date:
 *                         type: object
 *                         properties:
 *                           occurred:
 *                             type: date
 *                             example: 2021-08-06T18:30:00.000Z
 *                           published:
 *                             type: date
 *                             example: 2021-08-06T18:30:00.000Z
 *                           updated:
 *                             type: date
 *                             example: 2021-08-06T18:30:00.000Z
 *                           created:
 *                             type: date
 *                             example: 2021-08-06T18:30:00.000Z
 *                       selectedFriends:
 *                         type: array
 *                         items:
 *                           type: string
 *                           example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                       oldCueNID:
 *                         type: string
 *                         example: exampleID1293019
 *
 *                 message:
 *                   type: string
 *                   example: Memory created successfully.
 *                 code:
 *                   type: number
 *                   example: 200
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
 *                     example: Processing create memory request.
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
 *                     example: Too many requests for create memory.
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
 *
 *   /api/v1/memories/pinned:
 *     get:
 *       summary: Get list of all pinned memories
 *       tags:
 *         - Memories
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
 *       responses:
 *         '200':
 *           description: get pinned memories success response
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
 *                         media:
 *                           type: object
 *                           properties:
 *                             images:
 *                               type: array
 *                               items:
 *                                 type: object
 *                                 properties:
 *                                   name:
 *                                     type: string
 *                                     example: image name
 *                                   alt:
 *                                     type: string
 *                                     example: image title
 *                                   title:
 *                                     type: string
 *                                     example: image title
 *                                   thumbnails:
 *                                     type: object
 *                                     properties:
 *                                       400:
 *                                         type: string
 *                                         example: https://msm-dev-media.s3.amazonaws.com/511/2084/images/thumb_400_2084.jpg
 *                                       original:
 *                                         type: string
 *                                         example: https://msm-dev-media.s3.amazonaws.com/511/2084/images/2084.jpg
 *                             pdfs:
 *                               type: array
 *                               items:
 *                                 type: object
 *                                 properties:
 *                                   name:
 *                                     type: string
 *                                     example: pdf name
 *                                   alt:
 *                                     type: string
 *                                     example: pdf title
 *                                   title:
 *                                     type: string
 *                                     example: pdf title
 *                                   thumbnails:
 *                                     type: object
 *                                     properties:
 *                                       original:
 *                                         type: string
 *                                         example: https://msm-dev-media.s3.amazonaws.com/511/2085/pdf/2085.pdf
 *                             audios:
 *                               type: array
 *                               items:
 *                                 type: object
 *                                 properties:
 *                                   name:
 *                                     type: string
 *                                     example: audio name
 *                                   alt:
 *                                     type: string
 *                                     example: audio title
 *                                   title:
 *                                     type: string
 *                                     example: audio title
 *                                   thumbnails:
 *                                     type: object
 *                                     properties:
 *                                       original:
 *                                         type: string
 *                                         example: https://msm-dev-media.s3.amazonaws.com/511/2088/audio/2088.mp3
 *                         isDigitalArchive:
 *                           type: boolean
 *                           example: true
 *                         visibility:
 *                           type: integer
 *                           example: 123
 *                           description: Enum values [Private=1, SelectFriends=2, AllFriends = 3,Public = 4]
 *                         location:
 *                           type: object
 *                           properties:
 *                             name:
 *                               type: string
 *                               example: Mumbai
 *                             coordinates:
 *                               type: object
 *                               properties:
 *                                 x:
 *                                   type: number
 *                                   example: 12345
 *                                 y:
 *                                   type: number
 *                                   example: -34343
 *                         hasTag:
 *                           type: boolean
 *                           example: true
 *                         tags:
 *                           type: array
 *                           items:
 *                             type: string
 *                             example: tagID1
 *                         allowComment:
 *                           type: boolean
 *                           example: true
 *                         isCollaborative:
 *                           type: boolean
 *                           example: true
 *                         whoElseWasThere:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: object
 *                                 properties:
 *                                   first:
 *                                     type: string
 *                                     example: Raman
 *                                   last:
 *                                     type: string
 *                                     example: Singh
 *                               userID:
 *                                 type: string
 *                                 example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                               profilePictures:
 *                                 type: string
 *                                 example: ""
 *                               roleID:
 *                                 type: integer
 *                                 example: 1
 *                         collaborators:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: object
 *                                 properties:
 *                                   first:
 *                                     type: string
 *                                     example: Raman
 *                                   last:
 *                                     type: string
 *                                     example: Singh
 *                               userID:
 *                                 type: string
 *                                 example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                               bio:
 *                                 type: string
 *                                 example: null
 *                               profilePictures:
 *                                 type: string
 *                                 example: ""
 *                               roleID:
 *                                 type: integer
 *                                 example: 1
 *                               color:
 *                                 type: string
 *                                 example: ""
 *                               authorID:
 *                                 type: string
 *                                 example: ""
 *                         previewImage:
 *                           type: string
 *                           example: imageURL
 *                         imageCount:
 *                           type: integer
 *                           example: 1
 *                         promptType:
 *                           type: integer
 *                           example: 1
 *                           description: Enum values [General=1, Internal=2]
 *                         prompt:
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
 *                             image:
 *                               type: String
 *                               example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                             isChallengePrompt:
 *                               type: boolean
 *                               example: false
 *                             challengeName:
 *                               type: string
 *                               example: ""
 *                             challengePromptPosition:
 *                               type: integer
 *                               example: null
 *                         status:
 *                           type: integer
 *                           example: 1
 *                           description: Enum values [Publish=1, Drafts=2, Archive = 3, Deleted = 4]
 *                         mindpopID:
 *                           type: string
 *                           example: 8x50x64304
 *                         author:
 *                           type: object
 *                           properties:
 *                             name:
 *                               type: object
 *                               properties:
 *                                 first:
 *                                   type: string
 *                                   example: Raman
 *                                 last:
 *                                   type: string
 *                                   example: Singh
 *                             userID:
 *                               type: string
 *                               example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                             profilePictures:
 *                               type: string
 *                               example: ""
 *                             roleID:
 *                               type: integer
 *                               example: 1
 *                         date:
 *                           type: object
 *                           properties:
 *                             occurred:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                             published:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                             updated:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                             created:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                         selectedFriends:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: object
 *                                 properties:
 *                                   first:
 *                                     type: string
 *                                     example: Raman
 *                                   last:
 *                                     type: string
 *                                     example: Singh
 *                               userID:
 *                                 type: string
 *                                 example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                               bio:
 *                                 type: string
 *                                 example: null
 *                               profilePictures:
 *                                 type: string
 *                                 example: ""
 *                               roleID:
 *                                 type: integer
 *                                 example: 1
 *                         collections:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               collectionID:
 *                                 type: string
 *                                 example: 8x53x74304
 *                               memoryID:
 *                                 type: string
 *                                 example: 7x53x74701
 *                               name:
 *                                 type: string
 *                                 example: College 2000 Group
 *                               isSystem:
 *                                 type: boolean
 *                                 example: false
 *                         commentCount:
 *                           type: number
 *                           example: 2
 *                         oldCueNID:
 *                           type: string
 *                           example: exampleID1293019
 *                         season:
 *                           type: string
 *                           example: spring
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
 *                     example: Processing get memory list request.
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
 *                     example: Returned same copy get memory list response from cache.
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
 *   /api/v1/memories/list:
 *     get:
 *       summary: Get list of all memories with pagintion option
 *       tags:
 *         - Memories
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
 *           name: searchTerm
 *           schema:
 *            type: string
 *            example: Title of memory
 *         - in: query
 *           name: orderBy
 *           schema:
 *            type: string
 *            example: createdDate
 *         - in: query
 *           name: userId
 *           schema:
 *            type: string
 *            example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *         - in: query
 *           name: collaborative
 *           schema:
 *            type: boolean
 *            example: true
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
 *           name: visibility
 *           schema:
 *            type: string
 *            example:  public
 *         - in: query
 *           name: filterBy
 *           description: String values [me, friends, meandfriends]
 *           schema:
 *            type: string
 *            example: me
 *       responses:
 *         '200':
 *           description: get list memories success response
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
 *                         media:
 *                           type: object
 *                           properties:
 *                             images:
 *                               type: array
 *                               items:
 *                                 type: object
 *                                 properties:
 *                                   name:
 *                                     type: string
 *                                     example: image name
 *                                   alt:
 *                                     type: string
 *                                     example: image title
 *                                   title:
 *                                     type: string
 *                                     example: image title
 *                                   thumbnails:
 *                                     type: object
 *                                     properties:
 *                                       400:
 *                                         type: string
 *                                         example: https://msm-dev-media.s3.amazonaws.com/511/2084/images/thumb_400_2084.jpg
 *                                       original:
 *                                         type: string
 *                                         example: https://msm-dev-media.s3.amazonaws.com/511/2084/images/2084.jpg
 *                             pdfs:
 *                               type: array
 *                               items:
 *                                 type: object
 *                                 properties:
 *                                   name:
 *                                     type: string
 *                                     example: pdf name
 *                                   alt:
 *                                     type: string
 *                                     example: pdf title
 *                                   title:
 *                                     type: string
 *                                     example: pdf title
 *                                   thumbnails:
 *                                     type: object
 *                                     properties:
 *                                       original:
 *                                         type: string
 *                                         example: https://msm-dev-media.s3.amazonaws.com/511/2085/pdf/2085.pdf
 *                             audios:
 *                               type: array
 *                               items:
 *                                 type: object
 *                                 properties:
 *                                   name:
 *                                     type: string
 *                                     example: audio name
 *                                   alt:
 *                                     type: string
 *                                     example: audio title
 *                                   title:
 *                                     type: string
 *                                     example: audio title
 *                                   thumbnails:
 *                                     type: object
 *                                     properties:
 *                                       original:
 *                                         type: string
 *                                         example: https://msm-dev-media.s3.amazonaws.com/511/2088/audio/2088.mp3
 *
 *                         isDigitalArchive:
 *                           type: boolean
 *                           example: true
 *                         visibility:
 *                           type: integer
 *                           example: 123
 *                           description: Enum values [Private=1, SelectFriends=2, AllFriends = 3,Public = 4]
 *                         location:
 *                           type: object
 *                           properties:
 *                             name:
 *                               type: string
 *                               example: Mumbai
 *                             coordinates:
 *                               type: object
 *                               properties:
 *                                 x:
 *                                   type: number
 *                                   example: 12345
 *                                 y:
 *                                   type: number
 *                                   example: -34343
 *                         hasTag:
 *                           type: boolean
 *                           example: true
 *                         tags:
 *                           type: array
 *                           items:
 *                             type: string
 *                             example: tagID1
 *                         allowComment:
 *                           type: boolean
 *                           example: true
 *                         isCollaborative:
 *                           type: boolean
 *                           example: true
 *                         whoElseWasThere:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: object
 *                                 properties:
 *                                   first:
 *                                     type: string
 *                                     example: Raman
 *                                   last:
 *                                     type: string
 *                                     example: Singh
 *                               userID:
 *                                 type: string
 *                                 example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                               profilePictures:
 *                                 type: string
 *                                 example: ""
 *                               roleID:
 *                                 type: integer
 *                                 example: 1
 *                         collaborators:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: object
 *                                 properties:
 *                                   first:
 *                                     type: string
 *                                     example: Raman
 *                                   last:
 *                                     type: string
 *                                     example: Singh
 *                               userID:
 *                                 type: string
 *                                 example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                               bio:
 *                                 type: string
 *                                 example: null
 *                               profilePictures:
 *                                 type: string
 *                                 example: ""
 *                               roleID:
 *                                 type: integer
 *                                 example: 1
 *                               color:
 *                                 type: string
 *                                 example: ""
 *                               authorID:
 *                                 type: string
 *                                 example: ""
 *                         previewImage:
 *                           type: string
 *                           example: imageURL
 *                         imageCount:
 *                           type: integer
 *                           example: 1
 *                         promptType:
 *                           type: integer
 *                           example: 1
 *                           description: Enum values [General=1, Internal=2]
 *                         prompt:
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
 *                             image:
 *                               type: String
 *                               example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                             isChallengePrompt:
 *                               type: boolean
 *                               example: false
 *                             challengeName:
 *                               type: string
 *                               example: ""
 *                             challengePromptPosition:
 *                               type: integer
 *                               example: null
 *                         status:
 *                           type: integer
 *                           example: 1
 *                           description: Enum values [Publish=1, Drafts=2, Archive = 3, Deleted = 4]
 *                         mindpopID:
 *                           type: string
 *                           example: 8x50x64304
 *                         author:
 *                           type: object
 *                           properties:
 *                             name:
 *                               type: object
 *                               properties:
 *                                 first:
 *                                   type: string
 *                                   example: Raman
 *                                 last:
 *                                   type: string
 *                                   example: Singh
 *                             userID:
 *                               type: string
 *                               example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                             profilePictures:
 *                               type: string
 *                               example: ""
 *                             roleID:
 *                               type: integer
 *                               example: 1
 *                         date:
 *                           type: object
 *                           properties:
 *                             occurred:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                             published:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                             updated:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                             created:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                         selectedFriends:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: object
 *                                 properties:
 *                                   first:
 *                                     type: string
 *                                     example: Raman
 *                                   last:
 *                                     type: string
 *                                     example: Singh
 *                               userID:
 *                                 type: string
 *                                 example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                               bio:
 *                                 type: string
 *                                 example: null
 *                               profilePictures:
 *                                 type: string
 *                                 example: ""
 *                               roleID:
 *                                 type: integer
 *                                 example: 1
 *                         collections:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               collectionID:
 *                                 type: string
 *                                 example: 8x53x74304
 *                               memoryID:
 *                                 type: string
 *                                 example: 7x53x74701
 *                               name:
 *                                 type: string
 *                                 example: College 2000 Group
 *                               isSystem:
 *                                 type: boolean
 *                                 example: false
 *                         commentCount:
 *                           type: number
 *                           example: 2
 *                         oldCueNID:
 *                           type: string
 *                           example: exampleID1293019
 *                         season:
 *                           type: string
 *                           example: spring
 *                         reactionCount:
 *                           type: number
 *                           example: 2
 *                         reactions:
 *                           type: array
 *                           items:
 *                             properties:
 *                               reactionEmoji:
 *                                 type: string
 *                                 example: U+2764
 *                               count:
 *                                 type: number
 *                                 example: 1
 *                               user:
 *                                 type: array
 *                                 items:
 *                                   properties:
 *                                     reactionID:
 *                                       type: string
 *                                       example: 4893y96375
 *                                     userID:
 *                                       type: string
 *                                       example: e6e6697f-6269-46c3-8c6f-d3f995669b6d
 *                                     name:
 *                                       type: string
 *                                       example: john paul
 *                                     createdAt:
 *                                       type: date
 *                                       example: 2021-08-06T18:30:00.000Z
 *                                     updatedAt:
 *                                       type: date
 *                                       example: 2021-08-06T18:30:00.000Z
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
 *                     example: Processing get memory list request.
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
 *                     example: Returned same copy get memory list response from cache.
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
 * /api/v1/memories/{memoryID}:
 *   patch:
 *     summary: Update Memory
 *     tags:
 *       - Memories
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
 *         name: memoryID
 *         schema:
 *          type: string
 *          example: 5x3608734y
 *          required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *                 title:
 *                   type: string
 *                   example: Muktagiri Trip
 *                   required: true
 *                 content:
 *                   type: string
 *                   example: Muktagiri Trip was awesome
 *                 isImage:
 *                   type: boolean
 *                   example: true
 *                 isDigitalArchive:
 *                   type: boolean
 *                   example: true
 *                 visibility:
 *                   type: integer
 *                   example: 1
 *                   description: Enum values [Private=1, SelectFriends=2, AllFriends = 3,Public = 4]
 *                 selectedFriends:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       name:
 *                         type: object
 *                         properties:
 *                           first:
 *                             type: string
 *                             example: Raman
 *                           last:
 *                             type: string
 *                             example: Singh
 *                       userID:
 *                         type: string
 *                         example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                       bio:
 *                         type: string
 *                         example: null
 *                       profilePictures:
 *                         type: string
 *                         example: ""
 *                       roleID:
 *                         type: integer
 *                         example: 1
 *                 location:
 *                   type: string
 *                   example: mumbai
 *                 hasTag:
 *                   type: boolean
 *                   example: true
 *                 tags:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: tagID1
 *                 allowComment:
 *                   type: boolean
 *                   example: true
 *                 isCollaborative:
 *                   type: boolean
 *                   example: true
 *                 collaborators:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       name:
 *                         type: object
 *                         properties:
 *                           first:
 *                             type: string
 *                             example: Raman
 *                           last:
 *                             type: string
 *                             example: Singh
 *                       userID:
 *                         type: string
 *                         example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                       bio:
 *                         type: string
 *                         example: null
 *                       profilePictures:
 *                         type: string
 *                         example: ""
 *                       roleID:
 *                         type: integer
 *                         example: 1
 *                       color:
 *                         type: string
 *                         example: ""
 *                       authorID:
 *                         type: string
 *                         example: ""
 *                 whoElseWasThere:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       name:
 *                         type: object
 *                         properties:
 *                           first:
 *                             type: string
 *                             example: Raman
 *                           last:
 *                             type: string
 *                             example: Singh
 *                       userID:
 *                         type: string
 *                         example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                       profilePictures:
 *                         type: string
 *                         example: ""
 *                       roleID:
 *                         type: integer
 *                         example: 1
 *                 previewImage:
 *                   type: string
 *                   example: imageURL
 *                 imageCount:
 *                   type: integer
 *                   example: 1
 *                 promptType:
 *                   type: integer
 *                   example: 1
 *                   description: Enum values [General=1, Internal=2]
 *                 prompt:
 *                   type: object
 *                   properties:
 *                     promptID:
 *                       type: string
 *                       example: 9x834x0347
 *                     promptQuestion:
 *                       type: string
 *                       example: Describe what your perfect day looks like
 *                     alternatePromptTitle:
 *                       type: string
 *                       example: Your Beautiful Day
 *                     memoryTitle:
 *                       type: string
 *                       example: Day to Remember
 *                     image:
 *                       type: String
 *                       example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                     isChallengePrompt:
 *                       type: boolean
 *                       example: false
 *                     challengeName:
 *                       type: string
 *                       example: ""
 *                     challengePromptPosition:
 *                       type: integer
 *                       example: null
 *                 status:
 *                   type: integer
 *                   example: 1
 *                   description: Enum values [Publish=1, Drafts=2, Archive = 3, Deleted = 4]
 *                 mindpopID:
 *                   type: string
 *                   example: 3x53x74304
 *                 author:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: object
 *                       properties:
 *                         first:
 *                           type: string
 *                           example: Raman
 *                         last:
 *                           type: string
 *                           example: Singh
 *                     userID:
 *                       type: string
 *                       example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                     profilePictures:
 *                       type: string
 *                       example: ""
 *                     roleID:
 *                       type: integer
 *                       example: 1
 *                 occurred:
 *                   type: date
 *                   example: 2021-08-06T18:30:00.000Z
 *                   required: true
 *                 collections:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       collectionID:
 *                         type: string
 *                         example: 8x53x74304
 *                       memoryID:
 *                         type: string
 *                         example: 7x53x74701
 *                       name:
 *                         type: string
 *                         xample: College 2000 Group
 *                       isSystem:
 *                        type: boolean
 *                        xample: false
 *                 oldCueNID:
 *                   type: string
 *                   example: exampleID1293019
 *
 *     responses:
 *       '200':
 *         description: update memory success response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     memoryID:
 *                       type: string
 *                       example: 8x53x74304
 *                     title:
 *                       type: string
 *                       example: Muktagiri Trip
 *                       required: true
 *                     body:
 *                       type: object
 *                       properties:
 *                         content:
 *                           type: string
 *                           example: Muktagiri Trip was awesome
 *                         preview:
 *                           type: string
 *                           example: Muktagiri Trip was
 *                     isImage:
 *                       type: boolean
 *                       example: true
 *                     isDigitalArchive:
 *                       type: boolean
 *                       example: true
 *                     visibility:
 *                       type: integer
 *                       example: 123
 *                       description: Enum values [Private=1, SelectFriends=2, AllFriends = 3,Public = 4]
 *                     location:
 *                       type: object
 *                       properties:
 *                         name:
 *                           type: string
 *                           example: Mumbai
 *                         coordinates:
 *                           type: object
 *                           properties:
 *                             x:
 *                               type: number
 *                               example: 31256
 *                             y:
 *                               type: number
 *                               example: 45454
 *                     hasTag:
 *                       type: boolean
 *                       example: true
 *                     tags:
 *                       type: array
 *                       items:
 *                         type: string
 *                         example: tagID1
 *                     allowComment:
 *                       type: boolean
 *                       example: true
 *                     isCollaborative:
 *                       type: boolean
 *                       example: true
 *                     whoElseWasThere:
 *                       type: array
 *                       items:
 *                         type: string
 *                         example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                     collaborators:
 *                       type: array
 *                       items:
 *                         type: string
 *                         example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                     previewImage:
 *                       type: string
 *                       example: imageURL
 *                     imageCount:
 *                       type: integer
 *                       example: 1
 *                     promptType:
 *                       type: integer
 *                       example: 1
 *                       description: Enum values [General=1, Internal=2]
 *                     promptID:
 *                       type: string
 *                       example: y953x74304
 *                     status:
 *                       type: integer
 *                       example: 1
 *                       description: Enum values [Publish=1, Drafts=2, Archive = 3, Deleted = 4]
 *                     mindpopID:
 *                       type: string
 *                       example: 8x53x04304
 *                     author:
 *                       type: string
 *                       example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                     date:
 *                       type: object
 *                       properties:
 *                         occurred:
 *                           type: date
 *                           example: 2021-08-06T18:30:00.000Z
 *                         published:
 *                           type: date
 *                           example: 2021-08-06T18:30:00.000Z
 *                         updated:
 *                           type: date
 *                           example: 2021-08-06T18:30:00.000Z
 *                         created:
 *                           type: date
 *                           example: 2021-08-06T18:30:00.000Z
 *                     selectedFriends:
 *                       type: array
 *                       items:
 *                         type: string
 *                         example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                     oldCueNID:
 *                       type: string
 *                       example: exampleID1293019
 *                 message:
 *                   type: string
 *                   example: Memory updated successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 *
 *       '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing update memory request.
 *       '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy update memory response from cache.
 *
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *       '401':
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
 *       '403':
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
 *       '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *       '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *       '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *       '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *       '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for update memory.
 *       '500':
 *           description: Internal Server Error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Internal Server Error
 *   get:
 *     summary: Get Memory with memoryID
 *     tags:
 *       - Memories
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
 *         name: memoryID
 *         schema:
 *          type: string
 *          example: 5x3608734y
 *          required: true
 *     responses:
 *       '200':
 *         description: get memory success response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     memoryID:
 *                       type: string
 *                       example: 8x53x74304
 *                     title:
 *                       type: string
 *                       example: Muktagiri Trip
 *                       required: true
 *                     body:
 *                       type: object
 *                       properties:
 *                         content:
 *                           type: string
 *                           example: Muktagiri Trip was awesome
 *                         preview:
 *                           type: string
 *                           example: Muktagiri Trip was
 *                     isImage:
 *                       type: boolean
 *                       example: true
 *                     isDigitalArchive:
 *                       type: boolean
 *                       example: true
 *                     visibility:
 *                       type: integer
 *                       example: 123
 *                       description: Enum values [Private=1, SelectFriends=2, AllFriends = 3,Public = 4]
 *                     location:
 *                       type: object
 *                       properties:
 *                         name:
 *                           type: string
 *                           example: Mumbai
 *                         coordinates:
 *                           type: object
 *                           properties:
 *                             x:
 *                               type: number
 *                               example: 31256
 *                             y:
 *                               type: number
 *                               example: 45454
 *                     hasTag:
 *                       type: boolean
 *                       example: true
 *                     media:
 *                       type: object
 *                       properties:
 *                         images:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: string
 *                                 example: image name
 *                               alt:
 *                                 type: string
 *                                 example: image title
 *                               title:
 *                                 type: string
 *                                 example: image title
 *                               thumbnails:
 *                                 type: object
 *                                 properties:
 *                                   400:
 *                                     type: string
 *                                     example: https://msm-dev-media.s3.amazonaws.com/511/2084/images/thumb_400_2084.jpg
 *                                   original:
 *                                     type: string
 *                                     example: https://msm-dev-media.s3.amazonaws.com/511/2084/images/2084.jpg
 *                         pdfs:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: string
 *                                 example: pdf name
 *                               alt:
 *                                 type: string
 *                                 example: pdf title
 *                               title:
 *                                 type: string
 *                                 example: pdf title
 *                               thumbnails:
 *                                 type: object
 *                                 properties:
 *                                   original:
 *                                     type: string
 *                                     example: https://msm-dev-media.s3.amazonaws.com/511/2085/pdf/2085.pdf
 *                         audios:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: string
 *                                 example: audio name
 *                               alt:
 *                                 type: string
 *                                 example: audio title
 *                               title:
 *                                 type: string
 *                                 example: audio title
 *                               thumbnails:
 *                                 type: object
 *                                 properties:
 *                                   original:
 *                                     type: string
 *                                     example: https://msm-dev-media.s3.amazonaws.com/511/2088/audio/2088.mp3
 *                     tags:
 *                       type: array
 *                       items:
 *                         type: string
 *                         example: tagID1
 *                     allowComment:
 *                       type: boolean
 *                       example: true
 *                     isCollaborative:
 *                       type: boolean
 *                       example: true
 *                     whoElseWasThere:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: object
 *                             properties:
 *                               first:
 *                                 type: string
 *                                 example: Raman
 *                               last:
 *                                 type: string
 *                                 example: Singh
 *                           userID:
 *                             type: string
 *                             example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                           profilePictures:
 *                             type: string
 *                             example: ""
 *                     collaborators:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: object
 *                             properties:
 *                               first:
 *                                 type: string
 *                                 example: Raman
 *                               last:
 *                                 type: string
 *                                 example: Singh
 *                           userID:
 *                             type: string
 *                             example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                           bio:
 *                             type: string
 *                             example: null
 *                           profilePictures:
 *                             type: string
 *                             example: ""
 *                           roleID:
 *                             type: integer
 *                             example: 1
 *                           color:
 *                             type: string
 *                             example: ""
 *                           authorID:
 *                             type: string
 *                             example: ""
 *                     previewImage:
 *                       type: string
 *                       example: imageURL
 *                     imageCount:
 *                       type: integer
 *                       example: 1
 *                     promptType:
 *                       type: integer
 *                       example: 1
 *                       description: Enum values [General=1, Internal=2]
 *                     prompt:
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
 *                         image:
 *                           type: String
 *                           example: https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg
 *                         isChallengePrompt:
 *                           type: boolean
 *                           example: false
 *                         challengeName:
 *                           type: string
 *                           example: ""
 *                         challengePromptPosition:
 *                           type: integer
 *                           example: null
 *                     status:
 *                       type: integer
 *                       example: 1
 *                       description: Enum values [Publish=1, Drafts=2, Archive = 3, Deleted = 4]
 *                     mindpopID:
 *                       type: string
 *                       example: 8x53x74304
 *                     author:
 *                       type: object
 *                       properties:
 *                         name:
 *                           type: object
 *                           properties:
 *                             first:
 *                               type: string
 *                               example: Raman
 *                             last:
 *                               type: string
 *                               example: Singh
 *                         userID:
 *                           type: string
 *                           example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                         bio:
 *                           type: string
 *                           example: null
 *                         profilePictures:
 *                           type: string
 *                           example: ""
 *                         roleID:
 *                           type: integer
 *                           example: 1
 *                     date:
 *                       type: object
 *                       properties:
 *                         occurred:
 *                           type: date
 *                           example: 2021-08-06T18:30:00.000Z
 *                         published:
 *                           type: date
 *                           example: 2021-08-06T18:30:00.000Z
 *                         updated:
 *                           type: date
 *                           example: 2021-08-06T18:30:00.000Z
 *                         created:
 *                           type: date
 *                           example: 2021-08-06T18:30:00.000Z
 *                     selectedFriends:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: object
 *                             properties:
 *                               first:
 *                                 type: string
 *                                 example: Raman
 *                               last:
 *                                 type: string
 *                                 example: Singh
 *                           userID:
 *                             type: string
 *                             example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                           bio:
 *                             type: string
 *                             example: null
 *                           profilePictures:
 *                             type: string
 *                             example: ""
 *                           roleID:
 *                             type: integer
 *                             example: 1
 *                     commentCount:
 *                       type: number
 *                       example: 2
 *                     oldCueNID:
 *                       type: string
 *                       example: exampleID1293019
 *                     season:
 *                       type: string
 *                       example: spring
 *                     reactionCount:
 *                       type: number
 *                       example: 2
 *                     reactions:
 *                       type: array
 *                       items:
 *                         properties:
 *                           reactionEmoji:
 *                             type: string
 *                             example: U+2764
 *                           count:
 *                             type: number
 *                             example: 1
 *                           user:
 *                             type: array
 *                             items:
 *                               properties:
 *                                 reactionID:
 *                                   type: string
 *                                   example: 4893y96375
 *                                 userID:
 *                                   type: string
 *                                   example: e6e6697f-6269-46c3-8c6f-d3f995669b6d
 *                                 name:
 *                                   type: string
 *                                   example: john paul
 *                                 createdAt:
 *                                   type: date
 *                                   example: 2021-08-06T18:30:00.000Z
 *                                 updatedAt:
 *                                   type: date
 *                                   example: 2021-08-06T18:30:00.000Z
 *                 message:
 *                   type: string
 *                   example: Data fetched successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 *
 *       '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing get memory with memoryID request.
 *
 *       '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy get memory with memoryID response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *       '401':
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
 *       '403':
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
 *       '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *       '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *       '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *       '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *       '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for get memory with memoryID.
 *       '500':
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
 *     summary: Delete Memory
 *     tags:
 *       - Memories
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
 *         name: memoryID
 *         schema:
 *          type: string
 *          example: 5x3608734y
 *          required: true
 *     responses:
 *       '200':
 *         description: delete memory success response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                 message:
 *                   type: string
 *                   example: Memory deleted successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 *
 *       '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing delete memory request.
 *
 *       '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy delete memory response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *       '401':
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
 *       '403':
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
 *       '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *       '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *       '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *       '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *       '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for delete memory.
 *       '500':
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
 * /api/v1/memories/permanent/{memoryID}:
 *   delete:
 *     summary: Delete Memory Permanently
 *     tags:
 *       - Memories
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
 *         name: memoryID
 *         schema:
 *          type: string
 *          example: 8x53x74351
 *          required: true
 *     responses:
 *       '200':
 *         description: delete memory success response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                 message:
 *                   type: string
 *                   example: Memory deleted successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 *
 *       '201':
 *           description: Created
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The request to delete memory permanently fulfilled and resource created. A URI for the created resource is returned in the Location header.
 *
 *       '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing delete memory permanently request.
 *
 *       '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy delete memory permanently response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect delete memory permanently request.
 *       '401':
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
 *       '403':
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
 *       '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *       '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *       '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *       '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *       '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for delete memory permanently.
 *       '500':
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
 * /api/v1/memories/{memoryID}/collaborator/:
 *   get:
 *     summary: Get Memory Collaborators
 *     tags:
 *       - Memory Collaborators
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
 *       - in: query
 *         name: status
 *         schema:
 *          type: integer
 *          example: 0
 *       - in: path
 *         name: memoryID
 *         schema:
 *          type: string
 *          example: 5x3608734y
 *          required: true
 *     responses:
 *       '200':
 *         description: get memory collaborators success response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     memoryID:
 *                       type: string
 *                       example: 8x53x74304
 *                     color:
 *                       type: string
 *                       example: e60000
 *                     status:
 *                       type: integer
 *                       example: 0
 *                       description: Enum values [Active = 0, Contributed = 1, Removed = 2, Left = 3, Rejoined = 4]
 *                     reminded:
 *                       type: integer
 *                       example: 0
 *                     date:
 *                       type: object
 *                       properties:
 *                         lastActionDate:
 *                           type: date
 *                           example: 2022-08-18T11:47:35.000Z
 *                         updated:
 *                           type: date
 *                           example: 2022-08-18T11:47:35.000Z
 *                         created:
 *                           type: date
 *                           example: 2022-08-18T11:47:35.000Z
 *                     userInfo:
 *                       type: object
 *                       properties:
 *                         name:
 *                           type: object
 *                           properties:
 *                             first:
 *                               type: string
 *                               example: Raman
 *                             last:
 *                               type: string
 *                               example: Singh
 *                         userID:
 *                           type: string
 *                           example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                         bio:
 *                           type: string
 *                           example: About me
 *                         email:
 *                           type: string
 *                           example: john@mail.com
 *                         profilePictures:
 *                           type: object
 *                           properties:
 *                             upload:
 *                               type: string
 *                               example: Image Url
 *                             google:
 *                               type: string
 *                               example: Image Url
 *                             apple:
 *                               type: string
 *                               example: Image Url
 *                         lastLogin:
 *                           type: date
 *                           example: 2022-07-06T06:35:03.000Z
 *                         roleID:
 *                           type: integer
 *                           example: 1
 *                         referralCode:
 *                           type: string
 *                           example: cognito_v4mpg
 *                         refferedBy:
 *                           type: string
 *                           example: User Object
 *                         status:
 *                           type: integer
 *                           example: 1
 *                         address:
 *                           type: object
 *                           properties:
 *                             line1:
 *                               type: string
 *                               example: address 1
 *                             line2:
 *                               type: string
 *                               example: address 2
 *                             city:
 *                               type: string
 *                               example: Mumbai
 *                             state:
 *                               type: string
 *                               example: Maharashtra
 *                             country:
 *                               type: string
 *                               example: India
 *                             zip:
 *                               type: string
 *                               example: 400001
 *                             coordinates:
 *                               type: object
 *                               properties:
 *                                 x:
 *                                   type: number
 *                                   example: 22.123312
 *                                 y:
 *                                   type: number
 *                                   example: 21.188881
 *                         createdAt:
 *                           type: date
 *                           example: 2022-07-06T06:34:24.000Z
 *                         updatedAt:
 *                           type: date
 *                           example: 2022-07-06T06:34:24.000Z
 *                 message:
 *                   type: string
 *                   example: Data fetched successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 *
 *       '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing get memory collaborators request.
 *
 *       '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy get memory collaborators response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *       '401':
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
 *       '403':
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
 *       '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *       '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *       '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *       '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *       '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for get memory collaborators.
 *       '500':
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
 * /api/v1/memories/{memoryID}/collections/:
 *     post:
 *       summary: Add memory into collections
 *       tags:
 *         - Memories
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
 *           name: memoryID
 *           schema:
 *            type: string
 *            example: 5x3608734y
 *            required: true
 *
 *       requestBody:
 *        required: true
 *        content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                   collectionID:
 *                     type: array
 *                     items:
 *                       type: string
 *                       example: z76395x390
 *       responses:
 *         '200':
 *           description: Memory collection success response
 *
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
 *                         collectionID:
 *                           type: string
 *                           example: z76395x390
 *                         memoryID:
 *                           type: string
 *                           example: 8x53x74304
 *                         updatedAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         createdAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         name:
 *                           type: string
 *                           example: my collection
 *                         isSystem:
 *                           type: boolean
 *                           example: false
 *                   message:
 *                     type: string
 *                     example: Memory added in collection successfully.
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
 *                     example: Processing add memory into collections request.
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
 *                     example: Returned same copy add memory into collections response from cache.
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
 *                     example: Too many requests for add memory into collections.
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
 *       summary: Remove memory from collections
 *       tags:
 *         - Memories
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
 *           name: memoryID
 *           schema:
 *            type: string
 *            example: 5x3608734y
 *            required: true
 *
 *       requestBody:
 *        required: true
 *        content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                   collectionID:
 *                     type: array
 *                     items:
 *                       type: string
 *                       example: z76395x390
 *       responses:
 *         '200':
 *           description: Memory collection success response
 *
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
 *                         collectionID:
 *                           type: string
 *                           example: z76395x390
 *                         memoryID:
 *                           type: string
 *                           example: 8x53x74304
 *                         updatedAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         createdAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                   message:
 *                     type: string
 *                     example: Memory removed from the collections.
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
 *                     example: Processing remove memory from collections request.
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
 *                     example: Returned same copy for remove memory from collections response from cache.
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
 *                     example: Too many requests for remove memory from collections.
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
 *     get:
 *       summary: Get memory collections which it belongs
 *       tags:
 *         - Memories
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
 *           name: memoryID
 *           schema:
 *            type: string
 *            example: 8x53x74304
 *            required: true
 *
 *       responses:
 *         '200':
 *           description: memory collections success response
 *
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
 *                         collectionID:
 *                           type: string
 *                           example: z76395x390
 *                         name:
 *                           type: string
 *                           example: College Memories
 *                         memoryID:
 *                           type: string
 *                           example: 8x53x74304
 *                         memoryTitle:
 *                           type: string
 *                           example: New Rock Tracking return 2
 *                         isSystem:
 *                           type: boolean
 *                           example: false
 *                         isDefault:
 *                           type: boolean
 *                           example: false
 *                         status:
 *                           type: integer
 *                           example: 2
 *                         author:
 *                           type: string
 *                           example: 12abb771-15a7-48e3-b95b-a17617eabaeb
 *                         isCollaborator:
 *                           type: boolean
 *                           example: false
 *                         daysLeftToAutoDelete:
 *                           type: integer
 *                           example: 30
 *                         date:
 *                           type: object
 *                           properties:
 *                             occurred:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                             published:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                             updated:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
 *                             created:
 *                               type: date
 *                               example: 2021-08-06T18:30:00.000Z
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
 *                     example: Processing get memory collections request.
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
 *                     example: Returned same copy for get memory collections response from cache.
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
 *                     example: Too many requests for get memory collections.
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
 * /api/v1/memories/listmemories:
 *   get:
 *     summary: Get title and status of user memories
 *     tags:
 *       - Memories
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
 *       - in: query
 *         name: orderBy
 *         schema:
 *          type: string
 *          example: title
 *       - in: query
 *         name: pageIndex
 *         schema:
 *          type: integer
 *          example: 0
 *       - in: query
 *         name: pageSize
 *         schema:
 *          type: integer
 *          example: 20
 *     responses:
 *       '200':
 *         description: get title list memories success response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       memoryID:
 *                         type: string
 *                         example: 753846739x
 *                       title:
 *                         type: string
 *                         example: Muktagiri Trip
 *                       status:
 *                         type: boolean
 *                         example: 1
 *                       date:
 *                         type: object
 *                         properties:
 *                           occurred:
 *                             type: date
 *                             example: 2021-08-06T18:30:00.000Z
 *                           published:
 *                             type: date
 *                             example: 2021-08-06T18:30:00.000Z
 *                           updated:
 *                             type: date
 *                             example: 2021-08-06T18:30:00.000Z
 *                           created:
 *                             type: date
 *                             example: 2021-08-06T18:30:00.000Z
 *
 *       '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing get title list memories request.
 *
 *       '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy for get title list memories response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Bad Request.
 *       '401':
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
 *       '403':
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
 *       '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *       '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *       '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *       '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *       '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for get title list memories.
 *       '500':
 *           description: Internal Server Error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Internal Server Error
 * /api/v1/memories/{memoryID}/collection/{collectionID}:
 *   patch:
 *     summary: Recover Memory
 *     tags:
 *       - Memories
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
 *         name: memoryID
 *         schema:
 *          type: string
 *          example: 5x3608734y
 *          required: true
 *       - in: path
 *         name: collectionID
 *         schema:
 *          type: string
 *          example: z76395x390
 *          required: true
 *
 *     responses:
 *       '200':
 *         description: recover memory success response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                 message:
 *                   type: string
 *                   example: Memory recovered successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 *       '201':
 *           description: Created
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The request to update memory fulfilled and resource created. A URI for the created resource is returned in the Location header.
 *
 *       '202':
 *           description: Accepted
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Processing update memory request.
 *       '304':
 *           description: Not Modified
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Returned same copy update memory response from cache.
 *
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect update memory request.
 *       '401':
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
 *       '403':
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
 *       '404':
 *           description: Not Found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: The requested route is not found.
 *       '405':
 *           description: Method Not Acceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect HTTP Method
 *       '406':
 *           description: Unacceptable
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Incorrect content type in Accept header
 *       '413':
 *           description: Payload too large
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: request size exceeded the limit
 *       '429':
 *           description: Too Many Requests
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Too many requests for update memory.
 *       '500':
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
 * /api/v1/memories/prompt/{promptID}/memories:
 *   get:
 *     summary: Get public memories for a prompt | Max 10 responses returned
 *     tags:
 *       - Memories
 *     parameters:
 *       - in: path
 *         name: promptID
 *         schema:
 *          type: string
 *          example: 8x53x4304z
 *          required: true
 *
 *     responses:
 *       '200':
 *         description: Public responses to prompt
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   memoryID:
 *                     type: string
 *                     example: 7639z8x390
 *                   title:
 *                     type: string
 *                     example: San Diego Trip
 *                   body:
 *                     type: object
 *                     example : "{'type': 'doc','content': [{'type': 'paragraph','content': [{'type': 'text','text': 'San Diego trip was awesome'}]}}"
 *                   memoryDate:
 *                     type: date
 *                     description: Memory Date
 *                     example: 2021-08-06T18:30:00.000Zx
 *                   createdAt:
 *                     type: date
 *                     description: Memory Created Date
 *                     example: 2021-08-06T18:30:00.000Z
 *       '500':
 *           description: Internal Server Error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Something went wrong
 * /api/v1/memories/memory/{oldMemoryID}:
 *   get:
 *     summary: Get new memoryID by old memoryID
 *     tags:
 *       - Memories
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
 *       - in: path
 *         name: oldMemoryID
 *         schema:
 *          type: string
 *          example: bXlfc3Rvcmllcy8xNDQ5ODc
 *          required: true
 *
 *     responses:
 *       '200':
 *         description: Response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 memoryID:
 *                   type: string
 *                   example: 7639z8x390
 *       '500':
 *           description: Internal Server Error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Something went wrong
 */
