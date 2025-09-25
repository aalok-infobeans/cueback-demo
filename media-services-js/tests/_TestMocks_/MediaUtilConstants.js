const mockGetUnprocessedImageMediaResponse = [
  {
    dataValues: {
      id: 113,
      type: 'memory',
      title: 'Unprocessed media for memory ID 78',
      description: 'Unprocessed',
      content_id: 78,
      media_name: 'Unprocessed media for memory ID 78',
      media_path:
        '{"original":"https://msm-dev-s3-demo.s3.amazonaws.com/images-1673938498329-678051476.png"}',
      file_type: 'image',
      media_order: 1,
      is_black_n_white_image: false,
      is_deleted: false,
      metadata:
        'Unprocessed Media in Temp Bucket : cueback-demo with Key : images-1673938498329-678051476.png',
      uploaded_by: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
      is_processed: false,
      created_at: 1661172077,
      updated_at: 1661172077,
    },
  },
];

const mockInvalidGetUnprocessedImageMediaResponse = [
  {
    dataValues: {
      id: 1,
      type: 'memory',
      title: 'Media Id 1 for Memory Id 11',
      description: 'pdf data, thumbnails and original both stored in S3',
      content_id: 11,
      media_name: '1.pdf',
      media_path: '{"original":""}',
      file_type: 'jpg',
      media_order: 1,
      is_black_n_white_image: true,
      is_deleted: true,
      metadata:
        'thumbnail : https://cueback-media-dev.s3.ap-south-1.amazonaws.com/11/1/pdf/thumb_800_1.jpg, original  : https://cueback-media-dev.s3.amazonaws.com/11/1/pdf/1.pdf',
      uploaded_by: '506e4f2d-0da7-493f-82ca-00f123c57368',
      is_processed: false,
      created_at: 1661172077,
      updated_at: 1661172077,
    },
  },
];

const mapDataRequest = {
  bucket: 'cueback-demo',
  key: 'test5.jpeg',
  memoryID: 1,
  isBlackAndWhite: false,
  uploadedBy: '506e4f2d-0da7-493f-82ca-00f123c57368',
  colorise: false,
  mediaID: 2,
};

const mockFetchUnprocessedImageMediaResponse = [
  {
    id: 113,
    type: 'memory',
    title: 'Unprocessed media for memory ID 78',
    description: 'Unprocessed',
    content_id: 78,
    media_name: 'Unprocessed media for memory ID 78',
    media_path:
      '{"original":"https://msm-dev-s3-demo.s3.amazonaws.com/images-1673938498329-678051476.png"}',
    file_type: 'image',
    media_order: 1,
    is_black_n_white_image: false,
    is_deleted: false,
    metadata:
      'Unprocessed Media in Temp Bucket : cueback-demo with Key : images-1673938498329-678051476.png',
    uploaded_by: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
    is_processed: false,
    created_at: 1661172077,
    updated_at: 1661172077,
  },
];

const mockFetchProcessedImageMediaResponse = [
  {
    id: 113,
    type: 'memory',
    title: 'Unprocessed media for memory ID 78',
    description: 'Unprocessed',
    content_id: 78,
    media_name: 'Unprocessed media for memory ID 78',
    media_path:
      '{"400":"https://msm-dev-media.s3.amazonaws.com/81/127/images/thumb_400_127.jpg","800":"https://msm-dev-media.s3.amazonaws.com/81/127/images/thumb_800_127.jpg","1600":"https://msm-dev-media.s3.amazonaws.com/81/127/images/thumb_1600_127.jpg","original":"https://msm-dev-media.s3.amazonaws.com/81/127/images/127.jpg"}',
    file_type: 'image',
    media_order: 1,
    is_black_n_white_image: false,
    is_deleted: false,
    metadata:
      'Unprocessed Media in Temp Bucket : cueback-demo with Key : images-1673938498329-678051476.png',
    uploaded_by: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
    is_processed: true,
    created_at: 1661172077,
    updated_at: 1661172077,
  },
];

module.exports = {
  mockGetUnprocessedImageMediaResponse,
  mockInvalidGetUnprocessedImageMediaResponse,
  mapDataRequest,
  mockFetchUnprocessedImageMediaResponse,
  mockFetchProcessedImageMediaResponse,
};
