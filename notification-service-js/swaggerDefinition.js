const swaggerDefinition = {
  openapi: '3.0.1',
  info: {
    title: 'notification-service-js',
    version: '1.0.0',
    description: 'Notification Service Backend API ',
  },
  servers: [
    { url: 'https://qa-notification.api.mystoriesmatter.com/' },
    { url: 'https://dev-notification.api.mystoriesmatter.com/' },
    { url: 'http://localhost:8007/' },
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
