const getPagination = (page, size) => {
  const limit = size ? +size : 20;
  const offset = page ? +page * limit : 0;
  return { limit, offset };
};
const getPagingData = (response, pageIndex, limit) => {
  const { count: totalItems, rows: dataItems } = response;
  const currentPage = pageIndex ? +pageIndex : 0;
  const totalPages = Math.ceil(totalItems / limit);
  const page = { totalItems, totalPages, currentPage, pageSize: limit };
  return { dataItems, page };
};

const getArrayItemsByPaginate = (array, pageSize, pageNumber) => {
  const pageIndex = pageNumber + 1;
  const arrayItems = array.slice(
    (pageIndex - 1) * pageSize,
    pageIndex * pageSize
  );
  return arrayItems;
};

const getSearchPagingData = (totalItems, pageIndex, limit) => {
  const currentPage = pageIndex ? +pageIndex : 0;
  const totalPages = Math.ceil(totalItems / limit);
  const page = { totalItems, totalPages, currentPage, pageSize: limit };
  return page;
};

module.exports = {
  getPagination,
  getPagingData,
  getArrayItemsByPaginate,
  getSearchPagingData,
};
