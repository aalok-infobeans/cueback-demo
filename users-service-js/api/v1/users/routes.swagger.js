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
 *       example: 1
 *       required: true
 *     platform:
 *       in: header
 *       name: platform
 *       schema:
 *         type: integer
 *       example: 2
 *       required: true
 *     refreshtoken:
 *       in: header
 *       name: refreshtoken
 *       schema:
 *         type: string
 *       example: jwt refreshtoken
 *       required: true
 *
 * /api/v1/users/:
 *   get:
 *     summary: Get user details
 *     tags:
 *       - Users Account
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
 *         name: refreshtoken
 *         schema:
 *           $ref: '#/components/parameters/refreshtoken'
 *       - in: query
 *         name: status
 *         schema:
 *          type: integer
 *          example: 1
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
 *
 *     responses:
 *       '200':
 *         description: Get user detail response
 *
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
 *                       name:
 *                         type: object
 *                         properties:
 *                           first:
 *                             type: string
 *                             example: John
 *                           last:
 *                             type: string
 *                             example: Kelvin
 *                       userID:
 *                         type: string
 *                         example: 78a2be4b-786c-4199-9103-e6c3d1d0ee51
 *                       roleID:
 *                         type: integer
 *                         example: 1
 *                       status:
 *                         type: integer
 *                         description: Enum values [InActive = 0, Active = 1, ActiveWithLimitedAccess = 4]
 *                         example: 1
 *                       email:
 *                         type: string
 *                         example: john@mail.com
 *                       bio:
 *                         type: string
 *                         example: null
 *                       profilePicture:
 *                         type: object
 *                         properties:
 *                           apple:
 *                             type: string
 *                             example: ''
 *                           google:
 *                             type: string
 *                             example: aws/s3/bucket/test.img
 *                           upload:
 *                             type: string
 *                             example: ''
 *                       createdAt:
 *                         type: string
 *                         example: 2022-07-01T09:30:21.000Z
 *                       updatedAt:
 *                         type: date
 *                         example: 2022-07-06T06:34:24.000Z
 *                       lastLogin:
 *                         type: string
 *                         example: null
 *                       referralCode:
 *                         type: string
 *                         example: cognito_v4mpg
 *                       refferedBy:
 *                         type: object
 *                         example: {}
 *                       address:
 *                         type: object
 *                         properties:
 *                           line1:
 *                             type: string
 *                             example: '-'
 *                           line2:
 *                             type: string
 *                             example: '-'
 *                           city:
 *                             type: string
 *                             example: '-'
 *                           state:
 *                             type: string
 *                             example: '-'
 *                           country:
 *                             type: string
 *                             example: '-'
 *                           zip:
 *                             type: string
 *                             example: '-'
 *                           coordinates:
 *                             type: object
 *                             properties:
 *                               x:
 *                                 type: boolean
 *                                 example: 0
 *                               y:
 *                                 type: boolean
 *                                 example: 0
 *                       birthYear:
 *                         type: number
 *                         example: 2020
 *                       lastActiveTime:
 *                         type: string
 *                         example: 2023-01-10T10:56:15.000Z
 *                       loginCount:
 *                         type: integer
 *                         example: 48
 *                       changePasswordForcefully:
 *                         type: boolean
 *                         example: true
 *                       isCollectionShared:
 *                         type: boolean
 *                         example: true
 *                       changeEmailRequest:
 *                          type: object
 *                          properties:
 *                            status: 
 *                              type: boolean
 *                              example: true
 *                            newEmail: 
 *                              type: string
 *                              example: test@gmail.com
 *                       isMsmUser:
 *                         type: boolean
 *                         example: true
 *                 message:
 *                   type: string
 *                   example: Data fetched successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 *                 page:
 *                   type: object
 *                   properties:
 *                     totalItems:
 *                       type: number
 *                       example: 1
 *                     totalPages:
 *                       type: number
 *                       example: 1
 *                     currentPage:
 *                       type: number
 *                       example: 0
 *                     pageSize:
 *                       type: number
 *                       example: 20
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
 *                     example: Processing get user details request.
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
 *                     example: Returned same copy for get user details response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example:  Bad Request.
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
 *                     example: Too many requests for get user details.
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
 *   patch:
 *     summary: Edit user profile
 *     tags:
 *       - Users Account
 *     parameters:
 *       - in: header
 *         name: apptype
 *         schema:
 *           type: string
 *         example: "0"
 *       - in: header
 *         name: platform
 *         schema:
 *           type: string
 *         example: "0"
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           type: string
 *         example: "en"
 *       - in: header
 *         name: refreshtoken
 *         schema:
 *           type: string
 *         example: "<refresh-token>"
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: "santosh.parate@infobeans.com"
 *               firstName:
 *                 type: string
 *                 example: "Santosh"
 *               lastName:
 *                 type: string
 *                 example: "Parate"
 *               birthYear:
 *                 type: string
 *                 example: "1993"
 *               profilePictureProviderName:
 *                 type: string
 *                 example: "upload"
 *               profilePictureImage:
 *                 type: string
 *                 format: binary
 *               identityProviderName:
 *                 type: string
 *                 example: apple
 *     responses:
 *       '200':
 *         description: User profile
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   example: {}
 *                 message:
 *                   type: string
 *                   example: User profile updated successfully.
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
 *                     example: Processing edit user profile request.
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
 *                     example: Returned same copy for edit user profile response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example:  Bad Request.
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
 *                     example: Too many requests for edit user profile.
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
 
 * /api/v1/users/config/:
 *   patch:
 *     summary: Update user config
 *     tags:
 *       - Users Account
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
 *      required: true
 *      content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *                 introductoryData:
 *                   type: boolean
 *                   example: false
 *                   required: true
 *
 *     responses:
 *       '200':
 *         description: user config updated success response
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   example: {}
 *                 message:
 *                   type: string
 *                   example: Data updated successfully.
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
 *                     example: Processing update user config request.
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
 *                     example: Returned same copy for update user config response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example:  Bad Request.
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
 *                     example: Too many requests for update user config.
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
 * /api/v1/users/profilepicture/{uid-of-image}:
 *     get:
 *       tags:
 *         - Users Account
 *       summary: Get user profile picture
 *       parameters:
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
 *       - in: path
 *         name: uid-of-image
 *         type: string
 *         example: e2da83e2-e81a-4fc7-93ba-dd54f16d0c0d
 *         required: true
 *
 *       responses:
 *         '200':
 *           description: User profile picture data
 *           content:
 *             image/jpeg:
 *               schema:
 *                 type: string
 *                 format: binary
 *         '401':
 *           description: UnAuthorized
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Id Token or Refresh Token or Platform is missing from header
 *
 * /api/v1/users/profilepicture:
 *   delete:
 *     tags:
 *       - Users Account
 *     summary: Delete user profile picture
 *     parameters:
 *     - in: header
 *       name: appType
 *       schema:
 *         $ref: '#/components/parameters/appType'
 *     - in: header
 *       name: platform
 *       schema:
 *         $ref: '#/components/parameters/platform'
 *     - in: header
 *       name: Accept-Language
 *       schema:
 *         $ref: '#/components/parameters/Accept-Language'
 *     - in: header
 *       name: refreshtoken
 *       schema:
 *         $ref: '#/components/parameters/refreshtoken'
 *
 *     responses:
 *       '200':
 *         description: User profile
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   example: {}
 *                 message:
 *                   type: string
 *                   example: Profile picture has been deleted successfully..
 *                 code:
 *                   type: number
 *                   example: 200
 *       '401':
 *         description: UnAuthorized
 *         content:
 *           application/json:
 *            schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Id Token or Refresh Token or Platform is missing from header
 *
 * /api/v1/users/updatelogincount/:
 *   patch:
 *     summary: Update user login count
 *     tags:
 *       - Users Account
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
 *     responses:
 *       '200':
 *         description: user login count update success response
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   example: {}
 *                 message:
 *                   type: string
 *                   example: Data updated successfully.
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
 *                     example: Processing update user login request.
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
 *                     example: Returned same copy for update user login response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example:  Bad Request.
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
 *                     example: Too many requests for update user login.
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
 * /api/v1/users/savebackgroundimage:
 *   post:
 *     summary: Save invite background image 
 *     tags:
 *       - Users Account
 *     parameters:
 *       - in: header
 *         name: apptype
 *         schema:
 *           type: string
 *         example: "0"
 *       - in: header
 *         name: platform
 *         schema:
 *           type: string
 *         example: "0"
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           type: string
 *         example: "en"
 *       - in: header
 *         name: refreshtoken
 *         schema:
 *           type: string
 *         example: "<refresh-token>"
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               inviteBackgroundImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       '200':
 *         description: Background image saved success response 
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   example: {}
 *                 message:
 *                   type: string
 *                   example: Image uploaded and saved successfully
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
 *                     example: Processing save background image request.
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
 *                     example: Returned same copy for save background image response from cache.
 *       '400':
 *           description: Bad Request
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example:  Bad Request.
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
 *                     example: Too many requests for save background image.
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
 * /api/v1/users/removeunsubscriber:
 *   patch:
 *     tags:
 *       - Users Account
 *     summary: Remove user from unsubscribe group (sendgrid)
 *     parameters:
 *     - in: header
 *       name: appType
 *       schema:
 *         $ref: '#/components/parameters/appType'
 *     - in: header
 *       name: platform
 *       schema:
 *         $ref: '#/components/parameters/platform'
 *     - in: header
 *       name: Accept-Language
 *       schema:
 *         $ref: '#/components/parameters/Accept-Language'
 *     - in: header
 *       name: refreshtoken
 *       schema:
 *         $ref: '#/components/parameters/refreshtoken'
 * 
 *     requestBody:
 *      required: true
 *      content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *                 emailID:
 *                   type: string
 *                   example: abc@gmail.com
 *                   required: true
 *                 notificationName:
 *                   type: string
 *                   example: writingReminder/promptRecommendation
 *                   required: true
 *
 *     responses:
 *       '200':
 *         description: User remove from unsubscribe group success response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: number
 *                   example: 204
 *                 message:
 *                   type: string
 *                   example: Successfully deleted
 *                 code:
 *                   type: number
 *                   example: 200
 *       '401':
 *         description: UnAuthorized
 *         content:
 *           application/json:
 *            schema:
 *              type: object
 *              properties:
 *                message:
 *                  type: string
 *                  example: Id Token or Refresh Token or Platform is missing from header
 * 
 * /api/v1/users/backgroundimage/{userId}:
 *   get:
 *     tags:
 *       - Users Account
 *     summary: Get invite background image
 *     parameters:
 *     - in: header
 *       name: appType
 *       schema:
 *         $ref: '#/components/parameters/appType'
 *     - in: header
 *       name: platform
 *       schema:
 *         $ref: '#/components/parameters/platform'
 *     - in: header
 *       name: Accept-Language
 *       schema:
 *         $ref: '#/components/parameters/Accept-Language'
 *     - in: header
 *       name: refreshtoken
 *       schema:
 *         $ref: '#/components/parameters/refreshtoken'
 *     - in: path
 *       name: userId
 *       type: string
 *       example: e2da83e2-e81a-4fc7-93ba-dd54f16d0c0d
 *       required: true
 *     responses:
 *       '200':
 *         description: Invite background image data
 *         content:
 *           image/jpeg:
 *             schema:
 *               type: string
 *               format: binary
 *       '401':
 *         description: UnAuthorized
 *         content:
 *           application/json:
 *            schema:
 *              type: object
 *              properties:
 *                message:
 *                  type: string
 *                  example: Id Token or Refresh Token or Platform is missing from header
 * /api/v1/users/reset-bg-image:
 *   patch:
 *     tags:
 *       - Users Account
 *     summary: Reset invite background image
 *     parameters:
 *     - in: header
 *       name: appType
 *       schema:
 *         $ref: '#/components/parameters/appType'
 *     - in: header
 *       name: platform
 *       schema:
 *         $ref: '#/components/parameters/platform'
 *     - in: header
 *       name: Accept-Language
 *       schema:
 *         $ref: '#/components/parameters/Accept-Language'
 *     - in: header
 *       name: refreshtoken
 *       schema:
 *         $ref: '#/components/parameters/refreshtoken'
 *     responses:
 *       '200':
 *         description: Invite background image data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   example: {}
 *                 message:
 *                   type: string
 *                   example: Data updated successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 *       '401':
 *         description: UnAuthorized
 *         content:
 *           application/json:
 *            schema:
 *              type: object
 *              properties:
 *                message:
 *                  type: string
 *                  example: Id Token or Refresh Token or Platform is missing from header
 * 
 * /api/v1/users/send-invitation/{token}:
 *   get:
 *     tags:
 *       - Users Account
 *     summary: Get referral invite details
 *     parameters:
 *     - in: header
 *       name: appType
 *       schema:
 *         $ref: '#/components/parameters/appType'
 *     - in: header
 *       name: platform
 *       schema:
 *         $ref: '#/components/parameters/platform'
 *     - in: header
 *       name: Accept-Language
 *       schema:
 *         $ref: '#/components/parameters/Accept-Language'
 *     - in: header
 *       name: refreshtoken
 *       schema:
 *         $ref: '#/components/parameters/refreshtoken'
 *     - in: path
 *       name: token
 *       type: string
 *       example: YzBiZWM4ODItZjU1Zi00N2M1LWE1N2EtMjI5MDU0ODE4MmZmOnNocmFkaGhhaw==
 *       required: true
 *     responses:
 *       '200':
 *         description: Invite background image detail
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     fullName:
 *                       type: string
 *                       example: Abc
 *                     referralCode:
 *                       type: string
 *                       example: cognito_yaebdf
 *                     inviteBackgroundImage:
 *                       type: string
 *                       example: https://msm-dev-image-storage.s3.amazonaws.com/invite-background-image/e2da83e2-e81a-4fc7-93ba-dd54f16d0c0d-1686815995372.jpeg
 *                     profilePictureImage:
 *                       type: string
 *                       example: https://dev-user.api.mystoriesmatter.com/api/v1/users/profilepicture/8cc783e8-49da-4840-8f08-3e9f34b2c96d
 *                     referralID:
 *                       type: string
 *                       example: c0bec882-f55f-47c5-a57a-2290548182ff
 *                 message:
 *                   type: string
 *                   example: Data updated successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 * 
 *       '400':
 *         description: Bad Request
 *         content:
 *           application/json:
 *            schema:
 *              type: object
 *              properties:
 *                code:
 *                  type: number
 *                  example: 400
 *                message: 
 *                  type:  string
 *                  example: Referral code does not match with user record
 *                customErrorCode:
 *                  type: string
 *                  example: ""
 *       '401':
 *         description: UnAuthorized
 *         content:
 *           application/json:
 *            schema:
 *              type: object
 *              properties:
 *                message:
 *                  type: string
 *                  example: Id Token or Refresh Token or Platform is missing from header
 * 
 * /api/v1/users/navigation-details:
 *   get:
 *     tags:
 *       - Users Account
 *     summary: Get user navigation details
 *     parameters:
 *     - in: header
 *       name: appType
 *       schema:
 *         $ref: '#/components/parameters/appType'
 *     - in: header
 *       name: platform
 *       schema:
 *         $ref: '#/components/parameters/platform'
 *     - in: header
 *       name: Accept-Language
 *       schema:
 *         $ref: '#/components/parameters/Accept-Language'
 *     - in: header
 *       name: refreshtoken
 *       schema:
 *         $ref: '#/components/parameters/refreshtoken'
 *     responses:
 *       '200':
 *         description: Navigation Tab Details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     friendTab:
 *                       type: boolean
 *                       example: true
 *                     notificationTab:
 *                       type: boolean
 *                       example: true
 *                 message:
 *                   type: string
 *                   example: Data fetched successfully.
 *                 code:
 *                   type: number
 *                   example: 200
 * 
 *       '400':
 *         description: Bad Request
 *         content:
 *           application/json:
 *            schema:
 *              type: object
 *              properties:
 *                code:
 *                  type: number
 *                  example: 400
 *                message: 
 *                  type:  string
 *                  example: Referral code does not match with user record
 *                customErrorCode:
 *                  type: string
 *                  example: ""
 *       '401':
 *         description: UnAuthorized
 *         content:
 *           application/json:
 *            schema:
 *              type: object
 *              properties:
 *                message:
 *                  type: string
 *                  example: Id Token or Refresh Token or Platform is missing from header
 * 
 * 
 * /api/v1/users/add-to-collaboration-list:
 *   put:
 *     tags:
 *       - Users Account
 *     summary: Add user to collaboration list in sendgrid.
 *     parameters:
 *     - in: header
 *       name: appType
 *       schema:
 *         $ref: '#/components/parameters/appType'
 *     - in: header
 *       name: platform
 *       schema:
 *         $ref: '#/components/parameters/platform'
 *     - in: header
 *       name: Accept-Language
 *       schema:
 *         $ref: '#/components/parameters/Accept-Language'
 *     - in: header
 *       name: refreshtoken
 *       schema:
 *         $ref: '#/components/parameters/refreshtoken'
 *     responses:
 *       '200':
 *         description: User subscription collaboration list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   example: {}
 *                 message:
 *                   type: string
 *                   example: User added to collaboration list
 *                 code:
 *                   type: number
 *                   example: 200
 * 
 *       '400':
 *         description: Bad Request
 *         content:
 *           application/json:
 *            schema:
 *              type: object
 *              properties:
 *                code:
 *                  type: number
 *                  example: 400
 *                message: 
 *                  type:  string
 *                  example: Referral code does not match with user record
 *                customErrorCode:
 *                  type: string
 *                  example: ""
 *       '401':
 *         description: UnAuthorized
 *         content:
 *           application/json:
 *            schema:
 *              type: object
 *              properties:
 *                message:
 *                  type: string
 *                  example: Id Token or Refresh Token or Platform is missing from header
 */
