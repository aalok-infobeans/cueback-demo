const testMediaObject = [
  {
    id: 40,
    type: 'memory',
    title: 'Media Id 40 for Memory Id 60',
    description:
      'Image data, thumbnails generated and stored in S3, original stored in Glacier',
    content_id: 60,
    media_name: '40.jpg',
    media_path:
      'https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_40.jpg',
    file_type: 'image',
    media_order: 1,
    is_black_n_white_image: false,
    uploaded_by: '506e4f2d-0da7-493f-82ca-00f123c57368',
    created_at: '2022-07-29T22:05:49.000Z',
    updated_at: '2022-07-29T22:05:52.000Z',
  },
  {
    id: 40,
    type: 'memory',
    title: 'Media Id 40 for Memory Id 60',
    description:
      'Image data, thumbnails generated and stored in S3, original stored in Glacier',
    content_id: 60,
    media_name: '40.jpg',
    media_path:
      'https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_40.jpg',
    file_type: 'pdf',
    media_order: 1,
    is_black_n_white_image: false,
    uploaded_by: '506e4f2d-0da7-493f-82ca-00f123c57368',
    created_at: '2022-07-29T22:05:49.000Z',
    updated_at: '2022-07-29T22:05:52.000Z',
  },
  {
    id: 40,
    type: 'memory',
    title: 'Media Id 40 for Memory Id 60',
    description:
      'Image data, thumbnails generated and stored in S3, original stored in Glacier',
    content_id: 60,
    media_name: '40.jpg',
    media_path:
      'https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_40.jpg',
    file_type: 'audio',
    media_order: 1,
    is_black_n_white_image: false,
    uploaded_by: '506e4f2d-0da7-493f-82ca-00f123c57368',
    created_at: '2022-07-29T22:05:49.000Z',
    updated_at: '2022-07-29T22:05:52.000Z',
  },
];

const responseObject = {
  images: [
    {
      id: 40,
      type: 'memory',
      title: 'Media Id 40 for Memory Id 60',
      description:
        'Image data, thumbnails generated and stored in S3, original stored in Glacier',
      content_id: 60,
      media_name: '40.jpg',
      media_path:
        'https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_40.jpg',
      file_type: 'image',
      media_order: 1,
      is_black_n_white_image: false,
      uploaded_by: '506e4f2d-0da7-493f-82ca-00f123c57368',
      created_at: '2022-07-29T22:05:49.000Z',
      updated_at: '2022-07-29T22:05:52.000Z',
    },
  ],
  pdfs: [
    {
      id: 40,
      type: 'memory',
      title: 'Media Id 40 for Memory Id 60',
      description:
        'Image data, thumbnails generated and stored in S3, original stored in Glacier',
      content_id: 60,
      media_name: '40.jpg',
      media_path:
        'https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_40.jpg',
      file_type: 'pdf',
      media_order: 1,
      is_black_n_white_image: false,
      uploaded_by: '506e4f2d-0da7-493f-82ca-00f123c57368',
      created_at: '2022-07-29T22:05:49.000Z',
      updated_at: '2022-07-29T22:05:52.000Z',
    },
  ],
  audios: [
    {
      id: 40,
      type: 'memory',
      title: 'Media Id 40 for Memory Id 60',
      description:
        'Image data, thumbnails generated and stored in S3, original stored in Glacier',
      content_id: 60,
      media_name: '40.jpg',
      media_path:
        'https://cueback-image-storage.s3.amazonaws.com/images/thumbnails/thumb_700_40.jpg',
      file_type: 'audio',
      media_order: 1,
      is_black_n_white_image: false,
      uploaded_by: '506e4f2d-0da7-493f-82ca-00f123c57368',
      created_at: '2022-07-29T22:05:49.000Z',
      updated_at: '2022-07-29T22:05:52.000Z',
    },
  ],
};

module.exports = {
  testMediaObject,
  responseObject,
};
