/* eslint-disable camelcase */
const { encodeSequenceIDToHashID } = require('./hashidUtils');
const { callUserService } = require('./serviceCallUtils');

const mapData = (body) => {
  const {
    promptQuestion,
    alternatePromptTitle,
    memoryTitle,
    categoryID,
    priority,
    displayPreference,
    fromYear,
    toYear,
    degreeID,
    majorID,
    minorID,
    clubID,
    sportID,
    dormitoryID,
    greekAffiliationID,
    hideUser,
    isPromptOfWeek,
    promptOfWeekDate,
    image,
    customKeywords,
  } = body;
  return {
    prompt_question: promptQuestion,
    alternate_prompt_title: alternatePromptTitle,
    memory_title: memoryTitle,
    category_id: categoryID,
    priority,
    display_preference: displayPreference,
    from_year: fromYear,
    to_year: toYear,
    degree_id: degreeID,
    major_id: majorID,
    minor_id: minorID,
    club_id: clubID,
    sport_id: sportID,
    dormitory_id: dormitoryID,
    greek_affiliation_id: greekAffiliationID,
    hide_user: hideUser.toString(),
    is_prompt_of_week: isPromptOfWeek,
    prompt_of_week_date: promptOfWeekDate || null,
    image,
    custom_keywords: customKeywords,
  };
};
const mapResponseData = (body) => {
  const {
    id,
    prompt_question,
    alternate_prompt_title,
    memory_title,
    category_id,
    priority,
    display_preference,
    from_year,
    to_year,
    degree_id,
    major_id,
    minor_id,
    club_id,
    sport_id,
    dormitory_id,
    greek_affiliation_id,
    hide_user,
    is_prompt_of_week,
    prompt_of_week_date,
    image,
    custom_keywords,
    created_at,
    updated_at,
  } = body;
  return {
    promptID: encodeSequenceIDToHashID(id),
    promptQuestion: prompt_question,
    alternatePromptTitle: alternate_prompt_title,
    memoryTitle: memory_title,
    categoryID: encodeSequenceIDToHashID(category_id),
    priority,
    displayPreference: display_preference,
    fromYear: from_year,
    toYear: to_year,
    degreeID: degree_id,
    majorID: major_id,
    minorID: minor_id,
    clubID: club_id,
    sportID: sport_id,
    dormitoryID: dormitory_id,
    greekAffiliationID: greek_affiliation_id,
    hideUser: hide_user,
    isPromptOfWeek: is_prompt_of_week,
    promptOfWeekDate: prompt_of_week_date,
    image,
    customKeywords: custom_keywords,
    createdAt: created_at,
    updatedAt: updated_at,
  };
};

const mapPromptDbResponseData = (promptData) => {
  const promptList = promptData.map((item) => {
    const subpromptList = item.Subprompts.map((subprompt) => ({
      subpromptID: encodeSequenceIDToHashID(subprompt.id),
      subpromptQuestion: subprompt.subprompt_question,
      subpromptImage: subprompt.subprompt_image,
      alternateSubpromptTitle: subprompt.alternate_subprompt_title,
    }));
    const responseObj = {
      promptID: encodeSequenceIDToHashID(item.id),
      promptQuestion: item.prompt_question,
      alternatePromptTitle: item.alternate_prompt_title || '',
      memoryTitle: item.memory_title || '',
      categoryID: encodeSequenceIDToHashID(item.category_id),
      image: item.image,
      createdAt: item.created_at || null,
      updatedAt: item.updated_at || null,
      subprompts: subpromptList,
      ageUpperBound: item.age_upper_bound,
      ageLowerBound: item.age_lower_bound,
      isChallengePrompt: item.is_challenge_prompt,
      challengeName: item.challenge_prompt_header || '',
      challengePromptPosition: item.challenge_prompt_position,
    };
    if (item.is_onboarding_prompt) {
      responseObj.age = item.onboarding_prompt_age;
    }
    return responseObj;
  });
  return promptList;
};

const getSequentialUserId = async (userID, headers) => {
  try {
    const requestParams = {
      endPoint: `/v1/users/sequentialId/${userID}`,
      headers,
    };
    const result = await callUserService(requestParams);
    if (result) {
      return result.data.id;
    }
    return null;
  } catch (error) {
    this.logger.error('Error occurred in getSequentialId::');
    this.logger.error(error.stack);
    throw error;
  }
};

const mapPromptDbResponseDataforcron = (promptData) => {
  const promptList = promptData.map((item) => ({
    promptID: encodeSequenceIDToHashID(item.id),
    promptQuestion: item.prompt_question,
    alternatePromptTitle: item.alternate_prompt_title || '',
    memoryTitle: item.memory_title || '',
    categoryID: encodeSequenceIDToHashID(item.category_id),
    image: item.image,
    createdAt: item.created_at || null,
    updatedAt: item.updated_at || null,
    ageUpperBound: item.age_upper_bound,
    ageLowerBound: item.age_lower_bound,
    isChallengePrompt: item.is_challenge_prompt,
    challengeName: item.challenge_prompt_header || '',
    challengePromptPosition: item.challenge_prompt_position,
  }));
  return promptList;
};

module.exports = {
  mapData,
  mapResponseData,
  mapPromptDbResponseData,
  getSequentialUserId,
  mapPromptDbResponseDataforcron,
};
