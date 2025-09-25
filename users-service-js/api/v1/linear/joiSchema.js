const j = require('joi');
const joiEnglishMessages = require('../../../services/locales/en/joi');
const joiSpanishMessages = require('../../../services/locales/es/joi');
const joiJapaneseMessages = require('../../../services/locales/ja/joi');

const Joi = j.defaults((schema) =>
  schema.options({
    messages: {
      es: joiSpanishMessages,
      en: joiEnglishMessages,
      ja: joiJapaneseMessages,
    },
  })
);
const AkshaySchema = Joi.string()
  .valid('Akshay Sharma')
  .external(() => {
    return '249db869-2cc8-475e-a08d-3a49bac11457';
  });
const SathyaSchema = Joi.string()
  .valid('Sathyanarayanan Vaithianathan')
  .external(() => {
    return 'fe3675e3-ecf3-4749-b315-be97c4adf766';
  });
const PabloSchema = Joi.string()
  .valid('Pablo Olavarrieta')
  .external(() => {
    return '39cc969a-148e-4359-a6b3-70093e61e597';
  });
const KellySchema = Joi.string()
  .valid('Kelly Kavousi')
  .external(() => {
    return '926479b5-0e37-4d82-872b-aef4bcd8d9df';
  });
const MariaSchema = Joi.string()
  .valid('Maria Gerges')
  .external(() => {
    return '70c87eed-d070-49b5-a5ff-8e3ed1e0d925';
  });
// Separate captcha schema for body validation
const captchaSchema = Joi.object({
  captcha: Joi.string().required(),
});

// Username/password schema for header validation
const credentialsSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
});

const sharedPayloadSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  source: Joi.string().required(),
  email: Joi.alternatives()
    .try(Joi.string().email(), Joi.string().valid('No user email available'))
    .required(),
  includeGSheetTemplate: Joi.boolean().optional(),
});

const bookOrderPayloadSchema = Joi.object({
  orderTotal: Joi.string().required(),
  code: Joi.string().optional(),
  copies: Joi.object({
    color: Joi.string().optional(),
    bw: Joi.string().optional(),
  }).required(),
  recipient: Joi.object({
    name: Joi.string().required(),
    email: Joi.string().required(),
    phone: Joi.string().allow(''),
    dateToSendGift: Joi.string().required(),
    giftMessage: Joi.string().required().allow(''),
    timeZoneToSendGift: Joi.string().optional().allow(''),
  }).optional(),
  sender: Joi.object({
    whoseStories: Joi.string().required(),
    name: Joi.string().required(),
    email: Joi.string().required(),
    phone: Joi.string().allow(''),
    memoriesAvailability: Joi.string().required().allow(''),
  }).required(),
});

// Label schemas with transformations
const UserFeedbackLabelSchema = Joi.string()
  .valid('User Feedback (DONT DELETE)')
  .external(() => {
    return 'c090dd21-71ba-45ce-b1cc-070a37c4987a';
  });
const BugLabelSchema = Joi.string()
  .valid('Bug (DONT DELETE)')
  .external(() => {
    return '759c3f56-789b-4ec0-bec8-ad7ba4ab5aff';
  });
const FeatureRequestLabelSchema = Joi.string()
  .valid('Feature Request (DONT DELETE)')
  .external(() => {
    return '2460b117-4c55-43b8-be9c-cfe69dce4132';
  });
const ApiBugLabelSchema = Joi.string()
  .valid('API BUG (DONT DELETE)')
  .external(() => {
    return '27f9dddb-5901-47b5-aa7f-bb0b52669b30';
  });
// Team schemas
const CrmTeamSchema = Joi.object({
  team: Joi.string()
    .valid('CRM')
    .external(() => {
      return 'fbaa6204-9bc5-4c39-8c71-4ad28adf3e08';
    })
    .required(),
  member: Joi.alternatives().try(MariaSchema, KellySchema).required(),
  labels: Joi.array()
    .items(
      Joi.alternatives().try(
        UserFeedbackLabelSchema,
        BugLabelSchema,
        FeatureRequestLabelSchema
      )
    )
    .required(),
});

const BackendTeamSchema = Joi.object({
  team: Joi.string()
    .valid('Backend')
    .external(() => {
      return '7365f6e1-58c7-4a19-a549-e7749d50f388';
    })

    .required(),
  labels: Joi.array()
    .items(Joi.alternatives().try(ApiBugLabelSchema, BugLabelSchema))
    .required(),
  member: Joi.alternatives()
    .try(AkshaySchema, SathyaSchema, PabloSchema)
    .required(),
});

const DesignTeamSchema = Joi.object({
  team: Joi.string()
    .valid('Design')
    .external(() => {
      return '52f9eaea-426d-4266-94b6-03cd79d398af';
    })

    .required(),
  member: Joi.alternatives().try(PabloSchema, KellySchema).required(),
});

const FrontendTeamSchema = Joi.object({
  team: Joi.string()
    .valid('Frontend')
    .external(() => {
      return '613ca7e9-c5db-4c1e-9ff8-e91364bd6e7f';
    })

    .required(),
  labels: Joi.array()
    .items(
      Joi.alternatives().try(
        FeatureRequestLabelSchema,
        UserFeedbackLabelSchema,
        BugLabelSchema
      )
    )
    .required(),
  member: Joi.alternatives()
    .try(SathyaSchema, KellySchema, PabloSchema)
    .required(),
});

const BookOrderSchema = Joi.object({
  team: Joi.string()
    .valid('CRM-book-purchase')
    .external(() => {
      return 'e9d55110-f42b-4aaa-884b-f22c072f7d0b';
    })

    .required(),
});

// Main feedback schema using alternatives (similar to discriminated union)
const feedbackDto = Joi.alternatives()
  .try(
    CrmTeamSchema.concat(sharedPayloadSchema),
    BackendTeamSchema.concat(sharedPayloadSchema),
    DesignTeamSchema.concat(sharedPayloadSchema),
    FrontendTeamSchema.concat(sharedPayloadSchema),
    BookOrderSchema.concat(bookOrderPayloadSchema)
  )
  .required();

// Create all possible combinations
const createTeamSchemaWithAuth = (teamSchema, payloadSchema) => {
  return Joi.alternatives().try(
    // With captcha
    teamSchema.concat(payloadSchema).concat(captchaSchema),
    // With username/password
    teamSchema.concat(payloadSchema).concat(
      Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
      })
    )
  );
};

const feedbackValidationDTO = Joi.alternatives()
  .try(
    createTeamSchemaWithAuth(CrmTeamSchema, sharedPayloadSchema),
    createTeamSchemaWithAuth(BackendTeamSchema, sharedPayloadSchema),
    createTeamSchemaWithAuth(DesignTeamSchema, sharedPayloadSchema),
    createTeamSchemaWithAuth(FrontendTeamSchema, sharedPayloadSchema),
    createTeamSchemaWithAuth(BookOrderSchema, bookOrderPayloadSchema)
  )
  .required();

module.exports = {
  feedbackDto,
  feedbackValidationDTO,
  credentialsSchema,
  bookOrderPayloadSchema,
};
