const sgMail = require('@sendgrid/mail');
const util = require('util');
const contextLogger = require('../../core/logger');
const { envData } = require('../../config/config');

const { FROM_EMAIL_ID, EMAIL_SENDER_ID, SEND_GRID_API_KEY } = envData;
const logger = contextLogger.getContext('', {
  file: 'SendgridEmailByDynamicTemplate.js',
});

module.exports = class Email {
  constructor() {
    this.emailId = FROM_EMAIL_ID;
    this.senderId = EMAIL_SENDER_ID;
    this.sendGridKey = SEND_GRID_API_KEY;
    sgMail.setApiKey(SEND_GRID_API_KEY);
  }

  chunkArray(myArray, chunkSize) {
    const results = [];
    while (myArray.length) {
      results.push(myArray.splice(0, chunkSize));
    }
    return results;
  }

  async sendMailWithDynamicTemplate(
    name,
    primaryEmail,
    subject,
    emailTemplateInfo,
    from = { emailId: this.emailId, senderId: this.senderId }
  ) {
    if (typeof primaryEmail == 'string') {
      // eslint-disable-next-line no-param-reassign
      primaryEmail = primaryEmail.split(',');
    }
    const { groupID, templateID, previewText } = emailTemplateInfo;

    let batches = [];
    batches = this.chunkArray(primaryEmail, 40);
    logger.info(
      `Batches to be processed :: ${util.inspect(batches, false, null, true)}`
    );

    // eslint-disable-next-line no-restricted-syntax
    for (const batch of batches) {
      const mailOptions = {
        to: batch,
        from: { email: from.emailId, name: from.senderId }, // sender address
        reply_to: { email: from.emailId, name: from.senderId },
        subject,
        dynamic_template_data: {
          data: emailTemplateInfo.data ? emailTemplateInfo.data : '',
        },
        templateId: templateID,
        previews: {
          plain_text: previewText || '',
        },
      };
      if (groupID) {
        mailOptions.asm = {
          group_id: groupID,
        };
      }
      sgMail
        .send(mailOptions)
        .then((response) => {
          logger.info(
            `Email sent successfully :: ${JSON.stringify(
              response[0].statusCode
            )}`
          );
        })
        .catch((error) => {
          logger.error(`Error while sending mail - ${error})}`);
        });
    }
  }

  async sendMailWithLocalHtml(
    to,
    subject,
    text,
    html,
    type,
    from = {
      emailId: this.emailId,
      senderId: this.senderId,
      name: 'My Stories Matter',
    }
  ) {
    try {
      const msg = {
        to: Array.isArray(to)
          ? to.map((email) => ({ email }))
          : [{ email: to }],
        from: { email: from.emailId, name: from.name },
        reply_to: { email: from.emailId, name: from.name },
        subject,
        content: [
          {
            type: 'text/html',
            value: html,
          },
        ],
        categories: type, // to track in SendGrid console
      };
      await sgMail.send(msg);
    } catch (error) {
      throw new Error(
        `Error occurred while trying to send mail to ${to} due to ${error.message}`
      );
    }
  }
};
