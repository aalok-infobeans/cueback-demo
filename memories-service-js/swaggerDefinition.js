const swaggerDefinition = {
  openapi: '3.0.1',
  info: {
    title: 'memories-service-js',
    version: '1.0.0',
    description: 'Memories Service Backend API ',
  },
  servers: [
    { url: 'https://qa-memory.api.mystoriesmatter.com/' },
    { url: 'https://dev-memory.api.mystoriesmatter.com/' },
    { url: 'http://localhost:8001/' },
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
