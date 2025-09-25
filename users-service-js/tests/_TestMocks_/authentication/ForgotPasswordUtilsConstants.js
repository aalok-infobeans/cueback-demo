const apiForgotPasswordResponse = {
  data: {
    CodeDeliveryDetails: {
      AttributeName: 'email',
      DeliveryMedium: 'EMAIL',
      Destination: 's***@i***',
    },
  },
  message: 'Confirm password code sent successfully.',
  code: 200,
};

const mockForgotPasswordRequest = {
  email: 'madhav.singh@infobeans.com',
  headers: { origin: 'http://localhost' },
};
const mockForgotPasswordResponse = {
  CodeDeliveryDetails: {
    AttributeName: 'email',
    DeliveryMedium: 'EMAIL',
    Destination: 'm***@i***',
  },
};
const mockfetchRedirectUrlResponse = {
  authRedirectURL: 'localhost://8000',
};

module.exports = {
  apiForgotPasswordResponse,
  mockForgotPasswordRequest,
  mockForgotPasswordResponse,
  mockfetchRedirectUrlResponse,
};
