/* eslint-disable no-await-in-loop */
const { generateHTML, generateJSON } = require('@tiptap/html');
const { Document } = require('@tiptap/extension-document');
const { Paragraph } = require('@tiptap/extension-paragraph');
const { Text } = require('@tiptap/extension-text');
const { Bold } = require('@tiptap/extension-bold');
const { Italic } = require('@tiptap/extension-italic');
const { Image } = require('@tiptap/extension-image');
const { Underline } = require('@tiptap/extension-underline');
const { Memory } = require('../../models');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'htmlToJsonMemoryContentService.js',
});

/*
 * The command to run this script is
 *  'node .\services\tiptapMigrationServices\htmlToJsonMemoryContentService.js'
 */
class HtmlToJsonMemoryContentService {
  constructor(memory) {
    this.memory = memory;
  }

  // this fetches all the memories in the system. Add hardcoded ID
  async getAllHtmlMemories() {
    let memories;
    try {
      memories = await this.memory.findAll({
        where: {
          owner_id: ['f2267ce5-e031-4b5a-840a-40ca5ae7d1d2'],
        },
        attributes: ['id', 'description'],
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
    for (let i = 0; i < memoryList.length; i += 1) {
      const memory = memoryList[i];
      // we need to provide all kinds of HTML tags
      // which might be in our HTML memory body content.
      const updatedDescription = generateJSON(memory.description, [
        Document,
        Paragraph,
        Text,
        Bold,
        Italic,
        Underline,
        Image.configure({
          inline: true,
        }),
      ]);

      // Update the memory with the updated description
      await this.memory.update(
        { description: JSON.stringify(updatedDescription) },
        {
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
      // iterate on this memory list and updated JSON description back to DB.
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
    const service = new HtmlToJsonMemoryContentService(Memory);
    return service;
  }
}

const instance = HtmlToJsonMemoryContentService.create();
instance.execute();
