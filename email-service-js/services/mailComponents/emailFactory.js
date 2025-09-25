const contextLogger = require('../../core/logger');
const CompositeEmailPart = require('./compositeEmailPart');
const MemoryCreationReminder24HoursEmailPart = require('./specificParts/memoryCreationReminder24HoursEmailPart');
const MemoryCreationReminder72HoursEmailPart = require('./specificParts/memoryCreationReminder72HoursEmailPart');
const FirstMemoryCongratsEmailPart = require('./specificParts/firstMemoryCongratsEmailPart');
const DailyRecapEmailPart = require('./specificParts/dailyRecapEmailPart');
const WritingReminderEmailPart = require('./specificParts/writingReminderEmailPart');
const SurveySectionEmailPart = require('./specificParts/surveySectionEmailPart');
const FooterSectionEmailPart = require('./specificParts/footerSectionEmailPart');
const WritingReminderType = require('../../common/enumerations/WritingReminderType');

const logger = contextLogger.getContext('', {
  file: 'EmailFactory.js',
});

class EmailFactory {
  static createEmail(user) {
    const { userDetails, memories, notifications } = user;
    const { emailPreferences, config } = userDetails;
    const { writingReminders } = emailPreferences;
    const { welcomeSeries } = config;
    const compositeEmail = new CompositeEmailPart();
    // check to see if we should send this user welcome emails
    const nonCompositeEmail = [];

    if (emailPreferences.generalUpdates) {
      if (userDetails.accountAge == 24 && !welcomeSeries.second) {
        logger.info(
          `Welcome series mail 2 added to ${userDetails.primaryEmail} mail`
        );
        nonCompositeEmail.push('WS2');
      } else if (userDetails.accountAge == 48 && !welcomeSeries.third) {
        logger.info(
          `Welcome series mail 3 added to ${userDetails.primaryEmail} mail`
        );
        nonCompositeEmail.push('WS3');
      }
    }
    // the first memory reminders (24 hrs and 72 hrs)
    // the first memory congrats
    // the unsubscriptions are going to be controlled
    // by the writing reminder flag on UI
    // any writing remidner frequency apart from None
    // would send these emails to user.
    if (
      writingReminders &&
      writingReminders.frequency != WritingReminderType.None
    ) {
      if (
        memories.length == 0 &&
        userDetails.accountAge == 96 &&
        !userDetails.is_24hr_no_memory_survey_sent
      ) {
        logger.info(`Part NM24 added to ${userDetails.primaryEmail} mail`);
        compositeEmail.add(new MemoryCreationReminder24HoursEmailPart(user));
      } else if (
        memories.length == 0 &&
        userDetails.accountAge == 120 &&
        userDetails.is_24hr_no_memory_survey_sent &&
        !userDetails.is_72hr_no_memory_survey_sent
      ) {
        logger.info(`Part NM72 added to ${userDetails.primaryEmail} mail`);
        compositeEmail.add(new MemoryCreationReminder72HoursEmailPart(user));
      } else if (
        memories.length == 1 &&
        !userDetails.is_first_memory_survey_sent
      ) {
        logger.info(`Part FM added to ${userDetails.primaryEmail} mail`);
        compositeEmail.add(new FirstMemoryCongratsEmailPart(user));
      }
    }

    if (emailPreferences.memoryActivities) {
      if (notifications.length > 0) {
        logger.info(`Part DS added to ${userDetails.primaryEmail} mail`);
        compositeEmail.add(new DailyRecapEmailPart(user));
      }
    }

    // no need to check email prefrences here
    // if writing reminder is switched off. we send isWritingReminderDay off
    if (
      userDetails.isWritingReminderDay &&
      writingReminders.frequency != WritingReminderType.Monthly
    ) {
      logger.info(`Part WR added to ${userDetails.primaryEmail} mail`);
      compositeEmail.add(new WritingReminderEmailPart(user));
    }

    if (
      writingReminders &&
      writingReminders.frequency === WritingReminderType.Monthly &&
      userDetails.isWritingReminderDay
    ) {
      logger.info(`Part WR added to ${userDetails.primaryEmail} mail`);
      compositeEmail.add(new WritingReminderEmailPart(user));
    }
    if (compositeEmail.parts.length > 0) {
      // only add survey and footer section if there is any other part added so far.
      // No Survey section for now
      // compositeEmail.add(new SurveySectionEmailPart(user));
      compositeEmail.add(new FooterSectionEmailPart(user));
    } else {
      logger.info(`No parts added to ${userDetails.primaryEmail} mail`);
    }

    return { compositeEmail, nonCompositeEmail };
  }
}

module.exports = EmailFactory;
