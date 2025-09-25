const SystemCollectionType = class {
  static getList() {
    return [
      SystemCollectionType.AllMemories,
      SystemCollectionType.Drafts,
      SystemCollectionType.Published,
    ];
  }
};
SystemCollectionType.AllMemories = 1;
SystemCollectionType.Drafts = 2;
SystemCollectionType.Published = 3;
SystemCollectionType.Collaborations = 51;
SystemCollectionType.AllMemoriesStr = 'All memories';
SystemCollectionType.PublishedStr = 'Published';
SystemCollectionType.DraftsStr = 'Drafts';
SystemCollectionType.RecentlyDeletedStr = 'Recently Deleted';
SystemCollectionType.CollaborationCollectionStr = 'Collaborations';
SystemCollectionType.UnsortedCollectionStr = 'Unsorted';

module.exports = SystemCollectionType;
