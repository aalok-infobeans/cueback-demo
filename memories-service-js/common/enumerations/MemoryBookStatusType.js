const MemoryBookStatusType = class {
  static getList() {
    return [
      MemoryBookStatusType.Submitted,
      MemoryBookStatusType.InProgress,
      MemoryBookStatusType.Cancelled,
      MemoryBookStatusType.SentToPrint,
      MemoryBookStatusType.Shipped,
      MemoryBookStatusType.Returned,
      MemoryBookStatusType.Completed,
    ];
  }
};

MemoryBookStatusType.Submitted = 1;
MemoryBookStatusType.InProgress = 2;
MemoryBookStatusType.Cancelled = 3;
MemoryBookStatusType.SentToPrint = 4;
MemoryBookStatusType.Shipped = 5;
MemoryBookStatusType.Returned = 6;
MemoryBookStatusType.Completed = 7;

module.exports = MemoryBookStatusType;
