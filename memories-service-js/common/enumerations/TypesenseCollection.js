const TypesenseCollection = class {
  static getList() {
    return [
      TypesenseCollection.Memory,
      TypesenseCollection.Collection,
      TypesenseCollection.Prompt,
      TypesenseCollection.PopularQueries,
    ];
  }
};

TypesenseCollection.Memory = 'memory';
TypesenseCollection.Collection = 'collection';
TypesenseCollection.Prompt = 'prompt';
TypesenseCollection.PopularQueries = 'popular_queries';

module.exports = TypesenseCollection;
