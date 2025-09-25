// feedback-schemas.d.ts
// TypeScript declaration file for Joi validation schemas

// Base interfaces
export interface SharedPayload {
  title: string;
  description: string;
  source: string;
  email: string;
  includeGSheetTemplate?: boolean;
}

// Book order related interfaces
export interface BookOrderCopies {
  color?: string;
  bw?: string;
}

export interface BookOrderRecipient {
  name: string;
  email: string;
  phone: string;
  dateToSendGift: string;
  giftMessage: string;
  timeZoneToSendGift: string;
}

export interface BookOrderSender {
  whoseStories: string;
  name: string;
  email: string;
  phone: string;
  learnMoreAboutCoaching: boolean;
  memoriesAvailability: string;
}

export interface BookOrderPayload {
  orderTotal: string;
  code?: string;
  copies: BookOrderCopies;
  recipient?: BookOrderRecipient;
  sender: BookOrderSender;
}

// Team member types
export type TeamMember =
  | 'Akshay Sharma'
  | 'Sathyanarayanan Vaithianathan'
  | 'Pablo Olavarrieta'
  | 'Kelly Kavousi'
  | 'Maria Gerges';

// Label types
export type UserFeedbackLabel = 'User Feedback (DONT DELETE)';
export type BugLabel = 'Bug (DONT DELETE)';
export type FeatureRequestLabel = 'Feature Request (DONT DELETE)';
export type ApiBugLabel = 'API BUG (DONT DELETE)';

export type CrmLabels = UserFeedbackLabel | BugLabel | FeatureRequestLabel;
export type BackendLabels = ApiBugLabel | BugLabel;
export type FrontendLabels = FeatureRequestLabel | UserFeedbackLabel | BugLabel;

// Team-specific feedback interfaces
export interface CrmTeamFeedback extends SharedPayload {
  team: 'CRM';
  member: 'Maria Gerges' | 'Kelly Kavousi';
  labels: CrmLabels[];
}

export interface BackendTeamFeedback extends SharedPayload {
  team: 'Backend';
  member:
    | 'Akshay Sharma'
    | 'Sathyanarayanan Vaithianathan'
    | 'Pablo Olavarrieta';
  labels: BackendLabels[];
}

export interface DesignTeamFeedback extends SharedPayload {
  team: 'Design';
  member: 'Pablo Olavarrieta' | 'Kelly Kavousi';
  // Design team doesn't have labels in the original schema
}

export interface FrontendTeamFeedback extends SharedPayload {
  team: 'Frontend';
  member:
    | 'Sathyanarayanan Vaithianathan'
    | 'Kelly Kavousi'
    | 'Pablo Olavarrieta';
  labels: FrontendLabels[];
}

export interface BookOrderFeedback extends BookOrderPayload {
  team: 'CRM-book-purchase';
}

// Authentication interfaces
export interface CaptchaAuth {
  captcha: string;
}

export interface CredentialsAuth {
  username: string;
  password: string;
}

// Union types for main DTOs
export type FeedbackDto =
  | CrmTeamFeedback
  | BackendTeamFeedback
  | DesignTeamFeedback
  | FrontendTeamFeedback
  | BookOrderFeedback;

export type AuthMethod = CaptchaAuth | CredentialsAuth;

export type FeedbackValidationDto =
  | (CrmTeamFeedback & AuthMethod)
  | (BackendTeamFeedback & AuthMethod)
  | (DesignTeamFeedback & AuthMethod)
  | (FrontendTeamFeedback & AuthMethod)
  | (BookOrderFeedback & AuthMethod);

// Utility types for better type inference
export type TeamType = FeedbackDto['team'];
export type MemberByTeam<T extends TeamType> = T extends 'CRM'
  ? CrmTeamFeedback['member']
  : T extends 'Backend'
  ? BackendTeamFeedback['member']
  : T extends 'Design'
  ? DesignTeamFeedback['member']
  : T extends 'Frontend'
  ? FrontendTeamFeedback['member']
  : never;

export type LabelsByTeam<T extends TeamType> = T extends 'CRM'
  ? CrmLabels[]
  : T extends 'Backend'
  ? BackendLabels[]
  : T extends 'Frontend'
  ? FrontendLabels[]
  : never;

// Type guards for runtime type checking
export type FeedbackTypeGuard<T extends FeedbackDto> = (
  feedback: FeedbackDto
) => feedback is T;

// Validation result types (for Joi validation results)
export interface ValidationError {
  message: string;
  details: Array<{
    message: string;
    path: string[];
    type: string;
  }>;
}

export interface ValidationResult<T> {
  error?: ValidationError;
  value?: T;
}

// Joi schema types (the actual exported schemas from your module)
export interface JoiSchema<T = any> {
  validate(value: any): ValidationResult<T>;
  validateAsync(value: any): Promise<T>;
}

// Module exports - these correspond to your actual exported schemas
export declare const feedbackDto: JoiSchema<FeedbackDto>;
export declare const feedbackValidationDTO: JoiSchema<FeedbackValidationDto>;
export declare const credentialsSchema: JoiSchema<CredentialsAuth>;
export declare const bookOrderPayloadSchema: JoiSchema<BookOrderPayload>;

// Helper type for creating partial feedback objects during construction
export type PartialFeedback<T extends FeedbackDto> = Partial<T> &
  Pick<T, 'team'>;

// Type for feedback creation factories
export type FeedbackFactory<T extends FeedbackDto> = (
  data: Omit<T, 'team'>
) => T;

interface LineItem {
  price: string; // Stripe price ID
  quantity: number;
}

export type GiftOrderDetails = {
  /** Time zone of the recipient, used to schedule the gift delivery (e.g., 'Pacific/Auckland') */
  timeZoneToSendGift: string;

  /** Name of the person receiving the gift */
  recipientName: string;

  /** Whose stories are being recorded (e.g., 'someone-else-stories') */
  whoseStories: string;

  /** Full name of the person whose stories are being recorded */
  fullName: string;

  /** Scheduled date and time to send the gift in 'YYYY-MM-DD HH:mm:ss' format */
  dateToSendGift: string;

  /** Personalized message included with the gift */
  giftMessage: string;

  /** Whether this flow is a gift purchase ('true' or 'false' as a string) */
  isGiftFlow: string;

  /** Array of line items for the purchase */
  lineItems: LineItem[];

  /** Email of the person purchasing the gift */
  email: string;

  /** Email of the recipient */
  recipientEmail: string;

  /** Phone number of the recipient (optional) */
  recipientPhone: string;

  /** Information about memory availability (optional) */
  memoriesAvailability: string;

  /** Phone number of the sender (optional) */
  phone: string;

  /** UTM source for marketing attribution (optional) */
  utmSource: string;
};

// Export specific team feedback types for easier imports
export {
  CrmTeamFeedback as CrmFeedback,
  BackendTeamFeedback as BackendFeedback,
  DesignTeamFeedback as DesignFeedback,
  FrontendTeamFeedback as FrontendFeedback,
  BookOrderFeedback as BookOrderFeedback,
};
