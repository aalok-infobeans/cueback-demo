/* eslint-disable camelcase */
const { decodeHashIDToSequenceID } = require('./hashidUtils');
const InteractionType = require('../common/enumerations/InteractionType');
const InteractionScore = require('../common/enumerations/InteractionScore');
const contextLogger = require('./logger');

const logger = contextLogger.getContext('', {
  file: 'cacheMemoryFeedCron.js',
});

const mapDataForDB = (interactionData, userID) => {
  const interactionCountData = interactionData.map((item) => ({
    prompt_id: decodeHashIDToSequenceID(item.promptID),
    user_id: userID,
    viewed: item.viewed,
    responded: item.responded,
    collaborated: item.collaborated,
    clicked: item.clicked,
    hide: item.hide,
  }));
  return interactionCountData;
};

const calculatePromptInteractionLogCount = (promptInteractions) => {
  const promptInteractionsObj = promptInteractions;
  const promptInteractionsWithScore = [];
  try {
    for (let i = 0; i < promptInteractionsObj.length; i += 1) {
      let viewed = 0;
      let responded = 0;
      let collaborated = 0;
      let clicked = 0;
      let hide = 0;
      for (let j = 0; j < promptInteractionsObj[i].interaction.length; j += 1) {
        switch (promptInteractionsObj[i].interaction[j]) {
          case InteractionType.Viewed:
            viewed += 1;
            break;
          case InteractionType.Responded:
            responded += 1;
            break;
          case InteractionType.Collaborated:
            collaborated += 1;
            break;
          case InteractionType.Clicked:
            clicked += 1;
            break;
          case InteractionType.Hide:
            hide += 1;
            break;

          default:
            break;
        }
      }

      promptInteractionsObj[i].viewed = viewed;
      promptInteractionsObj[i].responded = responded;
      promptInteractionsObj[i].collaborated = collaborated;
      promptInteractionsObj[i].clicked = clicked;
      promptInteractionsObj[i].hide = hide;
      promptInteractionsWithScore.push(promptInteractionsObj[i]);
    }
    return promptInteractionsWithScore;
  } catch (error) {
    logger.error('Error occurred in calculatePromptInteractionScore::');
    logger.error(error.stack);
    throw error;
  }
};

const calculateScore = (interactioEevents) => {
  const { viewed, responded, collaborated, clicked, hide } = interactioEevents;
  const score =
    (+viewed +
      InteractionScore.Responded * +responded +
      InteractionScore.Collaborated * +collaborated +
      InteractionScore.Clicked * +clicked -
      InteractionScore.Hide * +hide) /
    viewed;

  return score;
};

const calculatePromptInteractionScore = (
  promptInteractionsEventsCount,
  sequentialId
) => {
  const promptInteractionsEventsCountObj = promptInteractionsEventsCount;
  const eventScores = [];
  try {
    for (let i = 0; i < promptInteractionsEventsCountObj.length; i += 1) {
      const { user_id, prompt_id } = promptInteractionsEventsCountObj[i];
      const score = calculateScore(promptInteractionsEventsCountObj[i]);
      const scoreObject = {
        user_id,
        prompt_id,
        score,
        sequential_id: sequentialId,
      };
      eventScores.push(scoreObject);
    }
    return eventScores;
  } catch (error) {
    logger.error('Error occurred in calculatePromptInteractionScore::');
    logger.error(error.stack);
    throw error;
  }
};

const getSequentialIDOfPrompt = (interactionData) => {
  const inValidPromptIDs = interactionData
    .map((item) => ({
      id: decodeHashIDToSequenceID(item.promptID),
      promptID: item.promptID,
    }))
    .filter((item) => item.id.length == 0)
    .map((i) => i.promptID);

  return inValidPromptIDs;
};

module.exports = {
  mapDataForDB,
  calculatePromptInteractionLogCount,
  calculatePromptInteractionScore,
  calculateScore,
  getSequentialIDOfPrompt,
};
