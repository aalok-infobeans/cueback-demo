module.exports = {
  errorFilter: (error) => {
    // Only trigger the fallback function for 500 HTTP responses
    return error && error.response && error.response.status <= 500;
  },
  name: 'Memory-service-circuit',
  timeout: 600000, // If name service takes longer than 60 seconds, trigger a failure
  errorThresholdPercentage: 50, // When 50% of requests fail, trip the circuit
  resetTimeout: 10000, // After 10 seconds, try again.
};
