require('dotenv').config();
const AWS = require('aws-sdk');
const path = require('path');
const fs = require('fs');
const mime = require('mime-types');
const url = require('url');
const { envData } = require('../../config/config');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 's3.js',
});

const { AWS_REGION, ENVIRONMENT } = process.env;
const {
  S3_PROFILE_PICS_BUCKET,
  S3_MSM_IMAGE_BUCKET,
  INVITE_BACKGROUND_IMAGE,
  S3_PRESIGNED_URL_TIMEOUT,
} = envData;

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;
  AWS.config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    accessSecretKey: AWS_SECRET_ACCESS_KEY,
  });
}

const s3Client = new AWS.S3({ region: AWS_REGION });

const uploadProfilePic = async (file, fileName) => {
  const filePath = path.resolve(file.path);
  const fileStream = fs.readFileSync(filePath);
  const contentType = mime.lookup(file.originalname);
  const { ext } = path.parse(file.originalname);

  const uploadParams = {
    Bucket: S3_PROFILE_PICS_BUCKET,
    Body: fileStream,
    Key: `${fileName}${ext}`, // include the file extension in the key
    ContentType: contentType,
    ContentEncoding: 'base64',
  };

  const response = await s3Client.upload(uploadParams).promise();
  return response.Location;
};

const deleteProfilePicFromS3 = async (objectUrl) => {
  const key = objectUrl.split('/').pop();
  return s3Client
    .deleteObject({ Bucket: S3_PROFILE_PICS_BUCKET, Key: key })
    .promise();
};

const deleteFile = async (filePath) => {
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
};

async function getObjectFromS3Url(urlStr) {
  const s3Params = {
    Bucket: url.parse(urlStr).hostname.split('.')[0],
    Key: url.parse(urlStr).pathname.substr(1),
  };
  return s3Client.getObject(s3Params).promise();
}

const saveBackgroundImage = async (file, fileName) => {
  const filePath = path.resolve(file.path);
  const fileStream = fs.readFileSync(filePath);
  const contentType = mime.lookup(file.originalname);
  const { ext } = path.parse(file.originalname);

  const uploadParams = {
    Bucket: `${S3_MSM_IMAGE_BUCKET}/${INVITE_BACKGROUND_IMAGE}`,
    Body: fileStream,
    Key: `${fileName}${ext}`, // include the file extension in the key
    ContentType: contentType,
    ContentEncoding: 'base64',
  };
  const response = await s3Client.upload(uploadParams).promise();
  return response.Location;
};

const getPreSignedUrlForBgImage = async (imageUrl) => {
  const parts = imageUrl.split('/');
  const mainPath = parts[2].split('.')[0];
  const subPath = parts.slice(3)[0];
  const bucketName = [mainPath, subPath].join('/');
  const key = parts.slice(4).join('/');
  const preSignedUrl = await s3Client.getSignedUrlPromise('getObject', {
    Bucket: bucketName,
    Key: key,
    Expires: parseInt(S3_PRESIGNED_URL_TIMEOUT, 10),
  });
  return preSignedUrl;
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

async function copyObjectInS3(
  sourceKey,
  destinationKey,
  sourceBucket,
  destinationBucket
) {
  const params = {
    Bucket: destinationBucket,
    CopySource: `${sourceBucket}/${sourceKey}`,
    Key: destinationKey,
  };

  try {
    await s3Client.copyObject(params).promise();
    return true;
  } catch (error) {
    logger.error(
      `Error copying object from ${sourceBucket}/${sourceKey} to ${destinationBucket}/${destinationKey}`,
      error
    );
    return false;
  }
}

async function deleteObjectInS3(key, bucket) {
  const params = {
    Bucket: bucket,
    Key: key,
  };

  try {
    await s3Client.deleteObject(params).promise();
    return true;
  } catch (error) {
    logger.error(`Error deleting object: ${bucket}/${key}`, error);
    return false;
  }
}

async function verifyInS3(baseKey, bucket) {
  const params = {
    Bucket: bucket,
    Prefix: typeof baseKey === 'number' ? baseKey.toString() : baseKey,
  };

  try {
    const data = await s3Client.listObjectsV2(params).promise();

    // If no objects matched the prefix
    if (data && data.Contents && data.Contents.length === 0) {
      logger.error(`File not found in S3: ${baseKey}`);
      return { result: false };
    }

    // Return the result with the key of the first matched object
    return {
      result: true,
      key: data.Contents[0].Key,
    };
  } catch (error) {
    logger.error(`Error while listing files in S3: ${baseKey}`, error);
    return { result: false };
  }
}

module.exports = {
  uploadProfilePic,
  deleteProfilePicFromS3,
  deleteFile,
  getObjectFromS3Url,
  saveBackgroundImage,
  getPreSignedUrlForBgImage,
  getPreSignedUrlForProfilePic,
  copyObjectInS3,
  deleteObjectInS3,
  verifyInS3,
};
