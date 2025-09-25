/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { Op } = require('sequelize');
const nodemailer = require('nodemailer');
const EmailReplyParser = require('email-reply-parser');
const { ImapFlow } = require('imapflow');
const { HttpStatusCode } = require('axios');
const { simpleParser } = require('mailparser');
const contextLogger = require('../../core/logger');
const { User } = require('../../models/usermodels');
const { Prompt } = require('../../models/promptsmodels');
const { callMemoryService } = require('../../core/serviceCallUtils');
const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const { envData } = require('../../config/config');
const {
  decodeHashIDToSequenceIDNumber,
  encodeSequenceIDToHashID,
} = require('../../core/hashidUtils');

const {
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
  MAIL_MEMORY_EMAIL_ADDRESS,
  MAIL_MEMORY_EMAIL_PASSWORD,
  WEBAPP_BASE_URL,
} = envData;

const logger = contextLogger.getContext('', {
  file: 'memoryFromMailService.js',
});

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

const client = new ImapFlow({
  host: 'imap.gmail.com',
  port: 993,
  secure: true,
  auth: {
    user: MAIL_MEMORY_EMAIL_ADDRESS,
    pass: MAIL_MEMORY_EMAIL_PASSWORD,
  },
});

// Initialize nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: MAIL_MEMORY_EMAIL_ADDRESS,
    pass: MAIL_MEMORY_EMAIL_PASSWORD,
  },
});

