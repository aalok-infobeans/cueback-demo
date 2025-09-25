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
 *   /api/v1/collections/:
 *     post:
 *       summary: Create Collection
 *       tags:
 *         - Collection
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
 *                   name:
 *                     type: string
 *                     example: College Memories
 *                     required: true
 *                   parentID:
 *                     type: string
 *                     example: null
 *                     required: true
 *                   isDefault:
 *                     type: boolean
 *                     example: true
 *                     required: true
 *                   memoryID:
 *                     type: array
 *                     items:
 *                       type: number
 *                     example: ["6y4305430x","6y43054388"]
 *                   isBook:
 *                     type: boolean
 *                     example: true
 *                     required: false
 *                   isBookOrdered:
 *                     type: boolean
 *                     example: true
 *       responses:
 *         '200':
 *           description: Collection success response
 *
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     properties:
 *                       collectionID:
 *                         type: string
 *                         example: 6y4305430x
 *                       name:
 *                         type: string
 *                         example: College Memories
 *                       userID:
 *                         type: string
 *                         example: f358c09d-dbf4-44b6-b3e1-9bc6b6021f00
 *                       parentID:
 *                         type: string
 *                         example: null
 *                       isDefault:
 *                         type: boolean
 *                         example: true
 *                       isBook:
 *                         type: boolean
 *                         example: true
 *                       isBookOrdered:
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
 *                     example: Collection added successfully.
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
 *                     example: Processing create collection request.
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
 *                     example: Returned same copy create collection response from cache.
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
 *                     example: Too many requests for create collection.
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
 *       summary: Get All Collection List
 *       tags:
 *         - Collection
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
 *       responses:
 *         '200':
 *           description: Collection success response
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
 *                           example: 6y4305430x
 *                         name:
 *                           type: string
 *                           example: College Memories
 *                         userID:
 *                           type: string
 *                           example: f358c09d-dbf4-44b6-b3e1-9bc6b6021f00
 *                         parentID:
 *                           type: string
 *                           example: null
 *                         isDefault:
 *                           type: boolean
 *                           example: true
 *                         isBook:
 *                           type: boolean
 *                           example: true
 *                         isBookOrdered:
 *                           type: boolean
 *                           example: false
 *                         updatedAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         createdAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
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
 *                     example: Processing get collections list request.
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
 *                     example: Returned same copy get collections list response from cache.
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
 *                     example: Too many requests for get collections list.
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
 *   /api/v1/collections/{collectionID}:
 *     patch:
 *       summary: Update Collection
 *       tags:
 *         - Collection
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
 *           name: collectionID
 *           type: string
 *           example: 6y4305430x
 *           required: true
 *
 *       requestBody:
 *        required: true
 *        content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                   name:
 *                     type: string
 *                     example: College Memories
 *                   parentID:
 *                     type: string
 *                     example: null
 *                   isDefault:
 *                     type: boolean
 *                     example: true
 *                   memoryID:
 *                     type: array
 *                     items:
 *                       type: number
 *                     example: ["6y4305430x","6y43054388"]
 *                   isBook:
 *                     type: boolean
 *                     example: true
 *                   isBookOrdered:
 *                     type: boolean
 *                     example: true
 *       responses:
 *         '200':
 *           description: Collection success response
 *
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                     type: object
 *                     properties:
 *                       collectionID:
 *                         type: string
 *                         example: 6y4305430x
 *                       name:
 *                         type: string
 *                         example: College Memories
 *                       userID:
 *                         type: string
 *                         example: f358c09d-dbf4-44b6-b3e1-9bc6b6021f00
 *                       parentID:
 *                         type: string
 *                         example: null
 *                       isDefault:
 *                         type: boolean
 *                         example: true
 *                       isBook:
 *                         type: boolean
 *                         example: true
 *                       isBookOrdered:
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
 *                     example: Collection updated successfully.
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
 *                     example: Processing update collection request.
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
 *                     example: Returned same copy update collection response from cache.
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
 *                     example: Too many requests for update collection.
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
 *       summary: Get Collection By ID
 *       tags:
 *         - Collection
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
 *           name: orderBy
 *           schema:
 *            type: integer
 *            example: 0
 *         - in: query
 *           name: searchTerm
 *           schema:
 *            type: string
 *            example: name
 *         - in: path
 *           name: collectionID
 *           schema:
 *            type: string
 *            example: 6y4305430x
 *            required: true
 *
 *       responses:
 *         '200':
 *           description: Collection success response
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
 *                           example: 6y4305430x
 *                         name:
 *                           type: string
 *                           example: College Memories
 *                         userID:
 *                           type: string
 *                           example: f358c09d-dbf4-44b6-b3e1-9bc6b6021f00
 *                         parentID:
 *                           type: string
 *                           example: null
 *                         isDefault:
 *                           type: boolean
 *                           example: true
 *                         updatedAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
 *                         createdAt:
 *                           type: string
 *                           example: 2022-08-03T12:45:26.566Z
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
 *                     example: Processing get collection by id request.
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
 *                     example: Returned same copy of get collection by id response from cache.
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
 *                     example: Too many requests for get collection by id.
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
 *     delete:
 *       summary: Delete collection
 *       tags:
 *         - Collection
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
 *           name: collectionID
 *           schema:
 *            type: string
 *            example: 6y4305430x
 *            required: true
 *
 *       responses:
 *         '200':
 *           description: Delelte collection success response
 *
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   data:
 *                       type: object
 *                   message:
 *                     type: string
 *                     example: Collection deleted successfully.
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
 *                     example: Processing delete collection request.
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
 *                     example: Returned same copy delete collection response from cache.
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
 *                     example: Too many requests for delete collection.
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
 *   /api/v1/collections/memories/:
 *     get:
 *       summary: Get all collection memories by collection ID
 *       tags:
 *         - Collection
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
 *         - in: query
 *           name: collectionID
 *           schema:
 *            type: string
 *            example: y683583504
 *
 *       responses:
 *         '200':
 *           description: Collection memories success response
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
 *                           example: y683583504
 *                         name:
 *                           type: string
 *                           example: College Memories
 *                         memoryID:
 *                           type: string
 *                           example: y683583504
 *                         memoryTitle:
 *                           type: string
 *                           example: New Rock Tracking return 2
 *                         status:
 *                           type: interger
 *                           example: 7ab690cb-2488-4a5a-9eeb-feef50ea6d37
 *                         authorID:
 *                           type: string
 *                           example: 2
 *                         isCollaborator:
 *                           type: boolean
 *                           example: true
 *                         daysLeftToAutoDelete:
 *                           type: integer
 *                           example: 2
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
 *                     example: Processing get collection memories request.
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
 *                     example: Returned same copy of get collection memories response from cache.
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
 *                     example: Too many requests for get collection memories request.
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
 *   /api/v1/collections/list:
 *     get:
 *       summary: Get default, system and user collection list
 *       tags:
 *         - Collection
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
 *           name: collectionType
 *           schema:
 *            type: string
 *            example: system or default or user
 *
 *       responses:
 *         '200':
 *           description: Collection list success response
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
 *                           example: 50z3703769
 *                         name:
 *                           type: string
 *                           example: College Memories
 *                         isDefault:
 *                           type: boolean
 *                           example: true
 *                         isSystem:
 *                           type: boolean
 *                           example: true
 *                         authorID:
 *                           type: string
 *                           example: 3f70acf0-44f6-4637-9236-5188a7bd0f36
 *                         visibility:
 *                           type: number
 *                           example: 1
 *                           description: Enum values [Private=1, Public = 2, Shared = 3]
 *                   message:
 *                     type: string
 *                     example: Data fetched successfully.
 *                   code:
 *                     type: number
 *                     example: 200
 *                   count:
 *                     type: number
 *                     example: 1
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
 *                     example: Processing get default, system and user collection list request.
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
 *                     example: Returned same copy of get default, system and user collection list response from cache.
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
 *                     example: Too many requests for get collection list.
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
 *   /api/v1/collections/collectionswithmemorycount:
 *     get:
 *       summary: Get collections with memory count and 1 memory detail
 *       tags:
 *         - Collection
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
 *       responses:
 *         '200':
 *           description: collections with memory count success response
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
 *                         pinnedCollections:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               collectionID:
 *                                 type: string
 *                                 example: z7639zx390
 *                               name:
 *                                 type: string
 *                                 example: All Memories
 *                               slug:
 *                                 type: string
 *                                 example: all-memories
 *                               isDefault:
 *                                 type: boolean
 *                                 example: false
 *                               isSystem:
 *                                 type: boolean
 *                                 example: false
 *                               authorID:
 *                                 type: string
 *                                 example: 3f70acf0-44f6-4637-9236-5188a7bd0f36
 *                               memoryCount:
 *                                 type: integer
 *                                 example: 1
 *                               memoryDetails:
 *                                 type: object
 *                                 properties:
 *                                   memoryTitle:
 *                                     type: string
 *                                     example: alpha
 *                                   details:
 *                                     type: object
 *                                     properties:
 *                                       doc:
 *                                         type: string
 *                                         example: type
 *                                       content:
 *                                         type: array
 *                                         items:
 *                                           type: object
 *                                           properties:
 *                                             content:
 *                                               type: array
 *                                               items:
 *                                                 type: object
 *                                                 properties:
 *                                                   type:
 *                                                     type: string
 *                                                     example: image
 *                                                   attrs:
 *                                                     type: object
 *                                                     properties:
 *                                                       src:
 *                                                         type: string
 *                                                         example: https://msm-dev-s3-demo.s3.amazonaws.com/
 *                                                       alt:
 *                                                         type: string
 *                                                         example: null
 *                                                       title:
 *                                                         type: string
 *                                                         example: null
 *                               image:
 *                                 type: string
 *                                 example: https://msm-dev-s3-demo.s3.amazonaws.com/
 *                               previewText:
 *                                 type: string
 *                                 example: null
 *                         otherCollections:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               collectionID:
 *                                 type: string
 *                                 example: z7639zx390
 *                               name:
 *                                 type: string
 *                                 example: Memories
 *                               isDefault:
 *                                 type: boolean
 *                                 example: false
 *                               isSystem:
 *                                 type: boolean
 *                                 example: false
 *                               memoryCount:
 *                                 type: integer
 *                                 example: 1
 *                               memoryDetails:
 *                                 type: object
 *                                 properties:
 *                                   memoryTitle:
 *                                     type: string
 *                                     example: alpha
 *                                   details:
 *                                     type: object
 *                                     properties:
 *                                       doc:
 *                                         type: string
 *                                         example: type
 *                                       content:
 *                                         type: array
 *                                         items:
 *                                           type: object
 *                                           properties:
 *                                             content:
 *                                               type: array
 *                                               items:
 *                                                 type: object
 *                                                 properties:
 *                                                   type:
 *                                                     type: string
 *                                                     example: image
 *                                                   attrs:
 *                                                     type: object
 *                                                     properties:
 *                                                       src:
 *                                                         type: string
 *                                                         example: https://msm-dev-s3-demo.s3.amazonaws.com/
 *                                                       alt:
 *                                                         type: string
 *                                                         example: null
 *                                                       title:
 *                                                         type: string
 *                                                         example: null
 *                               image:
 *                                 type: string
 *                                 example: https://msm-dev-s3-demo.s3.amazonaws.com/
 *                               previewText:
 *                                 type: string
 *                                 example: null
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
 *                     example: Processing Get collections with memory count request.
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
 *                     example: Returned same copy of Get collections with memory count response from cache.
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
 *                     example: Too many requests for Get collections with memory count.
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
 *   /api/v1/collections/recovercollection{collectionID}:
 *     patch:
 *       summary: Recover Collection
 *       tags:
 *         - Collection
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
 *           name: collectionID
 *           type: string
 *           example: 6y4305430x
 *           required: true
 *
 *       responses:
 *         '200':
 *           description: Collection recover success response
 *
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
 *                     example: Collection recover successfully.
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
 *                     example: Processing recover collection request.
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
 *                     example: Returned same copy recover collection response from cache.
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
 *                     example: Too many requests for update collection.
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
