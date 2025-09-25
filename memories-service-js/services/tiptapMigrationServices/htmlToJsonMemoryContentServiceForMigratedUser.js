/* eslint-disable no-await-in-loop */
const { Op } = require('sequelize');
const { generateHTML, generateJSON } = require('@tiptap/html');
const { Document } = require('@tiptap/extension-document');
const { Paragraph } = require('@tiptap/extension-paragraph');
const { Text } = require('@tiptap/extension-text');
const { Bold } = require('@tiptap/extension-bold');
const { Italic } = require('@tiptap/extension-italic');
const { Image } = require('@tiptap/extension-image');
const { Underline } = require('@tiptap/extension-underline');

const createDOMPurify = require('dompurify');
const { JSDOM } = require('jsdom');
const { Memory } = require('../../models');
const contextLogger = require('../../core/logger');
const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const {
  addCaptionInMediaMemoryContent,
  mapMediaList,
} = require('../../core/memoryUtils');
const Collaborative = require('./CollaborativeMark');

const logger = contextLogger.getContext('', {
  file: 'htmlToJsonMemoryContentServiceForMigratedUser.js',
});
const { window } = new JSDOM('');
const DOMPurify = createDOMPurify(window);

const { envData } = require('../../config/config');
const { callMediaService } = require('../../core/serviceCallUtils');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;
const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
/*
 * The command to run this script is
 *  'node .\services\tiptapMigrationServices\htmlToJsonMemoryContentServiceForMigratedUser.js'
 */
class HtmlToJsonMemoryContentServiceForMigratedUser {
  constructor(memory) {
    this.memory = memory;
  }

  async purifyHtmlContentDescription(htmlDescription) {
    const cleanHTML = await DOMPurify.sanitize(htmlDescription);
    return cleanHTML;
  }

  // this fetches all the memories in the system. Add hardcoded ID
  async getAllHtmlMemories() {
    let memories;
    try {
      memories = await this.memory.findAll({
        where: {
          default_description: {
            [Op.ne]: null,
          },
          id: {
            [Op.gt]: 18665,
          },
        },
        attributes: ['id', 'default_description', 'updated_at'],
        raw: true,
      });
    } catch (error) {
      logger.error('Error occurred in getAllHtmlMemories during DB call ::');
      logger.error(error.stack);
      throw error;
    }
    return memories;
  }

  // This will convert HTML memory content into JSON memory content.
  // CAUTION : THIS SCRIPT SHOULD BE RUN ONE TIME ONLY.
  // IF THIS SCRIPT IS EXECUTED OVER JSON CONTENT. IT WILL NEST THE EXISTING JSON OBJECT INSIDE ANOTHER JSON OBJECT.
  // THE ROLLBACK IN THAT CASE WOULD BE TO RESTORE THE DB FROM BACKUP.
  // RECOMMENDATION : IT IS HIGHLY RECOMMENDED TO TAKE THE BACKUP OF MEMORY TABLE BEFORE RUNNING THIS SCRIPT.
  async updateAllMemoriesToJSON(memoryList) {
    const getMediaEndPoint = '/v1/media/content/';
    for (let i = 0; i < memoryList.length; i += 1) {
      const memory = memoryList[i];
      // we need to provide all kinds of HTML tags
      // which might be in our HTML memory body content.
      const cleanDescription = await this.purifyHtmlContentDescription(
        memory.default_description
      );
      const updatedDescription = generateJSON(cleanDescription, [
        Document,
        Paragraph,
        Text,
        Bold,
        Italic,
        Underline,
        Image.configure({
          inline: true,
        }),
        Collaborative,
      ]);

      const mediaResponse = await callMediaService({
        endPoint: `${getMediaEndPoint}${memory.id}`,
        headers: headersObj,
      });
      if (mediaResponse.data && mediaResponse.data.images) {
        const mediaList = mediaResponse.data.images;
        const mediaData = mapMediaList(mediaList);
        // scan content of the memory (json content)

        if (updatedDescription) {
          const contents = updatedDescription.content;
          const updatedDescriptionWithCaption =
            await addCaptionInMediaMemoryContent(contents, mediaData);
          updatedDescription.content = updatedDescriptionWithCaption;
        }
      }

      // Update the memory with the updated description
      await this.memory.update(
        {
          description: JSON.stringify(updatedDescription),
        },
        {
          silent: true,
          where: {
            id: memory.id,
          },
        }
      );
    }
  }

  // this is the rollback function which needs to be called if you want to undo the changes.
  // it converts JSON memory description back to HTML description.
  async updateAllMemoriesToHTML(memoryList) {
    for (let i = 0; i < memoryList.length; i += 1) {
      const memory = memoryList[i];
      const updatedDescription = generateHTML(JSON.parse(memory.description), [
        Document,
        Paragraph,
        Text,
        Bold,
        Italic,
        Underline,
        Image.configure({
          inline: true,
        }),
        Collaborative,
      ]);

      // Update the memory with the updated HTML description
      await this.memory.update(
        { description: updatedDescription },
        {
          where: {
            id: memory.id,
          },
        }
      );
    }
  }

  async execute() {
    try {
      const memoryList = await this.getAllHtmlMemories();
      // // iterate on this memory list and updated JSON description back to DB.
      await this.updateAllMemoriesToJSON(memoryList);

      // the following is a rollback function which will convert JSON memories back to HTML memories
      // await this.updateAllMemoriesToHTML(memoryList);
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new HtmlToJsonMemoryContentServiceForMigratedUser(Memory);
    return service;
  }
}

const instance = HtmlToJsonMemoryContentServiceForMigratedUser.create();
instance.execute();
