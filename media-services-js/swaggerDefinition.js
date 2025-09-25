const swaggerDefinition = {
  openapi: '3.0.1',
  info: {
    title: 'media-service-js',
    version: '1.0.0',
    description: 'Media Service Backend API ',
  },
  servers: [
    { url: 'https://qa-media.api.mystoriesmatter.com/' },
    { url: 'https://dev-media.api.mystoriesmatter.com/' },
    { url: 'http://localhost:8002/' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
};

module.exports = swaggerDefinition;
