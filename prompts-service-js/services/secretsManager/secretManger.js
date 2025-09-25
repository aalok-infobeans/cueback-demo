require('dotenv').config();
const AWS = require('aws-sdk');

const { AWS_REGION, ENVIRONMENT } = process.env;

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;
  AWS.config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    accessSecretKey: AWS_SECRET_ACCESS_KEY,
  });
}

const secretsManagerClient = new AWS.SecretsManager({
  region: AWS_REGION,
});

const getSecrets = async (SecretId) => {
  return new Promise((resolve, reject) => {
    secretsManagerClient.getSecretValue({ SecretId }, (err, result) => {
      if (err) reject(err);
      else resolve(JSON.parse(result.SecretString));
    });
  });
};

const createSecrets = async (params) => {
  const response = await new Promise((resolve, reject) => {
    secretsManagerClient.createSecret(params, (err, result) => {
      if (err) reject(err);
      if (result) {
        resolve(result);
      }
    });
  });
  return response;
};

const updateSecrets = async (params) => {
  const response = await new Promise((resolve, reject) => {
    secretsManagerClient.updateSecret(params, (err, result) => {
      if (err) reject(err);
      if (result) {
        resolve(result);
      }
    });
  });
  return response;
};

module.exports = { getSecrets, createSecrets, updateSecrets };
