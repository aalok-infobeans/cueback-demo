require('dotenv').config();
const AWS = require('aws-sdk');
const { envData } = require('../../config/config');

const { AWS_REGION, ENVIRONMENT } = process.env;
const { S3_PRESIGNED_URL_TIMEOUT } = envData;

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;
  AWS.config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    accessSecretKey: AWS_SECRET_ACCESS_KEY,
  });
}

const s3Client = new AWS.S3({ region: AWS_REGION });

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

module.exports = {
  getPreSignedUrlForProfilePic,
};
