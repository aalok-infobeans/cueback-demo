const swaggerDefinition = {
  openapi: '3.0.1',
  info: {
    title: 'prompts-service-js',
    version: '1.0.0',
    description: 'Prompts Service Backend API ',
  },
  servers: [
    { url: 'https://qa-prompt.api.mystoriesmatter.com/' },
    { url: 'https://dev-prompt.api.mystoriesmatter.com/' },
    { url: 'http://localhost:8003/' },
  ],
  components: {
    securitySchemes: {
      Authorization: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [
    {
      Authorization: [],
    },
  ],
};

module.exports = swaggerDefinition;
