const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const LanguageType = require('../../common/enumerations/LanguageType');

const tokens = {
  idToken:
    'eyJraWQiOiJiM3VpM1E3WWVUZVZzVzRVVEJYdmZCTmgxNFF2c1RmQmRjait0UFo4amtZPSIsImFsZyI6IlJTMjU2In0.eyJjdXN0b206YmlydGh5ZWFyIjoiMTk4MCIsInN1YiI6IjUwNmU0ZjJkLTBkYTctNDkzZi04MmNhLTAwZjEyM2M1NzM2OCIsImNvZ25pdG86Z3JvdXBzIjpbIm1lbWJlcnMiXSwiZW1haWxfdmVyaWZpZWQiOnRydWUsImlzcyI6Imh0dHBzOlwvXC9jb2duaXRvLWlkcC5hcC1zb3V0aC0xLmFtYXpvbmF3cy5jb21cL2FwLXNvdXRoLTFfUjQ4aHZpM3o3IiwiY29nbml0bzp1c2VybmFtZSI6IjUwNmU0ZjJkLTBkYTctNDkzZi04MmNhLTAwZjEyM2M1NzM2OCIsImdpdmVuX25hbWUiOiJTYW50b3NoIiwib3JpZ2luX2p0aSI6ImY1YmE2MDEzLThjYTgtNDA4Ni1hM2U0LTA0ZmJjNzNiNTIzMyIsImNvZ25pdG86cm9sZXMiOlsiYXJuOmF3czppYW06OjY1NTEyNzU0Njk3MTpyb2xlXC9Db2duaXRvX2RldmFwcGlkZW50aXR5QXV0aF9Sb2xlIl0sImF1ZCI6IjR1Zm9lZGQ0c28wanE5ajhmZDdrM29yb3VhIiwiZXZlbnRfaWQiOiI2NjkyZjY1ZC1iMDhiLTQzYWYtYWQ3My0zZjMyYmY2NTM0ZjMiLCJ0b2tlbl91c2UiOiJpZCIsImF1dGhfdGltZSI6MTY2MjY3ODY2MSwibmFtZSI6IlNhbnRvc2ggUGFyYXRlIiwiZXhwIjoxNjYyNjgyMjYxLCJpYXQiOjE2NjI2Nzg2NjEsImZhbWlseV9uYW1lIjoiUGFyYXRlIiwianRpIjoiZDYwNGJiYjYtMmExNi00ZGM0LTkzMjctYjBjOGY0MGYzMDgwIiwiZW1haWwiOiJzYW50b3NoLnBhcmF0ZUBpbmZvYmVhbnMuY29tIn0.qkOh6nMSZpls6gjzUXfKvgUKCe_-eC8PaB6tt4CDI74vv2b_xlP6AWEfhgdfd_N45q7JIK8XW9uJPHDsD_iTwMUeGvrAsHBvzXWVKgUWmt1dEuTh1egGLvVOOwnC4FourUqd66OjbExDRb_7VUlBTYYMWVncxsQ3QnS-ddJfaGM3fTDoM1g6ZYy2-e6zHWvbWeDDCPfIiZeDPayUOUwk43rUDEe-pGyOqB4uOxquPNM0HWZ_psTqjsr7H_LQzaH77oK5aiv-ChboANOauEIbCRYDbpNDgJ-s0mAihue_dmJYUBo9nbIVuzLlTHMF_MT-dhMeRm4xkMeTc8tP_j-E0Q',
  refreshToken:
    'eyJjdHkiOiJKV1QiLCJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAifQ.uRpX6b9la3B6UkSTnSV_TcqweL95unZlEd_4dh_tRDx4UndUyy9tAmOdDjhUQTbiyd_FJTuZn0wxiapxT_DZEZMQYdMA6kbV1wrTzXEi6WtaCF3ZjpDjTdxisXYOt3-W0WwQ61pFAMPnJU2RdlrHLYwVk3SFt2bX4wAIU3HYfoHbz3dRnZYTZLLAk0K3a4a1zhAGnLraS5XPAWaT0ZCuNX52NvI4h9wAAoduAbKAJYmCqQvstIFHw1JOxPs7rPidk6K8K36v_xBJHulCV1tdfbaz3srPBKwQpzvaqaBKhJtMeVn3NSuWYhju6JUGftJbuSW0PyOjKjpP4bHcwwAx-Q.AjVupx5nNwnSZAiR.N7u87LzXpdnE76aT-YN2F8h-AixACoiLUNuE3ZgGiBWsqIrQpoa-3W-Kq3HXzNWmY74mOvNOd7yGDBFirE_XQBHJn1SVsw4A-CLxEFYDTH0OZfR3vWOMjOUNIicSw11vDo7iBwDTR5snqF0Ptse4bqUO4e98xSzDGhLsL3sDu5qAFnixcDELLDvT9vw41_17Y0H-8joyWfzVU1uRYLqF5x9yi_zdk-2AtxGd5DhgddeueUmh53Z6UeBXqNMPKzhLQjZ2dvccfbjyjHW9jZHMEb9PBuDA8c0-VXxXzkKjBCQbXEuvVkVbJ4E1Y8oRvo4PQHYma4ap4aQrAZvHpY0VCsr8Y6v4o0KsdtjytpSYe_P3HJ3GN-gaB5QBB9R2fFsUNDCiVE5zLgEcn2LpVyMjr2Ugn_SxOb8OLBNhZS4U5vrW2P3PAq9k7bSjxT9gNR48sBCr_X1UGfIJJvpQ91qiyvl8jbJJxU6OFBui644jcb1X429hcJPdBjFXx89Ozc0xPXa2zOE5lh0uWZSINR8MqyH7U6kH98nCSGqT_FrcsvKZeXlgBD1sjdkzddpggW1UOFU2L_Z17yXqbak7JnM_kAWnrNdRB5e7mbmm8e8PPLyy7puq-BiKH5Twz0g2ILW1B5HADddarZmUFBGCl-yTJnBrLbK856ZpL7OvraSnhF6tWx2mTPMGfgP-2JgoToNvYi9vljW8kSq57n484TLNM9lbJODr37Z0bXPMtxuB697ophKvRB7Nk9MmgHKKUT_kU5Ot4CoZ6DKgKjBm57I9wx79Gq8OY8lUQJJTGi4DuQK2OQngXnmCFpxJvBGEb0o-ZM1O1SJWqJLNvF7dFlUyByMnk-x2PnqTMUoDQaW_q3BtbfOcE9hO7Ufxaq6DhorscYjIt6PcXK-YkF8jFSRXNUZZXArtoCMSs2at4EQnxd_mWKyLlxnvzbL_Zci6fh8G0i-_YvG-oRRBb4pvyl91dQ1iVNz6Bd797Z2Ci9ARCIFyVqI1CNsuilSmSGnQX2hKahc8Mv6rcAB-ZhlQHxeZ_YYvREfqfpjICzohyl0xRY1s5pvnXYSYko5_NHL99afWJmrPsMPRl-PS77HehYPy0AegxcSQgGvX-RP8cITx_FxtmaumgFd4avmgJeuprmbxbi_b6jNNV8gZe4LytDzOooNa8cFW1fpEzzD2Uz7t2HP1TQPH49nVToHITH5biChYsopo2nflHj3qkwKeL00psyTX2RahJStUZA9Q-UnR_6_UCjo8r6RG7CpZknfNPO3FZ4-H9z1jsJfQu6H2ykoi0kV7OrBg1NaUKeq1mWbpI6c6RSnkkrhat_XbVBoa9V4.f8BISEMDtNnbV6KeKUPgmw',
};