module.exports = class MemoryFromMailService {
  constructor(user, prompt) {
    this.user = user;
    this.prompt = prompt;
  }

  async checkIfSenderExistsAsAUser(senderEmail) {
    const userData = await User.findOne({
      where: { primary_email: senderEmail },
      raw: true,
      attributes: [
        ['cognito_uid', 'cognitoUid'],
        ['primary_email', 'primaryEmail'],
        ['first_name', 'firstName'],
        ['last_name', 'lastName'],
      ],
    });

    if (userData) return userData;
    return null;
  }

  async createMemoryFromMailContent(
    user,
    title,
    date,
    memoryContent,
    promptDetails
  ) {
    try {
      logger.info(
        `Creating draft: new draft memory for user ${user.cognitoUid}`
      );
      logger.info(`Creating draft: title of the draft : "${title}"`);
      const addMemoryEndpoint = '/v1/memories/';
      const tiptapCompatibleMemoryJson = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: memoryContent }],
          },
        ],
      };
      const requestBody = {
        title: promptDetails ? promptDetails.prompt_question : title,
        promptID: promptDetails ? promptDetails.encodedPromptID : undefined, // expected a valid prompt ID
        author: user.cognitoUid,
        occurred: date,
        status: 2, // drafts
        content: tiptapCompatibleMemoryJson,
        visibility: 1, // private
        collectionID: [],
        selectedFriends: [],
        whoElseWasThere: [],
        isCollaborative: false,
        collaborators: [],
        tags: [],
      };
      logger.info(
        `Creating draft: calling memory service to create memory draft`
      );
      headersObj.userid = user.cognitoUid;
      const response = await callMemoryService({
        endPoint: addMemoryEndpoint,
        headers: headersObj,
        methodName: 'POST',
        requestBody,
      });
      const { data, code } = response;
      if (code == HttpStatusCode.Ok) {
        const [memoryDetails] = data;
        logger.info(
          `Creating draft: Successful response from create memory endpoint for user ${memoryDetails.author.userID}`
        );
        logger.info(
          `Creating draft: Memory converted from mail to draft successfully`
        );
        return memoryDetails;
      }
    } catch (error) {
      logger.info(
        `Failed to convert mail content into memory by calling create memory endpoint, error ${error.message}`
      );
      throw error;
    }
    return null;
  }

  async handleSucessfulMemoryCreation(memoryDetails, senderAddress, messageId) {
    const { memoryID, title } = memoryDetails;

    const recipient = senderAddress;
    const subject = 'You’ve saved a new memory!';
    const previewText = `"${title}"  is on your My Stories Matter account. Review, edit, and continue reminiscing!`;
    const htmlMailContent = `
    <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">
      ${previewText}
    </div>
    <div>
      Hi!<br>
      Your new memory “${title}” has been successfully saved to your account. <br>
      <a href="${WEBAPP_BASE_URL}/memories/${memoryID}">View my memory</a>
    </div>
  `;
    const response = await transporter.sendMail({
      from: {
        name: 'My Stories Matter - Memories by Mail',
        address: MAIL_MEMORY_EMAIL_ADDRESS,
      },
      to: recipient,
      subject,
      html: htmlMailContent, // HTML version of the email with preview text
    });
    await client.messageFlagsAdd(messageId, ['\\Seen']);
    // await client.messageMove(messageId, 'processed');
    logger.info(`Succesful memory creation reply sent  to: ${recipient}`);
  }

  async handleMemoryCreationFailedDueToException(
    subject,
    senderAddress,
    messageId,
    errorStack = {} // error stack
  ) {
    await this.sendReply(
      ['kiran.pyati@infobeans.com', 'developer@mystoriesmatter.com'],
      'Memory Creation Failed',
      `Memory creation failed for user ${senderAddress} with mail subject : ${subject}. Please investigate.\n Error Details : ${errorStack}`
    );
    await client.messageFlagsAdd(messageId, ['\\Seen']);
    // await client.messageMove(messageId, 'unprocessed');
  }

  async handleMemoryCreationFailedDueToUserNotFound(senderAddress, messageId) {
    const recipient = senderAddress;
    const subject = `Important: Unable to save new memory from your email reply`;
    const previewText = `We couldn’t find an account with your email address. Create an account on My Stories Matter to save memories from your email.`;
    const htmlMailContent = `
    <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">
      ${previewText}
    </div>
    <div>
      We’re sorry - we couldn’t find an account on My Stories Matter for ${recipient}.<br>
      To save and preserve your memories, please visit <a href="${WEBAPP_BASE_URL}" target="_blank">www.mystoriesmatter.com</a> to create an account. <br>
      If you think this is a mistake or if you have questions, please email <a href="mailto:support@mystoriesmatter.com" target="_blank">support@mystoriesmatter.com</a>.
    </div>
  `;
    const response = await transporter.sendMail({
      from: {
        name: 'My Stories Matter - Memories by Mail',
        address: MAIL_MEMORY_EMAIL_ADDRESS,
      },
      to: recipient,
      subject,
      html: htmlMailContent,
    });
    await client.messageFlagsAdd(messageId, ['\\Seen']);
    //   await client.messageMove(messageId, 'unprocessed');
    logger.info(
      `Memory creation failed due to email not found reply sent  to: ${recipient}`
    );
  }

  async sendReply(recipient, subject, body, previewText) {
    const htmlContent = `
    <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">
      ${previewText}
    </div>
    <div>
      ${body}
    </div>
  `;

    const response = await transporter.sendMail({
      from: {
        name: 'My Stories Matter - Mail Memories',
        address: MAIL_MEMORY_EMAIL_ADDRESS,
      },
      to: recipient,
      subject,
      text: body, // Plain text version of the email
      html: htmlContent, // HTML version of the email with preview text
    });

    logger.info(`Reply sent successfully to: ${recipient}`);
  }

  async checkMemoryContentForPrompt(subject, memoryContent) {
    // check for prompt text in the memory content
    // Regular expression to match the prompt text
    const pattern = /Prompt:<\/span><br>\s*(.*?[?.])/;

    // Match the pattern within the htmlContent
    const match = memoryContent.match(pattern);

    // Check if a match was found
    let promptTextFromMemoryContent = null;
    if (match && match[1]) {
      promptTextFromMemoryContent = match[1].trim();
    }
    if (promptTextFromMemoryContent) {
      const promptDetails = await this.prompt.findOne({
        where: {
          prompt_question: promptTextFromMemoryContent,
        },
        attributes: ['id', 'prompt_question', 'image'],
      });
      if (promptDetails) {
        promptDetails.encodedPromptID = encodeSequenceIDToHashID(
          promptDetails.id
        );
        return promptDetails;
      }
    }
    return null;
  }

  async execute() {
    await client.connect();
    await client.mailboxOpen('INBOX', { readOnly: false });
    logger.info('Connected to inbox and processing unread emails.');

    try {
      const lock = await client.getMailboxLock('INBOX');
      try {
        const searchResults = await client.search({ seen: false });

        if (searchResults.length === 0) {
          logger.info('No unread emails found.');
        } else {
          logger.info(
            `Found ${searchResults.length} unread mails, starting to process them into memories`
          );
          for (const messageId of searchResults) {
            const message = await client.fetchOne(messageId, {
              source: true,
              envelope: true,
            });

            if (message) {
              const parsed = await simpleParser(message.source);
              const { subject, from, date, text, headers, textAsHtml, html } =
                parsed;
              const senderAddress = from.value[0].address;
              logger.info(
                `Processing mail from user "${senderAddress}", with subject "${subject}"`
              );

              try {
                const emailReplyParser = new EmailReplyParser();

                // only pick up the replied section of the mail.
                const parsedText = emailReplyParser.parseReply(text);
                logger.info(
                  `Checking if user "${senderAddress}" exists in our db`
                );
                const user = await this.checkIfSenderExistsAsAUser(
                  senderAddress
                );

                if (user) {
                  logger.info(
                    `User "${senderAddress}" found in db. Proceeding with memory creation`
                  );

                  const promptDetails = await this.checkMemoryContentForPrompt(
                    subject,
                    html
                  );

                  const memoryResponse = await this.createMemoryFromMailContent(
                    user,
                    subject,
                    date,
                    parsedText,
                    promptDetails
                  );

                  if (memoryResponse) {
                    await this.handleSucessfulMemoryCreation(
                      memoryResponse,
                      senderAddress,
                      messageId
                    );
                  }
                } else {
                  logger.error(
                    `User "${senderAddress}" not found in db. Notifying them to use correct email address`
                  );
                  await this.handleMemoryCreationFailedDueToUserNotFound(
                    senderAddress,
                    messageId
                  );
                }

                logger.info(
                  `Processing finished for mail from user "${senderAddress}", with subject "${subject}"`
                );
              } catch (error) {
                logger.error(
                  `Memory creation failed for user ${senderAddress} for mail with subject ${subject}, due to error : ${error.message}`
                );
                logger.error(error.stack);
                await this.handleMemoryCreationFailedDueToException(
                  subject,
                  senderAddress,
                  messageId,
                  error.stack
                );
              }
            }
          }
        }
      } catch (error) {
        logger.error(
          `Error occurred in processing the unread emails ${error.message}`
        );
        logger.error(error.stack);
      } finally {
        lock.release();
      }
    } catch (error) {
      logger.error(
        `Catch all: Error occurred while processing mails, process shutting down: ${error.message}`
      );
    } finally {
      await client.mailboxClose('INBOX');
    }
  }

  static create() {
    const service = new MemoryFromMailService(User, Prompt);
    return service;
  }
};
