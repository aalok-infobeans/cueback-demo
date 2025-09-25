class PriceType {
  // Static method to get the list of all price IDs for gift flow to check is it gift item or not
  static getList() {
    return [
      PriceType.MemoryBookGift,
      PriceType.MemoryBookGiftBogo,
      PriceType.MemoryBookGiftProd,
      PriceType.MemoryBookGiftBogoProd,
    ];
  }

  static getProductionPriceItems() {
    return [
      PriceType.SelfBookProd,
      PriceType.MemoryBookGiftProd,
      PriceType.ColorBooksProd,
      PriceType.BlackAndWhiteBooksProd,
      PriceType.MemoryBookGiftBogoProd,
    ];
  }
}

// Define static properties for each price ID
PriceType.MemoryBookGift = 'price_1R6bQYPt2J7ErZm9zwvPlTRV';
PriceType.MemoryBookGiftProd = 'price_1RBky1L1Q2RkWRPndtc8iHx5';
PriceType.SelfBook = 'price_1R1yAZPt2J7ErZm99t6srxZ6';
PriceType.SelfBookProd = 'price_1RBl2TL1Q2RkWRPn8xraLUJT';
PriceType.MemoryBookGiftBogo = 'price_1QUbQkPt2J7ErZm9513hWBCx';
PriceType.MemoryBookGiftBogoProd = 'price_1QX61JL1Q2RkWRPnT7kQlYFY';
PriceType.ColorBooks = 'price_1RJGxAPt2J7ErZm9blS38P8h';
PriceType.ColorBooksProd = 'price_1RGqNqL1Q2RkWRPnxEnPRqKj';
PriceType.BlackAndWhiteBooks = 'price_1R6JeTPt2J7ErZm9tHcbCFTg';
PriceType.BlackAndWhiteBooksProd = 'price_1RBkswL1Q2RkWRPnVKsxj8H9';

module.exports = PriceType;
