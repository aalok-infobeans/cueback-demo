const mockAddCategoryRequest = {
  body: {
    name: 'nature',
    emoji: '&#x1FA81;',
  },
};

const mockAddCategoryResponse = {
  categoryID: 7,
  name: 'nature',
  emoji: '&#x1FA81;',
  createdAt: '2022-11-14T23:23:18.000Z',
  updatedAt: '2022-11-15T00:42:15.000Z',
};

const mockAddCategoryDbResponse = {
  id: 7,
  name: 'nature',
  emoji: '&#x1FA81;',
  created_at: 1661172077,
  updated_at: 1661172077,
};

const mockUpdateCategoryRequest = {
  params: {
    categoryID: 1,
  },
  body: {
    name: 'fountain',
    emoji: '&#x1FA81;',
  },
};

const mockGetCategoryRequest = {
  params: {
    categoryID: 1,
  },
};

const mockGetCategoryResponse = [
  {
    categoryID: 1,
    name: 'Reminisce',
    emoji: '&#x1FA81;',
    createdAt: '1669173237',
    updatedAt: '1669173237',
  },
];

module.exports = {
  mockAddCategoryRequest,
  mockAddCategoryResponse,
  mockAddCategoryDbResponse,
  mockUpdateCategoryRequest,
  mockGetCategoryRequest,
  mockGetCategoryResponse,
};
