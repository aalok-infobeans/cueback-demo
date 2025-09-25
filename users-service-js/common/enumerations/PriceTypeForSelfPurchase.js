class PriceTypeSelfPurchase {
  // Static method to get the list of all price IDs for gift flow to check is it gift item or not
  static getList() {
    return [
      PriceTypeSelfPurchase.MemoryBookSelfPurchaseQA,
      PriceTypeSelfPurchase.MemoryBookSelfPurchaseProd,
    ];
  }
}

// Define static properties for each price ID
PriceTypeSelfPurchase.MemoryBookSelfPurchaseQA =
  'price_1R1yAZPt2J7ErZm99t6srxZ6';
PriceTypeSelfPurchase.MemoryBookSelfPurchaseProd =
  'price_1RBl2TL1Q2RkWRPn8xraLUJT';

module.exports = PriceTypeSelfPurchase;
