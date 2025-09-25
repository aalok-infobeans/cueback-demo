require('dotenv').config();
const AWS = require('aws-sdk');

const { AWS_REGION, ENVIRONMENT } = process.env;

const { envData } = require('../../config/config');
const { encodeSequenceIDToHashID } = require('../../core/hashidUtils');

const {
  S3_PRESIGNED_URL_TIMEOUT,
  S3_UNPROCESSED_MEDIA_BUCKET,
  MEDIA_SERVICE_API_HOSTNAME,
} = envData;

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;
  AWS.config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    accessSecretKey: AWS_SECRET_ACCESS_KEY,
  });
}

const s3Client = new AWS.S3({ region: AWS_REGION });

const getPreSignedUrl = async (url) => {
  const parts = url.split('/');
  const domain = parts[2];
  if (
    domain == 'cueback-com.storage.googleapis.com' ||
    domain == 'celebration-of-life.s3.amazonaws.com'
  )
    return url;
  // return the presigned url in case this is an unprocessed media url.
  if (url.includes(S3_UNPROCESSED_MEDIA_BUCKET)) {
    const bucket = parts[2].split('.')[0];
    const key = parts.slice(3).join('/');
    const presingedUrl = await s3Client.getSignedUrlPromise('getObject', {
      Bucket: bucket,
      Key: key,
      Expires: parseInt(S3_PRESIGNED_URL_TIMEOUT, 10),
    });
    return presingedUrl;
  }
  // dont return the presigned url in case this is a processed media url
  // rather return the url as media endpoint
  let mediaId = url.split('/').pop().split('.')[0];
  if (Number(mediaId)) {
    mediaId = encodeSequenceIDToHashID(mediaId);
  }
  const mediaEndpointUrl = `${MEDIA_SERVICE_API_HOSTNAME}/api/v1/media/${mediaId}`;
  return mediaEndpointUrl;
};

const getPreSignedUrlForProfilePic = async (imageUrl) => {
  const parts = imageUrl.split('/');
  const bucket = parts[2].split('.')[0];
  const key = parts.slice(3).join('/');
  const presingedUrl = await s3Client.getSignedUrlPromise('getObject', {
    Bucket: bucket,
    Key: key,
    Expires: parseInt(S3_PRESIGNED_URL_TIMEOUT, 10),
  });
  return presingedUrl;
};

module.exports = { getPreSignedUrl, getPreSignedUrlForProfilePic };
