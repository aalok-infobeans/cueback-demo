const promClient = require('prom-client');

const responseTimeHistogram = new promClient.Histogram({
  name: 'Http_Response_Time',
  help: 'Response time for HTTP requests in seconds',
  labelNames: ['route', 'method', 'status_code'],
});

const responseTimeMiddleware = (req, res, next) => {
  const start = process.hrtime();
  const fullPath = req.baseUrl + req.path.replace(/\d+/g, '{id}');

  res.on('finish', () => {
    const elapsedTime = process.hrtime(start);
    const responseTime = elapsedTime[0] * 1e3 + elapsedTime[1] / 1e6;
    responseTimeHistogram.observe(
      {
        route: fullPath,
        method: req.method,
        status_code: res.statusCode,
      },
      responseTime
    );
  });
  next();
};

module.exports = responseTimeMiddleware;
