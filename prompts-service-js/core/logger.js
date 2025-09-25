const winston = require('winston');
const WinstonContext = require('winston-context');
const rTracer = require('cls-rtracer');

const env = process.env.ENVIRONMENT;
const serviceName = process.env.SERVICE_NAME;
const logLevel = env === 'development' ? 'debug' : 'info';

const rTracerFormat = winston.format.printf((info) => {
  const information = info;
  const rid = rTracer.id();
  information.request_id = rid;
  return information;
});

function createLogger() {
  const logger = winston.createLogger({
    defaultMeta: { service: serviceName },
    level: logLevel,
    format: winston.format.combine(
      winston.format.timestamp(),
      rTracerFormat,
      winston.format.json()
    ),
    transports: [new winston.transports.Console()],
  });
  return logger;
}

const logger = createLogger(env);

const contextLogger = new WinstonContext(logger, '');

module.exports = contextLogger;
