const { Router } = require('express');

const mediaRouter = Router();
const Authenticate = require('../../../middleware/Authentication');
const joiValidation = require('../../../middleware/joiValidation');
const { multipleFileUpload } = require('../../../middleware/FileUpload');
const joiSchemas = require('./joiSchemas');
const UploadMediaUseCase = require('./UploadMediaUseCase');
const DeleteMediaUseCase = require('./DeleteMediaUseCase');
const GetMediaByContentIdUseCase = require('./GetMediaByContentIdUseCase');
const UploadMediaByContentIdUseCase = require('./UploadMediaByContentIdUseCase');
const DeleteMediaByContentIdUseCase = require('./DeleteMediaByContentIdUseCase');
const SoftDeleteMediaByContentIdUseCase = require('./SoftDeleteMediaByContentIdUseCase');
const SoftDeleteUnprocessedMediaUseCase = require('./SoftDeleteUnprocessedMediaUseCase');
const ProcessedMediaUseCase = require('./ProcessedMediaUseCase');
const GetMediaUseCase = require('./GetMediaUseCase');
const UploadUnprocessedMediaUseCase = require('./UploadUnprocessedMediaUseCase');
const UpdateCognitoUuidInTransactionTables = require('./UpdateCognitoUuidInTransactionTables');
const UploadMediaForCelebrationOfLifeContentUseCase = require('./UploadMediaForCelebrationOfLifeContentUseCase');

// post media against a media id.
// CRUD endpoint. Not currently in use by any service.
mediaRouter.post(
  '/',
  Authenticate,
  joiValidation(joiSchemas.MediaSchema, 'body'),
  async (request, response) => {
    const useCase = UploadMediaUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// Post media against a memory/cue id.
// Called by "createMemory" endpoint to save unprocessed media in the media DB.
mediaRouter.post(
  '/content/',
  Authenticate,
  joiValidation(joiSchemas.MediaSchema, 'body'),
  async (request, response) => {
    const useCase = UploadMediaByContentIdUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// Special endpoint to upload media against a memory/cue id which are created
// for celebration of life collections.
// The media is stored in a public bucket and it is not processed by mediaHandler lambda.
// we will mark this media as processed in the DB.
mediaRouter.post(
  '/celebrationoflife/content',
  Authenticate,
  async (request, response) => {
    const useCase = UploadMediaForCelebrationOfLifeContentUseCase.create(
      request,
      response
    );
    await useCase.executeAndHandleErrors();
  }
);

// endpoint to be called by cron job to process all the unprocessed media present in the DB.
// This endpoint also invokes the mediaHandler lambda in AWS.
// This endpoint is expected to take time as it waits until lambda processes all the unprocessed media.
// Currently the cronjob is written in memory service.
mediaRouter.get('/processMedia', async (request, response) => {
  const useCase = ProcessedMediaUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// Get all the media associated with a content (memory/cue)
mediaRouter.get(
  '/content/:contentID',
  Authenticate,
  async (request, response) => {
    const useCase = GetMediaByContentIdUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// SOFT DELETE ENDPOINT - WILL BE CALLED DURING THE UPDATE MEMORY FLOW. (DELETE OLD MEDIA, ADD NEW MEDIA)
// This endpoint sets the is_deleted flag to true in DB. Marking it for processing by cron job.
// Only the passed mediaId will be marked as deleted. *THIS IS THE ONLY DIFFERENCE BETWEEN THIS ENDPOINT AND /soft/content/:contentID endpoint*
mediaRouter.delete(
  '/soft/:mediaId',
  Authenticate,
  async (request, response) => {
    const useCase = DeleteMediaUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// SOFT DELETE ENDPOINT - WILL BE CALLED BY UPDATE MEMORY FLOW.
// This endpoin sets the is_deleted flag to true. Marking it for processing by cron job.
// For unprocessed rows, we wont have media ID in the media URL in memory content.
// This endpoint will mark the row deleted on basis of content id and media_path.
mediaRouter.delete(
  '/unprocessed/soft',
  Authenticate,
  async (request, response) => {
    const useCase = SoftDeleteUnprocessedMediaUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// SOFT DELETE ENDPOINT - WILL BE CALLED BY INTERNAL SERVICE. EG. MEMORY-SERIVCE
// This endpoint sets the is_deleted flag to true in DB. Marking it for processing by cron job.
// All the media ids associated with a memory is marked as deleted
mediaRouter.delete(
  '/soft/content/:contentID',
  Authenticate,
  async (request, response) => {
    const useCase = SoftDeleteMediaByContentIdUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// HARD DELETE ENDPOINT. - WILL BE CALLED BY A CRON JOB OR EXTERNAL AGENT
// This class moves the media based on contentID (memory/cue)
// It will move all the media associated with this memory from a delete bucket
// from there it will be deleted after 30 days.
mediaRouter.delete(
  '/content/:contentID',
  Authenticate,
  async (request, response) => {
    const useCase = DeleteMediaByContentIdUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// Endpoint to support upload of images in S3 bucket from tiptap.
// The images are not associated with any memory when this endpoint is called.
// It uploads passed image to S3 and returns a pre-signed url.
mediaRouter.post(
  '/unprocessed',
  Authenticate,
  multipleFileUpload,
  async (request, response) => {
    const useCase = UploadUnprocessedMediaUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

mediaRouter.put('/update-cognitoid', async (request, response) => {
  const useCase = UpdateCognitoUuidInTransactionTables.create(
    request,
    response
  );
  await useCase.executeAndHandleErrors();
});

// endpoint to get the media object in response on the basis of
mediaRouter.get('/:mediaID', async (request, response) => {
  const useCase = GetMediaUseCase.create(request, response);
  await useCase.execute();
});
module.exports = { mediaRouter };
