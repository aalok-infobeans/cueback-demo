require('dotenv').config();
const AWS = require('aws-sdk');

const { AWS_REGION, ENVIRONMENT } = process.env;

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;

  AWS.config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    accessSecretKey: AWS_SECRET_ACCESS_KEY,
    region: AWS_REGION,
  });
}

const lambda = new AWS.Lambda();

const invokeLambda = async (params) => {
  let result;
  try {
    result = await lambda.invoke(params).promise();
  } catch (error) {
    throw new Error(error);
  }
  return result;
};

module.exports = { invokeLambda };
