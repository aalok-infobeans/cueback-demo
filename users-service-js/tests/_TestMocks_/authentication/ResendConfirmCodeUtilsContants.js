const mockResendConfirmCodeRequest = {
  email: 'madhav.singh@infobeans.com',
};
const mockResendConfirmCodeResponse = {
  CodeDeliveryDetails: {
    AttributeName: 'email',
    DeliveryMedium: 'EMAIL',
    Destination: 'm***@i***',
  },
};

module.exports = {
  mockResendConfirmCodeRequest,
  mockResendConfirmCodeResponse,
};