const commonHeaders = {
  refreshtoken: tokens.refreshToken,
  platform: Platform.Web,
  apptype: AppType.Alumni,
  'Accept-Language': LanguageType.English,
  Accept: 'application/json',
};

const GetMediaRequestObject = {
  name: 'Workspace',
  parentID: 18,
  isDefault: true,
  userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
  user: {
    'custom:birthyear': '1980',
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
    'cognito:groups': ['members'],
    email_verified: true,
    given_name: 'Santosh',
    event_id: '15414742-8114-4bd8-b9ce-7612244d71a2',
    token_use: 'id',
    auth_time: 1662532020,
    name: 'Santosh Parate',
    exp: 1662671295,
    iat: 1662667696,
    family_name: 'Parate',
    jti: 'ad899a7a-2c14-4efe-8b63-673430206fbe',
    email: 'santosh.parate@infobeans.com',
  },
  body: {},
  params: { contentId: 2 },
  headers: { apptype: '' },
};

const UploadMediaRequestObject = {
  name: 'Workspace',
  parentID: 18,
  isDefault: true,
  userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
  user: {
    'custom:birthyear': '1980',
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
    'cognito:groups': ['members'],
    email_verified: true,
    given_name: 'Santosh',
    event_id: '15414742-8114-4bd8-b9ce-7612244d71a2',
    token_use: 'id',
    auth_time: 1662532020,
    name: 'Santosh Parate',
    exp: 1662671295,
    iat: 1662667696,
    family_name: 'Parate',
    jti: 'ad899a7a-2c14-4efe-8b63-673430206fbe',
    email: 'santosh.parate@infobeans.com',
  },
  body: {
    bucket: 'cueback-tiptap-demo',
    media: [
      {
        key: 'test5.jpeg',
        isBlackAndWhite: false,
        colorise: false,
      },
    ],
    memoryId: 2,
    uploadedBy: '229f6276-5ea0-4c93-a022-d63f856cdf93',
  },
};

