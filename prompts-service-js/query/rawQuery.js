/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const db = require('../models');

const getInteractionEventsCount = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT  prompt_id, user_id, sum(viewed) AS 'viewed', sum(responded) AS 'responded', sum(collaborated) AS 'collaborated', sum(clicked) AS 'clicked',  sum(hide) AS 'hide' FROM cb_prompt_service.prompt_interaction_log where user_id = '${reqData.user_id}' GROUP BY prompt_id, user_id;`,
    { type: db.sequelize.QueryTypes.SELECT }
  );
  return results;
};

const getUnansweredOnboardingPromptsIds = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT prompt.id FROM prompt WHERE is_onboarding_prompt = 1 AND NOT EXISTS (SELECT 1 FROM prompt_memory WHERE prompt_memory.prompt_id = prompt.id AND prompt_memory.user_id = '${reqData.user_id}') order by onboarding_prompt_age`,
    { type: db.sequelize.QueryTypes.SELECT }
  );

  // map the results to get an array of prompt ids
  return results.map((result) => result.id);
};

const getUnansweredAgeBoundPromptsIds = async (reqData) => {
  const results = await db.sequelize.query(
    `SELECT prompt.id FROM prompt WHERE ${reqData.age} BETWEEN age_lower_bound AND age_upper_bound AND NOT EXISTS (SELECT 1 FROM prompt_memory WHERE prompt_memory.prompt_id = prompt.id AND prompt_memory.user_id = '${reqData.user_id}')`,
    { type: db.sequelize.QueryTypes.SELECT }
  );

  // map the results to get an array of prompt ids
  return results.map((result) => result.id);
};

module.exports = {
  getInteractionEventsCount,
  getUnansweredOnboardingPromptsIds,
  getUnansweredAgeBoundPromptsIds,
};
