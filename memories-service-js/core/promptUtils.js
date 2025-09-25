const mapPromptResponseData = (promptData) => {
  const prompt = promptData.map((item) => ({
    promptID: item.promptID,
    promptQuestion: item.promptQuestion,
    alternatePromptTitle: item.alternatePromptTitle,
    memoryTitle: item.memoryTitle,
    categoryID: item.categoryID,
    image: item.image,
    createdAt: item.createdAt || null,
    updatedAt: item.updatedAt || null,
    subprompts: item.subprompts || null,
    ageUpperBound: item.ageUpperBound,
    ageLowerBound: item.ageLowerBound,
    isChallengePrompt: item.isChallengePrompt,
    challengeName: item.challengeName || '',
    challengePromptPosition: item.challengePromptPosition || null,
  }));
  return prompt;
};
module.exports = {
  mapPromptResponseData,
};
