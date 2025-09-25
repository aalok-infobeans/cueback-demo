const sgMail = require('@sendgrid/mail');
const postmark = require('postmark');
const util = require('util');
const contextLogger = require('../../core/logger');
const { envData } = require('../../config/config');
const ConstantEmail = require('../../common/enumerations/ConstantEmail');

const {
  FROM_EMAIL_ID,
  EMAIL_SENDER_ID,
  SEND_GRID_API_KEY,
  POSTMARK_SERVER_API_TOKEN,
} = envData;
const logger = contextLogger.getContext('', {
  file: 'SendgridEmailByDynamicTemplate.js',
});

module.exports = class Email {
  constructor() {
    this.emailId = FROM_EMAIL_ID;
    this.senderId = EMAIL_SENDER_ID;
    this.sendGridKey = SEND_GRID_API_KEY;
    this.postmarkClient = new postmark.ServerClient(POSTMARK_SERVER_API_TOKEN);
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

  // sending email by postmark logic

  async sendDynamicEmailByPostmark(
    firstName,
    primaryEmail,
    emailTemplateInfo,
    from = { emailId: this.emailId, senderId: this.senderId }
  ) {
    if (typeof primaryEmail === 'string') {
      // eslint-disable-next-line no-param-reassign
      primaryEmail = primaryEmail.split(',');
    }
    const { templateID, data } = emailTemplateInfo;

    logger.info(`Sending email using Postmark to ${primaryEmail}`);

    try {
      const emailPromises = primaryEmail.map((recipient) =>
        this.postmarkClient.sendEmailWithTemplate({
          From: `${from.senderId} <${from.emailId}>`, // Corrected From format
          To: recipient,
          TemplateId: templateID,
          TemplateModel: {
            first_name: firstName, // Matching the template variable
            action_url: data.action_url, // Dynamic link for button
            verification_url: data.verification_url, // Backup link
          },
          BCC: ConstantEmail.BCC_FOR_ACCOUNT_VERIFICATION_EMAIL,
        })
      );

      const responses = await Promise.all(emailPromises);
      logger.info(
        `Emails sent successfully via Postmark: ${JSON.stringify(responses)}`
      );
    } catch (error) {
      logger.error(`Error sending email via Postmark: ${error.message}`);
    }
  }
};
