const generateRefferalCode = (firstName, lastName, userCount) => {
  if (userCount === 0) {
    const refferalCode = `${firstName}${lastName.charAt(0)}`;
    return refferalCode;
  }
  const refferalCode = `${firstName}${lastName.charAt(0)}${userCount}`;
  return refferalCode;
};

const newUserSignupReferralCode = (users, firstName, lastName) => {
  try {
    const userCount = users.length;
    const referralCode = generateRefferalCode(firstName, lastName, userCount);
    return referralCode;
  } catch (error) {
    this.logger.error('Error occurred in newUserSignupReferralCode');
    this.logger.error(error.stack);
    throw error;
  }
};

module.exports = {
  newUserSignupReferralCode,
};
