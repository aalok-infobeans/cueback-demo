const GetIdentityProviderByEmailRequest = {
  query: 'abc@gmail.com',
};

const GetIdentityProviderByEmailResponse = {
  data: {
    identityProviderType: 'google',
  },
  message: 'Data fetched successfully.',
  code: 200,
};

module.exports = {
  GetIdentityProviderByEmailRequest,
  GetIdentityProviderByEmailResponse,
};
