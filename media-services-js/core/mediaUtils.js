/* eslint-disable camelcase */
const IMAGE_TYPE = 'image';
const PDF_TYPE = 'pdf';
const AUDIO_TYPE = 'audio';
const { envData } = require('../config/config');

const { INTERNAL_CALL_PASSWORD, INTERNAL_CALL_USERNAME } = envData;
const { callMemoryService } = require('./serviceCallUtils');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');

const mapDbToResponseData = (media) => {
  const responseData = { images: [], pdfs: [], audios: [] };
  media.forEach((item) => {
    switch (item.file_type) {
      case IMAGE_TYPE:
        responseData.images.push(item);
        break;
      case PDF_TYPE: {
        responseData.pdfs.push(item);
        break;
      }
      case AUDIO_TYPE: {
        responseData.audios.push(item);
        break;
      }
      default:
        break;
    }
  });
  return responseData;
};

const mapDbMediaData = (media) => {
  return {
    id: media.id,
    type: media.type,
    title: media.title,
    description: media.description,
    contentId: media.content_id,
    mediaName: media.media_name,
    mediaPath: JSON.parse(media.media_path),
    fileType: media.file_type,
    mediaOrder: media.media_order,
    isBlackNWhiteImage: media.is_black_n_white_image,
    isProcessed: media.is_processed,
    metadata: media.metadata,
    uploadedBy: media.uploaded_by,
    createdAt: media.created_at,
    updatedAt: media.updated_at,
    isDeleted: media.is_deleted,
    isContentMedia: media.is_content_media,
    presignedUrl: media.presigned_url,
  };
};

const mapUnprocessedReuqestBody = (body) => {
  const mappedDataList = [];
  for (let i = 0; i < body.media.length; i += 1) {
    const mappedData = {
      type: 'memory',
      cron_process_info: `Unprocessed media for memory ID ${body.memoryID}`,
      content_id: `${body.memoryID}`,
      media_order: 1,
      is_black_n_white_image: body.media[i].isBlackAndWhite,
      is_processed: false,
      uploaded_by: body.uploadedBy,
      is_deleted: false,
      media_path: JSON.stringify({ original: body.media[i].url }),
      cron_process_description: 'Unprocessed',
      file_type: 'image',
      metadata: `Unprocessed Media in Temp Bucket : ${body.bucket} with Key : ${body.media[i].key}`,
      media_name: `Unprocessed media for memory ID ${body.memoryID}`,
    };
    mappedDataList.push(mappedData);
  }

  return mappedDataList;
};

const mapUnproccessedRequestForCelebrationOfLifeContent = (body) => {
  const mappedDataList = [];
  for (let i = 0; i < body.media.length; i += 1) {
    const mappedData = {
      type: 'memory',
      cron_process_info: `Celebration of life media for memory ID ${body.memoryID}`,
      content_id: `${body.memoryID}`,
      media_order: 1,
      is_black_n_white_image: false,
      is_processed: true, // marking this as processed as we dont need to process celebration of life media.
      uploaded_by: body.uploadedBy,
      is_deleted: false,
      media_path: JSON.stringify({ original: body.media[i].url }),
      cron_process_description: 'Unprocessed: Celebration of life media',
      file_type: 'image',
      metadata: `Celebration of life Media in public bucket with Key : ${body.media[i].key}`,
      media_name: `${body.media[i].key}`,
    };
    mappedDataList.push(mappedData);
  }
  return mappedDataList;
};

const mapDataToCronJobResponse = async (mediaList) => {
  const result = {};
  mediaList.forEach((item) => {
    // only add items to result if there is no error.
    if (!item.error) {
      const { content_id, mediaID, media_path, originalUrl, tempUrl } =
        item.body;
      if (!result[content_id]) {
        result[content_id] = {};
      }
      if (!result[content_id][mediaID]) {
        result[content_id][mediaID] = {
          permanentUrl: '',
          thumbnails: '',
          tempUrl: '',
        };
      }

      result[content_id][mediaID].permanentUrl = originalUrl;
      result[content_id][mediaID].thumbnails = media_path;
      result[content_id][mediaID].tempUrl = tempUrl;
    }
  });
  return result;
};

const getMemoriesSharedUsersList = async (memoryID) => {
  let memoriesSharedUsersEndpoint = '/v1/memories/{memoryID}/sharedUsers';
  memoriesSharedUsersEndpoint = memoriesSharedUsersEndpoint.replace(
    '{memoryID}',
    memoryID
  );
  const memoriesSharedUsersResponse = await callMemoryService({
    endPoint: `${memoriesSharedUsersEndpoint}`,
    headers: {
      apptype: AppType.MicroService,
      platform: Platform.Other,
      username: INTERNAL_CALL_USERNAME,
      password: INTERNAL_CALL_PASSWORD,
    },
    methodName: 'GET',
  });

  if (memoriesSharedUsersResponse.code === 200) {
    return memoriesSharedUsersResponse.data;
  }

  throw new Error(
    `Did not recieve successful response from memory service from memoriesSharedUsers call. Error : ${JSON.stringify(
      memoriesSharedUsersResponse
    )}`
  );
};

module.exports = {
  mapDbToResponseData,
  mapUnprocessedReuqestBody,
  mapDataToCronJobResponse,
  mapDbMediaData,
  getMemoriesSharedUsersList,
  mapUnproccessedRequestForCelebrationOfLifeContent,
};
