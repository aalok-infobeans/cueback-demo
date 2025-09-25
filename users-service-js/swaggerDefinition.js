const swaggerDefinition = {
  openapi: '3.0.1',
  info: {
    title: 'users-service-js',
    version: '1.0.0',
    description: 'User Service Backend API ',
  },
  servers: [
    { url: 'https://qa-user.api.mystoriesmatter.com/' },
    { url: 'https://dev-user.api.mystoriesmatter.com/' },
    { url: 'http://localhost:8000/' },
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
