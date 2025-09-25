/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { generateUnsubscribeToken } = require('../../core/jwtUtils');
const EmailPart = require('./emailPart');
const mailSkeletonHtml = require('./specificParts/html/mailSkeletonHTML');
const subjectLines = require('./subjectLines');
const previewTexts = require('./previewTexts');
const footerText = require('./footerText');
const EmailPartType = require('../../common/enumerations/EmailPartType');
const { envData } = require('../../config/config');

const { WEBAPP_BASE_URL } = envData;

class CompositeEmailPart extends EmailPart {
  constructor() {
    super();
    this.parts = [];
  }

  add(part) {
    this.parts.push(part);
  }

  chooseSubjectLine(typeAggr) {
    typeAggr.sort();
    const mailTypes = typeAggr.join(',');
    const possibleSubjects = subjectLines[mailTypes];
    if (possibleSubjects && possibleSubjects.length > 0) {
      return possibleSubjects[
        Math.floor(Math.random() * possibleSubjects.length)
      ];
    }
    return 'Default Subject Line';
  }

  choosePreviewText(typeAggr) {
    typeAggr.sort();
    const mailTypes = typeAggr.join(',');
    const possiblePreviewTexts = previewTexts[mailTypes];
    if (possiblePreviewTexts && possiblePreviewTexts.length > 0) {
      return possiblePreviewTexts[
        Math.floor(Math.random() * possiblePreviewTexts.length)
      ];
    }
    return 'Default preview text';
  }

  chooseFooterText(typeAggr, user) {
    const { cognitoUid } = user;
    const token = generateUnsubscribeToken(cognitoUid);
    const unsubscribeURL = `${WEBAPP_BASE_URL}/unsubscribe?userID=${cognitoUid}&token=${token}&emailtype=ALL`;

    // checking is it WR or not
    const isWritingReminder = typeAggr.includes(
      EmailPartType.WRITING_REMINDER_PART
    );

    // defining the email addresses based on the condition
    const emailDisplayText = isWritingReminder
      ? 'emailmemories@mystoriesmatter.com'
      : 'support@mystoriesmatter.com';
    if (typeAggr.length > 1) {
      const multipleSectionFooterText = footerText.MultiSection.replace(
        '{{emailDisplayText}}',
        emailDisplayText
      ).replace('{{unsubscribeURL}}', unsubscribeURL);

      return multipleSectionFooterText;
    }

    const unsubscribeETURL = `${WEBAPP_BASE_URL}/unsubscribe?userID=${cognitoUid}&token=${token}&emailtype=${typeAggr[0]}`;
    const singleSectionFooterText = footerText.SingleSection.replace(
      '{{emailType}}',
      EmailPartType.displayString(typeAggr[0])
    )
      .replace('{{emailDisplayText}}', emailDisplayText)
      .replace('{{unsubscribeETURL}}', unsubscribeETURL)
      .replace('{{unsubscribeURL}}', unsubscribeURL);
    return singleSectionFooterText;
  }

  async render(user) {
    let contentAggr = '';
    let partPromptId = null;
    const typeAggr = [];
    for (const part of this.parts) {
      const partDetails = await part.render();
      const { content, type, promptId } = partDetails;

      contentAggr = `${contentAggr} ${content}`;
      if (type) {
        typeAggr.push(type);
      }
      if (promptId && !partPromptId) {
        partPromptId = promptId; // Assigning the prompt ID
      }
    }
    let content = mailSkeletonHtml;
    content = content.replace('{{mailContent}}', contentAggr);
    content = content.replace(
      '{{previewText}}',
      this.choosePreviewText(typeAggr)
    );
    content = content.replace(
      '{{footerText}}',
      this.chooseFooterText(typeAggr, user)
    );
    const partDetails = {
      subjectLine: this.chooseSubjectLine(typeAggr),
      content,
      type: typeAggr,
      partPromptId,
    };

    return partDetails;
  }
}

module.exports = CompositeEmailPart;
