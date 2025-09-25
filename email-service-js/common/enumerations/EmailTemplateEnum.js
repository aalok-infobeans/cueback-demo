const EmailTemplateEnum = class {};

EmailTemplateEnum.AccountActivation = 'accountActivation';
EmailTemplateEnum.Invitation = 'invitation';
EmailTemplateEnum.ForgotPassword = 'forgotPassword';
EmailTemplateEnum.ChangePrimaryEmail = 'changePrimaryEmail';
EmailTemplateEnum.WritingReminderAnyFrequency = 'writingReminderAnyFrequency';
EmailTemplateEnum.WritingReminderBiWeekly = 'writingReminderBiWeekly';
EmailTemplateEnum.WritingReminderDaily = 'writingReminderDaily';
EmailTemplateEnum.WritingReminderFourTimesAWeek =
  'writingReminderFourTimesAWeek';
EmailTemplateEnum.WritingReminderStarterBiWeekly =
  'writingReminderStarterBiWeekly';
EmailTemplateEnum.WritingReminderStarterDaily = 'writingReminderStarterDaily';
EmailTemplateEnum.WritingReminderStarterFourTimesAWeek =
  'writingReminderStarterFourTimesAWeek';
EmailTemplateEnum.WritingReminderStarterWeekly = 'writingReminderStarterWeekly';
EmailTemplateEnum.WritingReminderWeekly = 'writingReminderWeekly';
EmailTemplateEnum.PromptRecommendation = 'promptRecommendation';

module.exports = EmailTemplateEnum;
