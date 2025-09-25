/**
 *
 * @swagger
 * components:
 *
 *   schemas:
 *      Media:
 *          type: object
 *          properties:
 *              id:
 *                  type: integer
 *              type:
 *                  type: string
 *                  example: memory
 *              title:
 *                  type: string
 *                  example: Media Id 59 for Memory Id 55
 *              description:
 *                  type: string
 *                  example: Image data, thumbnails generated and stored in S3
 *              content_id:
 *                   type: integer
 *              media_name:
 *                  type: string
 *                  example: 59.jpg
 *              media_path:
 *                  type: string
 *                  example: '{"400":"https://msm-dev-media.s3.amazonaws.com/55/59/thumb_400_59.jpg","800":"https://msm-dev-media.s3.amazonaws.com/55/59/thumb_800_59.jpg","1600":"https://msm-dev-media.s3.amazonaws.com/55/59/thumb_1600_59.jpg","2400":"https://msm-dev-media.s3.amazonaws.com/55/59/thumb_2400_59.jpg"}'
 *                  description: holds the thumbnails url if processed
 *              file_type:
 *                  type: string
 *                  exampe: image/pdf/audio
 *              media_order:
 *                  type: integer
 *              is_black_and_white_image:
 *                  type: boolean
 *              is_processed:
 *                  type: boolean
 *              metadata:
 *                  type: string
 *                  example: 'thumbnails : 400,800,1600,2400, original  : 59.jpg'
 *              uploaded_by:
 *                  type: string
 *                  example: e6e6697f-6269-46c3-8c6f-d3f995669b6d
 *              created_at:
 *                  type: date
 *              updated_at:
 *                  type: date
 *              is_deleted:
 *                  type: boolean
 *              is_content_media:
 *                  type: boolean
 *                  description: flag to differentiate inline media with non-inline media (true if inline)
 *
 *
 *
 *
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
 *         required: trues
 *     refreshtoken:
 *        in: header
 *        name: refreshtoken
 *        schema:
 *          type: string
 *          example: en
 *          required: true
 *
 * /api/v1/content/:
 *   post:
 *     summary: CRUD endpoint - Post Media against MediaId [Not Currently in Use]
 *     tags:
 *       - Internal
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
 *     requestBody:
 *      required: true
 *      content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *                 bucket:
 *                   type: string
 *                   example: Cueback-Media-storage-s3-bucket
 *                   required: true
 *                 media:
 *                   type: array
 *                   items:
 *                     properties:
 *                       key:
 *                         type: string
 *                         example: name-of-the-media-file-in-temp-bucket(pdf,image,audio)
 *                         required: true
 *                       isBlackAndWhite:
 *                         type: boolean
 *                         example: true
 *                         required: true
 *                       colorise:
 *                         type: boolean
 *                         example : false
 *                         require : true
 *                 memoryId:
 *                   type: string
 *                   example: 8x53x74304
 *                   required: true
 *                 uploadedBy:
 *                   type: string
 *                   example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *                   required: true
 *
 *     responses:
 *       '200':
 *         description: Uploaded Media Succesfully response
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     properties:
 *                       id:
 *                         type: number
 *                         example: 42
 *                         description: media id
 *                       type:
 *                         type: string
 *                         example: memory
 *                         description: media id
 *                       title:
 *                         type: string
 *                         example: 42
 *                         description: Media Id 49 for Memory Id 2
 *                       content_id:
 *                         type: number
 *                         example: 444
 *                       media_order:
 *                         type: number
 *                         example: 1
 *                       is_black_n_white_image:
 *                         type: boolean
 *                         example: true
 *                       uploaded_by:
 *                         type: string
 *                         example: 229f6276-5ea0-4c93-a022-d63f856cdf93
 *                       media_path:
 *                         type: string
 *                         example: https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_49.jpg
 *                       description:
 *                         type: string
 *                         example: Image data, thumbnails generated and stored in S3, original stored in Glacier
 *                       file_type:
 *                         type: string
 *                         example: image
 *                       metadata:
 *                         type: string
 *                         example: thumbnails https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_49.jpg, original(glacier key)  49.jpg
 *                       media_name:
 *                         type: string
 *                         example: 49.jpg
 *                       updated_at:
 *                         type: date
 *                         example: 2021-08-06T18:30:00.000Z
 *                       created_at:
 *                         type: date
 *                         example: 2021-08-06T18:30:00.000Z
 *                 message:
 *                   type: string
 *                   example:  Media processed, check individual responses for more details.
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
 *                     example: Processing upload media request.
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
 *                     example: Returned same copy for upload media response from cache.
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
 *                     example: Too many requests for upload media.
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
 * /api/v1/media/{contentId}:
 *   get:
 *     summary: CRUD endpoint - Get Media with MediaId [Not Currently in Use]
 *     tags:
 *       - Internal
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
 *       - in: path
 *         name: contentId
 *         required: true
 *         schema:
 *           type: string
 *         example: 8x53x74304
 *     responses:
 *       '200':
 *         description: Data Fetched Succesfully
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: 3253x74304
 *                         description: media id
 *                       type:
 *                         type: string
 *                         example: memory
 *                         description: media id
 *                       title:
 *                         type: string
 *                         example: 42
 *                         description: Media Id 49 for Memory Id 2
 *                       content_id:
 *                         type: number
 *                         example: 444
 *                       media_order:
 *                         type: number
 *                         example: 1
 *                       is_black_n_white_image:
 *                         type: boolean
 *                         example: true
 *                       uploaded_by:
 *                         type: string
 *                         example: 229f6276-5ea0-4c93-a022-d63f856cdf93
 *                       media_path:
 *                         type: string
 *                         example: https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_49.jpg
 *                       description:
 *                         type: string
 *                         example: Image data, thumbnails generated and stored in S3, original stored in Glacier
 *                       file_type:
 *                         type: string
 *                         example: image
 *                       metadata:
 *                         type: string
 *                         example: thumbnails https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_49.jpg, original(glacier key)  49.jpg
 *                       media_name:
 *                         type: string
 *                         example: 49.jpg
 *                       updated_at:
 *                         type: date
 *                         example: 2021-08-06T18:30:00.000Z
 *                       created_at:
 *                         type: date
 *                         example: 2021-08-06T18:30:00.000Z
 *                 message:
 *                   type: string
 *                   example:  Data Fetched Succesfully.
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
 *                     example: Processing get media with MediaId request.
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
 *                     example: Returned same copy for get media with MediaId response from cache.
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
 *                     example: Too many requests for get media with MediaId.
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
 *
 * /api/v1/media/unprocessed:
 *   post:
 *     summary: Post inline images from tiptap and returns pre-signed url in response. Can accept 10 images at once.
 *     requestBody:
 *        content:
 *          multipart/form-data:
 *            schema:
 *              type: object
 *              properties:
 *                images:
 *                  type: string
 *                  format: binary
 *     tags:
 *       - External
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
 *     responses:
 *       '200':
 *         description: Posted inline images from tiptap successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     preSignedUrls:
 *                       type: array
 *                       example: ["https://cueback-demo.s3.ap-south-1.amazonaws.com/images-1673864902660-210136214.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAZRCFFBRNVGNN3XPL%2F20230116%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20230116T102822Z&X-Amz-Expires=3600&X-Amz-Signature=003ad14e756043e7033645fe426c320269ec5ac5626042c5bf13e0d6b3e88e4b&X-Amz-SignedHeaders=host"]
 *                       description: Array of presigned urls
 *                 message:
 *                   type: string
 *                   example:  Inline media uploaded successfully, presigned urls generated for uploaded images..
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
 *                     example: Processing post inline images from tiptap request.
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
 *                     example: Returned same copy for post inline images from tiptap response from cache.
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
 *                     example: Too many requests for post inline images from tiptap.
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
 * /api/v1/media/content/:
 *   post:
 *     summary: Post media against contentId (memory/cue) [Currently used by AddMemoryUseCase].
 *     requestBody:
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                bucket:
 *                  type: string
 *                  format: binary
 *                media:
 *                  type: object
 *                  properties:
 *                      key:
 *                          type: string
 *                          format: binary
 *                      isBlackAndWhite:
 *                          type: boolean
 *                      colorise:
 *                          type: boolean
 *                      url:
 *                          type: string
 *                          format: binary
 *                memoryID:
 *                  type: string
 *                  example: 8x53x74304
 *                uploadedBy:
 *                  type: string
 *                  example: 506e4f2d-0da7-493f-82ca-00f123c57368
 *     tags:
 *       - Internal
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
 *     responses:
 *       '200':
 *         description: Posted media against contentId successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *                 $ref: '#/components/schemas/Media'
 *                 message:
 *                   type: string
 *                   example:  Inline media uploaded successfully, presigned urls generated for uploaded images..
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
 *                     example: Processing post media against contentId request.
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
 *                     example: Returned same copy for post media against contentId response from cache.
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
 *                     example: Too many requests for post media against contentId.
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
 *
 * /api/v1/processMedia/:
 *   get:
 *     summary: Process all the 'is_processed=false' media rows in DB. Invokes the mediaHandler lambda in AWS. [currently used by updateMemoryWithPermanentUrlsCron]
 *     tags:
 *       - Internal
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
 *     responses:
 *       '200':
 *         description: media processed successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *                type: object
 *                properties:
 *                    content_id:
 *                        type: object
 *                        properties:
 *                             mediaId:
 *                                  type: object
 *                                  properties:
 *                                      permanentUrl:
 *                                          type: string
 *                                      thumbnails:
 *                                          type: string
 *                                      tempUrl:
 *                                          type: string
 *                    code:
 *                      type: integer
 *                      example: 200
 *                    message:
 *                      type: string
 *                      example: Media processed, permanent url updated.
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
 *                     example: Processing process media rows request.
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
 *                     example: Returned same copy for process media rows response from cache.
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
 *                     example: Too many requests for process media rows.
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
 * /soft/{mediaId}:
 *   delete:
 *     summary: This endpoint sets the is_deleted flag to true in DB using mediaId. [Currently used by updateMemoryUseCase]
 *     tags:
 *       - Internal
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
 *       - in: path
 *         name: mediaId
 *         required: true
 *     responses:
 *       '200':
 *         description: Media soft deleted successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *                type: object
 *                properties:
 *                    code:
 *                      type: integer
 *                      example: 200
 *                    message:
 *                      type: string
 *                      example: Media soft deletion completed successfully.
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
 *                     example: Processing media soft delete request.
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
 *                     example: Returned same copy for media soft delete response from cache.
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
 *                     example: Too many requests for media soft delete.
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
 * /soft/content/{contentID}:
 *   delete:
 *     summary: This endpoint sets the is_deleted flag to true in DB using contentId. [Not currently in use]
 *     tags:
 *       - Internal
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
 *       - in: path
 *         name: contentID
 *         required: true
 *     responses:
 *       '200':
 *         description: Media soft deleted successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *                type: object
 *                properties:
 *                    code:
 *                      type: integer
 *                      example: 200
 *                    message:
 *                      type: string
 *                      example: Media soft deletion completed successfully.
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
 *                     example: Processing media soft delete by contentId request.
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
 *                     example: Returned same copy for media soft delete by contentId response from cache.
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
 *                     example: Too many requests for media soft delete by contentId.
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
 * /unprocessed/soft/:
 *   delete:
 *     summary: This endpoint sets the is_deleted flag to true in DB using media_url and content_id. This is called when user edits an unprocessed media [Currently used by updateMemoryUseCase]
 *     tags:
 *       - Internal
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
 *     requestBody:
 *      required: true
 *      content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *                 contentId:
 *                   type: string
 *                   example: 8x53x74304
 *                 unprocessedMediaToBeDeleted:
 *                   type: array
 *                   items:
 *                      type: string
 *                      example : "https://msm-dev-s3-demo.s3.amazonaws.com/images-1673938498329-678051476.png, https://msm-dev-s3-demo.s3.amazonaws.com/images-1673938498329-678051477.png"
 *     responses:
 *       '200':
 *         description: Media soft deleted successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *                type: object
 *                properties:
 *                    code:
 *                      type: integer
 *                      example: 200
 *                    message:
 *                      type: string
 *                      example: Media soft deletion completed successfully.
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
 *                     example: Processing media soft delete request.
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
 *                     example: Returned same copy for media soft delete response from cache.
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
 *                     example: Too many requests for media soft delete.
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
 * /api/v1/media/content/{contentID}/:
 *   delete:
 *     summary: HARD DELETE - This endpoint delete all the media against a contentID and also delete processed and unprocessed media for contentID from S3_BUCKET.
 *     tags:
 *       - Internal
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
 *       - in: path
 *         name: contentID
 *         required: true
 *
 *     responses:
 *       '200':
 *         description: Media deleted successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *                type: object
 *                properties:
 *                    code:
 *                      type: integer
 *                      example: 200
 *                    message:
 *                      type: string
 *                      example: Media deleted successfully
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
 *                     example: Processing media delete request.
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
 *                     example: Returned same copy for media delete response from cache.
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
 *                     example: Too many requests for media delete.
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
 */
