/* eslint-disable no-useless-escape */
/* eslint-disable no-await-in-loop */
const fs = require('fs').promises;
const fsSync = require('fs');
const mime = require('mime-types');
const moment = require('moment');
const axios = require('axios');
const { createWriteStream } = require('fs');
const archiver = require('archiver');
const { rimraf } = require('rimraf');
const path = require('path');
const AWS = require('aws-sdk');
const htmlToRtf = require('html-to-rtf');
const contextLogger = require('../../../../core/logger');
// Import services and utilities
const EmailService = require('../../../../services/email/SendgridEmailByDynamicTemplate');
const {
  getImageUrlsFromMemoryContent,
  getHtmlContentFromMemory,
} = require('../../../../core/bookUtils');

const logger = contextLogger.getContext('', {
  file: 'ZipAndSendBookSubmission.js',
});
class BackgroundWorker {
  constructor(workerData) {
    this.bookMemoryData = workerData.bookMemoryData;
    this.folderName = workerData.folderName;
    this.authorName = workerData.authorName;
    this.authorEmail = workerData.authorEmail;
    this.envData = workerData.envData;
    this.__dirname = workerData.__dirname;

    this.s3Client = new AWS.S3();
    this.emailService = new EmailService();

    // Setup logging
    this.logger = logger;
  }

  async uploadToS3(filePath, originalName) {
    const fileStream = fsSync.createReadStream(filePath);
    const contentType = mime.lookup(originalName);
    const uploadParams = {
      Bucket: this.envData.S3_PERMANENT_BUCKET_NAME,
      Body: fileStream,
      Key: path.basename(filePath),
      ContentType: contentType,
    };

    return this.s3Client.upload(uploadParams).promise();
  }

