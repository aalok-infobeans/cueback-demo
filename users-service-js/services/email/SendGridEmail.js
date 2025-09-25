const Mailgen = require('mailgen');
const sgMail = require('@sendgrid/mail');
const util = require('util');
const path = require('path');
const contextLogger = require('../../core/logger');
const EmailTemplateEnum = require('../../common/enumerations/EmailTemplateEnum');
const { envData } = require('../../config/config');

const { FROM_EMAIL_ID, EMAIL_SENDER_ID, SEND_GRID_API_KEY } = envData;
const logger = contextLogger.getContext('', {
  file: 'SendGridEmail.js',
});

module.exports = class Email {
  constructor() {
    this.emailId = FROM_EMAIL_ID;
    this.senderId = EMAIL_SENDER_ID;
    this.sendGridKey = SEND_GRID_API_KEY;
    sgMail.setApiKey(SEND_GRID_API_KEY);
  }

  async sendMail(
    name,
    to,
    subject,
    body,
    cc,
    bcc,
    attachments,
    showIntro = true
  ) {
    try {
      this.mailGenerator(
        true,
        name,
        to,
        subject,
        body,
        cc,
        bcc,
        attachments,
        showIntro
      );
    } catch (error) {
      logger.error('Unable to send Email ::');
      logger.error(error.stack);
    }
  }

  // sendMailWithTemplate Function is used to send the Mail to user with custom template.
  async sendMailWithTemplate(
    name,
    to,
    subject,
    body,
    cc,
    bcc,
    attachments,
    showIntro = true
  ) {
    try {
      this.mailGenerator(
        false,
        name,
        to,
        subject,
        body,
        cc,
        bcc,
        attachments,
        showIntro
      );
    } catch (error) {
      logger.error('Unable to send Email ::');
      logger.error(error.stack);
    }
  }

  chunkArray(myArray, chunkSize) {
    const results = [];

    while (myArray.length) {
      results.push(myArray.splice(0, chunkSize));
    }

    return results;
  }

  async mailGenerator(
    admin,
    name,
    to,
    subject,
    body,
    cc,
    bcc,
    attachments,
    showIntro
  ) {
    const commonData = {
      name: 'My Stories Matter',
      link: 'websitelink',
      logo: 'logolink',
    };
    let mailGenerator;
    switch (body.template) {
      case EmailTemplateEnum.AccountActivation:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/accountActivationTemplate.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.ForgotPassword:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/forgotPasswordTemplate.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.ChangePrimaryEmail:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/changePrimaryEmail.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.WritingReminderAnyFrequency:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/writingReminderAnyFrequency.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.WritingReminderBiWeekly:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/writingReminderBiWeekly.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.WritingReminderDaily:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/writingReminderDaily.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.WritingReminderFourTimesAWeek:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/writingReminderFourTimesAWeek.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.WritingReminderStarterBiWeekly:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/writingReminderStarterBiWeekly.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.WritingReminderStarterDaily:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/writingReminderStarterDaily.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.WritingReminderStarterFourTimesAWeek:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/writingReminderStarterFourTimesAWeek.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.WritingReminderStarterWeekly:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/writingReminderStarterWeekly.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.WritingReminderWeekly:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/writingReminderWeekly.ejs'
            ),
          },
          product: commonData,
        });
        break;
      case EmailTemplateEnum.PromptRecommendation:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve(
              'services/email/templates/promptRecommendationTemplate.ejs'
            ),
          },
          product: commonData,
        });
        break;
      default:
        mailGenerator = new Mailgen({
          theme: {
            path: path.resolve('services/email/templates/emailTemplate.ejs'),
          },
          product: commonData,
        });
    }

    const prefix = '';

    let intro = '';
    if (showIntro) {
      intro = prefix + subject;
    }

    const email = {
      body: {
        name,
        intro: admin ? intro : null,
        outro: admin ? body : [body],
      },
    };

    if (typeof to == 'string') {
      // eslint-disable-next-line no-param-reassign
      to = to.split(',');
    }

    let batches = [];
    batches = this.chunkArray(to, 40);
    // const generatedText = mailGenerator.generatePlaintext(email);
    const generatedHtml = mailGenerator.generate(email);
    logger.info(
      `Batches to be processed :: ${util.inspect(batches, false, null, true)}`
    );

    // eslint-disable-next-line no-restricted-syntax
    for (const batch of batches) {
      const mailOptions = {
        to: batch,
        from: { email: this.emailId, name: this.senderId }, // sender address
        subject,
        html: generatedHtml,
      };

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
};
