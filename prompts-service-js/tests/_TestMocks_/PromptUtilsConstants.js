const mockAddPromptRequest = {
  body: {
    promptQuestion: 'Describe what your perfect day looks like',
    categoryID: '05x369734y',
    priority: 1,
    displayPreference: 1,
    fromYear: 2005,
    toYear: 2010,
    degreeID: 23,
    majorID: 1,
    minorID: 1,
    clubID: 3,
    sportID: 23,
    dormitoryID: 543,
    greekAffiliationID: 5,
    hideUser: ['506e4f2d-0da7-493f-82ca-00f123c57368'],
    isPromptOfWeek: true,
    promptOfWeekDate: '2010/10/12',
    image:
      'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
    customKeywords: 'good,bad,nice',
  },
};

const mockAddPromptMapDataRequest = {
  promptQuestion: 'Describe what your perfect day looks like',
  alternatePromptTitle: 'Your Beautiful Day',
  memoryTitle: 'Day to Remember',
  categoryID: '05x369734y',
  priority: 1,
  displayPreference: 1,
  fromYear: 2005,
  toYear: 2010,
  degreeID: 23,
  majorID: 1,
  minorID: 1,
  clubID: 3,
  sportID: 23,
  dormitoryID: 543,
  greekAffiliationID: 5,
  hideUser: ['506e4f2d-0da7-493f-82ca-00f123c57368'],
  isPromptOfWeek: true,
  promptOfWeekDate: '2980-12-28T06:31:50.505Z',
  image:
    'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
  customKeywords: 'good,bad,nice',
};

const mockAddPromptResponse = {
  promptID: 'y683583504',
  promptQuestion: 'Describe what your perfect day looks like',
  categoryID: 'y683583504',
  priority: 1,
  displayPreference: 1,
  fromYear: 2005,
  toYear: 2010,
  degreeID: 23,
  majorID: 1,
  minorID: 1,
  clubID: 3,
  sportID: 23,
  dormitoryID: 543,
  greekAffiliationID: 5,
  hideUser: '506e4f2d-0da7-493f-82ca-00f123c57368',
  isPromptOfWeek: true,
  promptOfWeekDate: '2010/10/12',
  image:
    'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
  customKeywords: 'good,bad,nice',
  createdAt: 1661172077,
  updatedAt: 1661172077,
};

const mockAddPromptDbResponse = {
  id: 1,
  prompt_question: 'Describe what your perfect day looks like',
  category_id: 1,
  priority: 1,
  display_preference: 1,
  from_year: 2005,
  to_year: 2010,
  degree_id: 23,
  major_id: 1,
  minor_id: 1,
  club_id: 3,
  sport_id: 23,
  dormitory_id: 543,
  greek_affiliation_id: 5,
  hide_user: '506e4f2d-0da7-493f-82ca-00f123c57368',
  is_prompt_of_week: true,
  prompt_of_week_date: '2010/10/12',
  image:
    'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
  custom_keywords: 'good,bad,nice',
  created_at: 1661172077,
  updated_at: 1661172077,
};

const mockAddPromptMapData = {
  prompt_question: 'Describe what your perfect day looks like',
  alternate_prompt_title: 'Your Beautiful Day',
  memory_title: 'Day to Remember',
  category_id: '05x369734y',
  priority: 1,
  display_preference: 1,
  from_year: 2005,
  to_year: 2010,
  degree_id: 23,
  major_id: 1,
  minor_id: 1,
  club_id: 3,
  sport_id: 23,
  dormitory_id: 543,
  greek_affiliation_id: 5,
  hide_user: '506e4f2d-0da7-493f-82ca-00f123c57368',
  is_prompt_of_week: true,
  prompt_of_week_date: '2980-12-28T06:31:50.505Z',
  image:
    'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
  custom_keywords: 'good,bad,nice',
};

const mockUpdatePromptRequest = {
  params: {
    promptID: 1,
  },
  body: {
    id: 1,
    prompt_question: 'Describe what your perfect day looks like',
    category_id: 1,
    priority: 1,
    display_preference: 1,
    from_year: 2005,
    to_year: 2010,
    degree_id: 23,
    major_id: 1,
    minor_id: 1,
    club_id: 3,
    sport_id: 23,
    dormitory_id: 543,
    greek_affiliation_id: 5,
    hide_user: '506e4f2d-0da7-493f-82ca-00f123c57368',
    is_prompt_of_week: true,
    prompt_of_week_date: '2010/10/12',
    image:
      'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
    custom_keywords: 'good,bad,nice',
    created_at: '2980-12-28T06:31:50.505Z',
    updated_at: '2980-12-28T06:31:50.505Z',
  },
};

const mockGetPromptRequest = {
  params: {
    promptID: 1,
  },
  query: {
    categoryID: 'y683583504,50z3703769',
    pageIndex: 0,
    pageSize: 10,
  },
  headers: {
    apptype: 0,
  },
};

const mockGetPopularPromptRequest = {
  params: {
    promptID: 1,
  },
  query: {
    categoryID: 'y683583504,50z3703769',
    pageIndex: 0,
    pageSize: 10,
  },
  body: {
    sort: 'popular',
  },
  user: {
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
  },
  headers: {
    apptype: 0,
  },
};

const mockGetRecommendedPromptRequest = {
  params: {
    promptID: 1,
  },
  query: {
    categoryID: 'y683583504,50z3703769',
    pageIndex: 0,
    pageSize: 10,
  },
  body: {
    sort: 'recommended',
  },
  user: {
    sub: '506e4f2d-0da7-493f-82ca-00f123c57368',
  },
};

const promptResponseObject = {
  promptID: 10,
  promptQuestion: 'Describe what your perfect day looks like',
  categoryID: 1,
  priority: 'P0',
  displayPreference: 'always',
  fromYear: 87665547,
  toYear: 2010,
  degreeID: 23,
  majorID: 1,
  minorID: 1,
  clubID: 3,
  sportID: 23,
  dormitoryID: 543,
  greekAffiliationID: 5,
  hideUser: '506e4f2d-0da7-493f-82ca-00f123c57368',
  isPromptOfWeek: true,
  promptOfWeekDate: '1970-01-15T21:27:46.000Z',
  image:
    'https://cueback-media-dev.s3.amazonaws.com/images/thumbnails/thumb_700_14.jpg',
  customKeywords: 'good,bad,nice',
  createdAt: '2022-11-18T18:46:28.000Z',
  updatedAt: '2022-11-18T18:46:28.000Z',
};

const mockGetPromptResponse = {
  rows: [promptResponseObject],
  count: 2,
};

const mockGetPromptDetailsResponse = [promptResponseObject];

const mockGetPopularPromptDetailsResponse = {
  data: [promptResponseObject],
};

const mockHidePromptRequest = {
  body: { promptID: 'x0z3z53965' },
  user: { sub: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d' },
};
const mockHidePromptResponse = {
  data: {},
  message: 'Prompt hidden  successfully',
  code: 200,
};

module.exports = {
  mockAddPromptRequest,
  mockAddPromptResponse,
  mockAddPromptDbResponse,
  mockAddPromptMapData,
  mockUpdatePromptRequest,
  mockGetPromptRequest,
  mockGetPromptResponse,
  mockAddPromptMapDataRequest,
  mockHidePromptRequest,
  mockHidePromptResponse,
  mockGetPromptDetailsResponse,
  mockGetPopularPromptRequest,
  mockGetPopularPromptDetailsResponse,
  mockGetRecommendedPromptRequest,
};
