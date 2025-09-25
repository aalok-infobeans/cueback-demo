const {
  paginationInput,
  paginationOutput,
  paginationInput2,
  paginationOutput2,
  paginationInput3,
  paginationOutput3,
  paginationInput4,
  paginationOutput4,
  paginationDataInput,
  paginationDataOutput,
  paginationDataInput2,
  paginationDataOutput2,
  paginationDataInput3,
  paginationDataOutput3,
} = require('../_TestMocks_/UtilsConstants');

const generalUtils = require('../../core/generalUtils');

describe('generalUtils functions and methods', () => {
  test('getPagination() should return the pagination for paginationInput', () => {
    expect(generalUtils.getPagination(...paginationInput)).toEqual(
      paginationOutput
    );
  });
  test('getPagination() should return the pagination for paginationInput2', () => {
    expect(generalUtils.getPagination(...paginationInput2)).toEqual(
      paginationOutput2
    );
  });
  test('getPagination() should return the pagination for paginationInput3', () => {
    expect(generalUtils.getPagination(...paginationInput3)).toEqual(
      paginationOutput3
    );
  });
  test('getPagination() should return the pagination for paginationInput4', () => {
    expect(generalUtils.getPagination(...paginationInput4)).toEqual(
      paginationOutput4
    );
  });
  test('getPagingData() should return the pagination data for paginationDataInput', () => {
    expect(generalUtils.getPagingData(...paginationDataInput)).toEqual(
      paginationDataOutput
    );
  });
  test('getPagingData() should return the pagination data for paginationDataInput2', () => {
    expect(generalUtils.getPagingData(...paginationDataInput2)).toEqual(
      paginationDataOutput2
    );
  });
  test('getPagingData() should return the pagination data for paginationDataInput3', () => {
    expect(generalUtils.getPagingData(...paginationDataInput3)).toEqual(
      paginationDataOutput3
    );
  });
});
