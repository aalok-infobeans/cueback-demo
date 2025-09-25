const paginationInput = [0, 20]; // [page, size]
const paginationOutput = { limit: 20, offset: 0 };
const paginationInput2 = [0, 0];
const paginationOutput2 = { limit: 20, offset: 0 };
const paginationInput3 = [1, 0];
const paginationOutput3 = { limit: 20, offset: 20 };
const paginationInput4 = [2, 20];
const paginationOutput4 = { limit: 20, offset: 40 };
const dataList = [];
const dataList2 = [
  {
    id: 1,
    date: '2021-08-06T18:30:00.000Z',
    subject: 'Evening Drive',
    description: 'The thought Evening Drive with friends is never forgotable.',
    owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
    created_at: '2022-07-18T06:28:00.000Z',
    updated_at: '2022-07-18T06:32:11.000Z',
  },
  {
    id: 2,
    date: '2021-08-06T18:30:00.000Z',
    subject: 'Evening Drive',
    description: 'The thought Evening Drive with friends is never forgotable.',
    owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
    created_at: '2022-07-18T06:28:00.000Z',
    updated_at: '2022-07-18T06:32:11.000Z',
  },
  {
    id: 3,
    date: '2021-08-06T18:30:00.000Z',
    subject: 'Evening Drive',
    description: 'The thought Evening Drive with friends is never forgotable.',
    owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
    created_at: '2022-07-18T06:28:00.000Z',
    updated_at: '2022-07-18T06:32:11.000Z',
  },
];
const dataList3 = [
  {
    id: 1,
    date: '2021-08-06T18:30:00.000Z',
    subject: 'Evening Drive',
    description: 'The thought Evening Drive with friends is never forgotable.',
    owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
    created_at: '2022-07-18T06:28:00.000Z',
    updated_at: '2022-07-18T06:32:11.000Z',
  },
];
const paginationDataInput = [{ count: 0, rows: dataList }, 0, 20]; // [response, pageIndex, limit]
const paginationDataOutput = {
  dataItems: dataList,
  page: { totalItems: 0, totalPages: 0, currentPage: 0, pageSize: 20 },
};

const paginationDataInput2 = [{ count: 3, rows: dataList2 }, 1, 2]; // [response, pageIndex, limit]
const paginationDataOutput2 = {
  dataItems: dataList2,
  page: { totalItems: 3, totalPages: 2, currentPage: 1, pageSize: 2 },
};

const paginationDataInput3 = [{ count: 1, rows: dataList3 }, 1, 2]; // [response, pageIndex, limit]
const paginationDataOutput3 = {
  dataItems: dataList3,
  page: { totalItems: 1, totalPages: 1, currentPage: 1, pageSize: 2 },
};

module.exports = {
  paginationInput,
  paginationOutput,
  paginationInput2,
  paginationOutput2,
  paginationInput3,
  paginationOutput3,
  paginationInput4,
  paginationOutput4,
  dataList,
  paginationDataInput,
  paginationDataOutput,
  paginationDataInput2,
  paginationDataOutput2,
  paginationDataInput3,
  paginationDataOutput3,
};