const mockDBResponseOnMediaStorage = {
  id: 68,
  type: 'memory',
  title: 'Media Id 68 for Memory Id 2',
  content_id: 2,
  media_order: 1,
  is_black_n_white_image: true,
  uploaded_by: '229f6276-5ea0-4c93-a022-d63f856cdf93',
  media_path:
    'https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_68.jpg',
  description:
    'Image data, thumbnails generated and stored in S3, original stored in Glacier',
  file_type: 'image',
  metadata:
    'thumbnails : https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_68.jpg, original(glacier key)  : 68.jpg',
  media_name: '68.jpg',
  updated_at: '2022-09-15T22:21:16.993Z',
  created_at: '2022-09-15T22:21:16.993Z',
};

const UploadMediaRequestObjectBadBucketId = {
  name: 'Workspace',
  parentID: 18,
  isDefault: true,
  userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
  user: {
    'custom:birthyear': '1980',
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
    'cognito:groups': ['members'],
    email_verified: true,
    given_name: 'Santosh',
    event_id: '15414742-8114-4bd8-b9ce-7612244d71a2',
    token_use: 'id',
    auth_time: 1662532020,
    name: 'Santosh Parate',
    exp: 1662671295,
    iat: 1662667696,
    family_name: 'Parate',
    jti: 'ad899a7a-2c14-4efe-8b63-673430206fbe',
    email: 'santosh.parate@infobeans.com',
  },
  body: {
    bucket: 'cueback-tiptap',
    media: [
      {
        key: 'test5.jpeg',
        isBlackAndWhite: false,
        colorise: false,
      },
    ],
    memoryId: 2,
    uploadedBy: '229f6276-5ea0-4c93-a022-d63f856cdf93',
  },
};

const UploadMediaRequestObjectBadKey = {
  name: 'Workspace',
  parentID: 18,
  isDefault: true,
  userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
  user: {
    'custom:birthyear': '1980',
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
    'cognito:groups': ['members'],
    email_verified: true,
    given_name: 'Santosh',
    event_id: '15414742-8114-4bd8-b9ce-7612244d71a2',
    token_use: 'id',
    auth_time: 1662532020,
    name: 'Santosh Parate',
    exp: 1662671295,
    iat: 1662667696,
    family_name: 'Parate',
    jti: 'ad899a7a-2c14-4efe-8b63-673430206fbe',
    email: 'santosh.parate@infobeans.com',
  },
  body: {
    bucket: 'cueback-tiptap-demo',
    media: [
      {
        key: 'tesdsadast5.jpeg',
        isBlackAndWhite: false,
        colorise: false,
      },
    ],
    memoryId: 2,
    uploadedBy: '229f6276-5ea0-4c93-a022-d63f856cdf93',
  },
};

