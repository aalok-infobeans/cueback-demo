const OrderBy = class {
  static getList() {
    return [
      OrderBy.CreatedDate,
      OrderBy.OccurredDate,
      OrderBy.Title,
      OrderBy.Recent,
      OrderBy.UpdatedDate,
    ];
  }
};

OrderBy.CreatedDate = 'createdDate';
OrderBy.OccurredDate = 'occurredDate';
OrderBy.Title = 'title';
OrderBy.Recent = 'recent';
OrderBy.UpdatedDate = 'updatedDate';

module.exports = OrderBy;
