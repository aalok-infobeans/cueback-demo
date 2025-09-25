require('dotenv').config();
const AWS = require('aws-sdk');
const fs = require('fs');
const path = require('path');
const mime = require('mime-types');
const urlLib = require('url');

const { AWS_REGION, ENVIRONMENT } = process.env;
const { envData } = require('../../config/config');

const { S3_UNPROCESSED_MEDIA_BUCKET, S3_PRESIGNED_URL_TIMEOUT } = envData;

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;
  AWS.config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    accessSecretKey: AWS_SECRET_ACCESS_KEY,
  });
}

const s3Client = new AWS.S3({ region: AWS_REGION });

const getPreSignedUrl = async (bucket, key) => {
  const url = await s3Client.getSignedUrlPromise('getObject', {
    Bucket: bucket,
    Key: key,
    Expires: parseInt(S3_PRESIGNED_URL_TIMEOUT, 10),
  });
  return url;
};

const upload = (file) => {
  const filePath = path.resolve(file.path);
  const fileStream = fs.createReadStream(filePath);
  const contentType = mime.lookup(file.originalname);
  const uploadParams = {
    Bucket: S3_UNPROCESSED_MEDIA_BUCKET,
    Body: fileStream,
    Key: file.filename,
    ContentType: contentType, // need to set the content type for every upload explicitly.
    // our mediaHandler lambda relies on content-type to differentiate between - images, pdf and music.
    // without this change, the content type will be set to 'binary'
  };

  return s3Client.upload(uploadParams).promise();
};
// moving is a 3 step process in AWS S3.
// Step 1. List all the objects that you want to move.
// Step 2. Copy all the objects from source bucket to destination bucket.
// Step 3. Delete copied object from source bucket

const moveObjects = async (sourceBucket, destinationBucket, key) => {
  const deleteErrors = [];
  const copyErrors = [];
  try {
    // Step 1
    const listParams = {
      Bucket: sourceBucket, // list all the objects from source bucket
      Prefix: `${key}/`, // which have current  contentId as prefix/folder name
    };
    const objects = await s3Client.listObjectsV2(listParams).promise();
    // if keycount is 0, there is no media to delete
    if (objects.KeyCount == 0) {
      return null;
    }

    // Step 2
    for (let i = 0; i < objects.KeyCount; i += 1) {
      const copyParams = {
        Bucket: destinationBucket,
        CopySource: `/${sourceBucket}/${objects.Contents[i].Key}`,
        Key: objects.Contents[i].Key,
      };

      try {
        // eslint-disable-next-line no-await-in-loop
        await s3Client.copyObject(copyParams).promise();
      } catch (error) {
        copyErrors.push({
          media: objects.Contents[i].Key,
          error: error.stack,
        });
      }
    }

    // Step 3
    for (let i = 0; i < objects.KeyCount; i += 1) {
      const deleteParams = {
        Bucket: sourceBucket,
        Key: objects.Contents[i].Key,
      };
      try {
        // eslint-disable-next-line no-await-in-loop
        await s3Client.deleteObject(deleteParams).promise();
      } catch (error) {
        deleteErrors.push({
          media: objects.Contents[i].Key,
          error: error.stack,
        });
      }
    }
  } catch (err) {
    throw new Error(err);
  }
  return { copyErrors, deleteErrors }; // For unit tests.
};

async function getObjectFromS3Url(urlStr) {
  const s3Params = {
    Bucket: urlLib.parse(urlStr).hostname.split('.')[0],
    Key: urlLib.parse(urlStr).pathname.substr(1),
  };
  return s3Client.getObject(s3Params).promise();
}

async function deleteObjectFromS3(bucket, key) {
  const deleteParams = {
    Bucket: bucket,
    Key: key,
  };

  try {
    const deleteResponse = await s3Client.deleteObject(deleteParams).promise();
    this.logger.info(
      `Successfully deleted ${key} from ${bucket}`,
      deleteResponse
    );
  } catch (error) {
    this.logger.error(`Error deleting ${key} from ${bucket}`, error);
  }
}

module.exports = {
  moveObjects,
  getPreSignedUrl,
  upload,
  getObjectFromS3Url,
  deleteObjectFromS3,
};