const UploadMediaRequestObjectBadFields = {
  bucket: 'cueback-tiptap-demo',
  media: 'test',
  memoryId: 2,
  uploadedBy: '229f6276-5ea0-4c93-a022-d63f856cdf93',
};

const mockedLambdaImageResponse = {
  StatusCode: 200,
  Payload:
    '{"statusCode":200,"body":"{\\"thumbUrl\\":\\"https://atharva-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_61.jpg\\",\\"contentType\\":\\"image\\"}"}',
};

const mockedLambdaAudioResponse = {
  StatusCode: 200,
  Payload:
    '{"statusCode":200,"body":"{\\"mp3Url\\":\\"https://cueback-image-storage.s3.amazonaws.com/audio/mp3/memory_testMp3_1658529821895.mp3\\",\\"contentType\\":\\"audio\\"}"}',
};

const mockedLambdaPdfResponse = {
  StatusCode: 200,
  Payload:
    '{"statusCode":200,"body":"{\\"thumbUrl\\":\\"https://atharva-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_61.jpg\\",\\"contentType\\":\\"pdf\\"}"}',
};

const mockedLambdaKeyNotFoundResponse = {
  Payload:
    '{"statusCode":500,"body":"\\"Error: NoSuchKey: The specified key does not exist.\\""}',
  StatusCode: 200,
};

const mockedLambdaBucketNotFoundResponse = {
  Payload:
    '{"statusCode":500,"body":"\\"Error: NoSuchBucket: The specified bucket does not exist\\""}',
  StatusCode: 200,
};

const GetMediaValidDbResponse = [
  {
    id: 67,
    type: 'memory',
    title: 'Media Id 67 for Memory Id 2',
    description:
      'Image data, thumbnails generated and stored in S3, original stored in Glacier',
    content_id: 2,
    media_name: '67.jpg',
    media_path:
      'https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_67.jpg',
    file_type: 'image',
    media_order: 1,
    is_black_n_white_image: true,
    uploaded_by: '229f6276-5ea0-4c93-a022-d63f856cdf93',
    created_at: '2022-09-14T22:53:47.000Z',
    updated_at: '2022-09-14T22:53:47.000Z',
  },
  {
    id: 53,
    type: 'memory',
    title: 'Media Id 53 for Memory Id 2',
    description: 'pdf data, thumbnails and original both stored in S3',
    content_id: 2,
    media_name: '',
    media_path:
      'https://cueback-image-storage.s3.amazonaws.com/pdf/thumbnails/thumb_700_53.jpg',
    file_type: 'pdf',
    media_order: 1,
    is_black_n_white_image: false,
    uploaded_by: '229f6276-5ea0-4c93-a022-d63f856cdf93',
    created_at: '2022-09-14T22:53:47.000Z',
    updated_at: '2022-09-14T22:53:47.000Z',
  },
  {
    id: 53,
    type: 'memory',
    title: 'Media Id 53 for Memory Id 2',
    description: 'pdf data, thumbnails and original both stored in S3',
    content_id: 2,
    media_name: '',
    media_path:
      'https://cueback-image-storage.s3.amazonaws.com/pdf/thumbnails/thumb_700_53.jpg',
    file_type: 'audio',
    media_order: 1,
    is_black_n_white_image: false,
    uploaded_by: '229f6276-5ea0-4c93-a022-d63f856cdf93',
    created_at: '2022-09-14T22:53:47.000Z',
    updated_at: '2022-09-14T22:53:47.000Z',
  },
];

module.exports = {
  commonHeaders,
  UploadMediaRequestObject,
  UploadMediaRequestObjectBadBucketId,
  UploadMediaRequestObjectBadKey,
  UploadMediaRequestObjectBadFields,
  tokens,
  mockDBResponseOnMediaStorage,
  mockedLambdaImageResponse,
  mockedLambdaAudioResponse,
  mockedLambdaPdfResponse,
  GetMediaRequestObject,
  GetMediaValidDbResponse,
  mockedLambdaKeyNotFoundResponse,
  mockedLambdaBucketNotFoundResponse,
};