  async createCaptionFile(caption, imageFolderPath, fileName) {
    if (caption === '') {
      this.logger.info(
        `No captions for image image${fileName}.jpg. Skipping...`
      );
      return;
    }
    const filePath = path.join(imageFolderPath, `caption${fileName}.txt`);

    try {
      let captionDoc = '';
      captionDoc += '\n';
      captionDoc += `Image Name:-${fileName}`;
      captionDoc += '\n';
      captionDoc += '\n';
      captionDoc += `Caption:-${caption}`;
      captionDoc += '\n';
      fsSync.writeFileSync(filePath, captionDoc, { encoding: 'utf-8' });
      this.logger.info(`Caption written into caption${fileName}.txt`);
    } catch (error) {
      this.logger.error('Error occurred in createCaptionFile ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async downloadImage(image, imageFolderPath, fileName) {
    const { url, caption } = image;
    try {
      const response = await axios({
        url,
        method: 'GET',
        responseType: 'stream',
      });
      const filePath = path.join(imageFolderPath, `image${fileName}.jpg`);
      const writer = response.data.pipe(createWriteStream(filePath));
      await this.createCaptionFile(caption, imageFolderPath, fileName);
      return new Promise((resolve, reject) => {
        writer.on('finish', resolve);
        writer.on('error', reject);
      });
    } catch (error) {
      this.logger.error('Error occurred in downloadImage ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async downloadMemoryImages(imageURLS, imageFolderPath) {
    let success = 0;
    const total = imageURLS.length;
    const failureURLS = [];
    let failure = 0;
    for (let i = 0; i < imageURLS.length; i += 1) {
      try {
        await this.downloadImage(imageURLS[i], imageFolderPath, i + 1);
        success += 1;
      } catch (error) {
        failure += 1;
        failureURLS.push({ details: imageURLS[i], reason: error });
        this.logger.error(
          `Error occurred in download memory image with imageURL :: ${imageURLS[i].url}`
        );
        this.logger.error(error);
      }
    }

    // write report for kelly and amanda
    fsSync.writeFileSync(
      path.join(imageFolderPath, 'report.txt'),
      JSON.stringify(
        {
          totalImages: total,
          success,
          failure,
          failureURLS,
          successRate: ((success / total) * 100).toFixed(2),
        },
        null,
        4
      )
    );

    this.logger.info(`Images downloaded and saved to ${imageFolderPath}`);
  }

  async zipFolder(folderPath, zipFilePath) {
    return new Promise((resolve, reject) => {
      const output = createWriteStream(zipFilePath);
      const archive = archiver('zip', {
        zlib: { level: 9 }, // Set compression level
      });

      output.on('close', () => {
        resolve();
      });

      archive.on('error', (err) => {
        reject(err);
      });

      archive.pipe(output);
      archive.directory(folderPath, false);
      archive.finalize();
    });
  }

  async deleteFolder(folderPath) {
    await rimraf(folderPath);
  }

  async createFolder(folderPath) {
    try {
      await fs.mkdir(folderPath, { recursive: true });
      this.logger.info(`Folder Created: ${folderPath}`);
    } catch (error) {
      this.logger.error('Error occurred in createFolder ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  getUserFullName(user) {
    const [userDetails] = user;
    const authorName = `${userDetails.name.first} ${userDetails.name.last}`;
    return authorName;
  }

  appendCommentAndReply(commentandreplies, commentAndRepliesFilePath) {
    if (commentandreplies.length === 0) {
      this.logger.info('No comments and replies. Skipping...');
      return;
    }
    let commentAndRepliesContent = '';
    for (let i = 0; i < commentandreplies.length; i += 1) {
      const commentreply = commentandreplies[i];
      commentAndRepliesContent += '\n';
      commentAndRepliesContent += '\n';
      commentAndRepliesContent += `Comment by:${this.getUserFullName(
        commentreply.user
      )}`;
      commentAndRepliesContent += '\n';
      commentAndRepliesContent += commentreply.commentText;
      commentAndRepliesContent += '\n';
      const { reply } = commentreply;
      for (let j = 0; j < reply.length; j += 1) {
        const replyData = reply[j];
        commentAndRepliesContent += '\n';
        commentAndRepliesContent += `Reply by:${this.getUserFullName(
          replyData.replyUser
        )}`;
        commentAndRepliesContent += '\n';
        commentAndRepliesContent += replyData.replyText;
      }
    }
    if (commentandreplies.length > 0) {
      fsSync.writeFileSync(
        commentAndRepliesFilePath,
        commentAndRepliesContent,
        {
          encoding: 'utf-8',
        }
      );
      this.logger.info(
        `Written comments and replies to file ${commentAndRepliesFilePath}`
      );
    }
  }

  async convertToRTF(memory, folderName, AuthorName) {
    try {
      let memoryTitleWithoutSpace = memory.title.replace(
        /[\s~`!@#$%^&*(){}\[\];:"'<,.>?\/\\|_+=-]/g,
        ''
      );

      const memoryTitleWithSpace = memory.title.replace(
        /[~`!@#$%^&*(){}\[\];:"'<,.>?\/\\|_+=-]/g,
        ''
      );
      memoryTitleWithoutSpace = memoryTitleWithoutSpace.substring(0, 14);
      const memoryFolderName = `${memoryTitleWithoutSpace}-${memory.memoryID}`;
      const fileName = `${memoryTitleWithSpace}.rtf`;
      const folderPathForFile = path.join(
        this.__dirname,
        '../../../../public',
        folderName,
        memoryFolderName
      );
      const imagesURLs = getImageUrlsFromMemoryContent(
        JSON.parse(memory.description)
      );
      await this.createFolder(folderPathForFile);
      if (imagesURLs && imagesURLs.length > 0) {
        const imageFolderPath = path.join(
          this.__dirname,
          '../../../../public',
          folderName,
          memoryFolderName,
          'images'
        );
        await this.createFolder(imageFolderPath);
        await this.downloadMemoryImages(imagesURLs, imageFolderPath);
      }
      const filePath = path.join(
        this.__dirname,
        '../../../../public',
        folderName,
        memoryFolderName,
        fileName
      );

      const memoryDetailsFilePath = path.join(
        this.__dirname,
        '../../../../public',
        folderName,
        memoryFolderName,
        `${memory.memoryID}.txt`
      );

      const commentsAndRepliesFilePath = path.join(
        this.__dirname,
        '../../../../public',
        folderName,
        memoryFolderName,
        'commentsAndReplies.txt'
      );

      const memoryDate = new Date(memory.memoryDate);
      const formatedDate = moment(memoryDate).format('MMM YYYY');
      const collections = memory.collections.join(' | ');
      const memoryDateAndLocation =
        memory.memoryLocation != ''
          ? `${formatedDate} | ${memory.memoryLocation}`
          : formatedDate;
      const html = getHtmlContentFromMemory(memory.description);
      this.appendCommentAndReply(
        memory.commentandreplies,
        commentsAndRepliesFilePath
      );
      const memoryDetails = `${collections}\n${memory.title}\n${memoryDateAndLocation}`;
      fsSync.writeFileSync(memoryDetailsFilePath, memoryDetails, {
        encoding: 'utf-8',
      });
      fsSync.writeFileSync(filePath, htmlToRtf.convertHtmlToRtf(html));
      this.logger.info(`Memory written to file :: ${filePath}`);
    } catch (error) {
      this.logger.error('Error occurred in convertToRTF ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async saveRTFFile(memory, folderName, AuthorName) {
    try {
      await this.convertToRTF(memory, folderName, AuthorName);
    } catch (error) {
      this.logger.error('Error occurred in saveRTFFile ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async createOrderingRTFfile(memories, folderPath) {
    try {
      const filePath = path.join(folderPath, 'ordering.txt');

      // Sort by alphabets (assuming you have this function or implement simple sort)
      const memorySortByTitle = memories.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
      let orderingFileContent = 'Alphabetical Order';
      orderingFileContent += '\n';
      memorySortByTitle.forEach((item) => {
        orderingFileContent += '\n';
        orderingFileContent += item.memoryID;
      });

      // Sort by date
      const memorySortByDate = memories.sort(
        (a, b) => new Date(a.memoryDate) - new Date(b.memoryDate)
      );
      orderingFileContent += '\n';
      orderingFileContent += '\n';
      orderingFileContent += 'Chronological Order';
      orderingFileContent += '\n';
      memorySortByDate.forEach((item) => {
        orderingFileContent += '\n';
        orderingFileContent += item.memoryID;
      });

      fsSync.writeFileSync(filePath, orderingFileContent, {
        encoding: 'utf-8',
      });
    } catch (error) {
      this.logger.error('Error occurred in createOrderingRTFfile ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async processAllBackgroundTasks() {
    const folderPath = path.join(
      this.__dirname,
      '../../../../public',
      this.folderName
    );
    const zipfolderPath = path.join(
      this.__dirname,
      '../../../../public',
      `${this.folderName}.zip`
    );

    try {
      this.logger.info('Starting complete background processing');
      process.send({ type: 'status', status: 'started' });

      // Clean up existing files/folders
      await this.deleteFolder(folderPath);
      await this.deleteFolder(zipfolderPath);
      await fs.mkdir(folderPath, { recursive: true });

      // Create RTF files and download images
      this.logger.info('Creating RTF files and downloading images');
      process.send({ type: 'status', status: 'creating_rtf' });

      for (let i = 0; i < this.bookMemoryData.length; i += 1) {
        try {
          const memory = this.bookMemoryData[i];
          await this.saveRTFFile(memory, this.folderName, this.authorName);
          this.logger.info(`Processed memory of book submission :: ${i + 1}`);
        } catch (error) {
          this.logger.error(
            `Error processing memory :: ${this.bookMemoryData[i].memory}`
          );
          this.logger.error(error.stack);
        }
      }

      // Create ordering file
      await this.createOrderingRTFfile(this.bookMemoryData, folderPath);

      // Zip the folder
      this.logger.info('Creating zip file');
      process.send({ type: 'status', status: 'creating_zip' });
      await this.zipFolder(folderPath, zipfolderPath);
      await this.deleteFolder(folderPath);

      // Upload to S3
      this.logger.info(
        `Uploading file to S3 Bucket ${this.envData.S3_PERMANENT_BUCKET_NAME}`
      );
      process.send({ type: 'status', status: 'uploading_s3' });
      const activationLink = await this.uploadToS3(
        zipfolderPath,
        `${this.folderName}.zip`
      );
      this.logger.info('File successfully uploaded to S3');

      // Send email notification
      if (activationLink) {
        this.logger.info('Sending email notification');
        process.send({ type: 'status', status: 'sending_email' });
        const link = activationLink.Location;

        const to = [
          'bookdesign@mystoriesmatter.com',
          'amandablanca@cueback.com',
        ];
        const subject = 'BOOK_DOWNLOAD_LINK';
        const html = `
                <html>
                  <body>
                    <h1 style="color: black;">Hello,</h1>
                    <p style="color: black; font-size: 14px;">
                      ${this.authorName} has requested for book creation, please click below to download book content:
                      <br><br>
                      Author's email address is ${this.authorEmail}
                      <a href="${link}"
                        style="background-color: black; color: white; padding: 10px 20px; border-radius: 10px; text-decoration: none; font-size: 16px; display: inline-block;">
                        Click Here
                      </a><br>
                      <div style="margin-top: 10px; border: 1px solid #ddd; border-radius: 10px; padding: 10px; display: inline-block;">
                        If the button doesn't work, copy this link: <br>
                        <a href="${link}" style="color: blue; text-decoration: underline;">${link}</a>
                      </div>
                  </body>
                </html>
              `;

        await this.emailService.sendMailWithLocalHtml(to, subject, '', html);
        this.logger.info('Email sent successfully');
      }

      // Clean up the local zip file
      await this.deleteFolder(zipfolderPath);
      this.logger.info('Background processing completed successfully');
      process.send({ type: 'status', status: 'completed' });

      process.exit(0);
    } catch (error) {
      this.logger.error('Error in background processing:');
      this.logger.error(error.stack);

      // Clean up files in case of error
      try {
        await this.deleteFolder(folderPath);
        await this.deleteFolder(zipfolderPath);
      } catch (cleanupError) {
        this.logger.error('Error during cleanup:');
        this.logger.error(cleanupError.stack);
      }

      process.send({ type: 'status', status: 'error', error: error.message });
      process.exit(1);
    }
  }
}

// Listen for data from parent process
process.on('message', (workerData) => {
  const worker = new BackgroundWorker(workerData);
  worker.processAllBackgroundTasks();
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception in worker:', error);
  process.send({ type: 'status', status: 'error', error: error.message });
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection in worker:', reason);
  process.send({ type: 'status', status: 'error', error: reason });
  process.exit(1);
});
