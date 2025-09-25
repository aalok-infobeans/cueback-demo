const FilterType = class {
  static getList() {
    return [
      FilterType.Me,
      FilterType.Friends,
      FilterType.MeAndFriends,
      FilterType.Public,
      FilterType.MeAndPublic,
      FilterType.MeFriendsAndPublic,
      FilterType.PublicAndFriends,
    ];
  }
};

FilterType.Me = 'me';
FilterType.Friends = 'friends';
FilterType.MeAndFriends = 'meandfriends';
FilterType.Public = 'public';
FilterType.MeAndPublic = 'meandpublic';
FilterType.MeFriendsAndPublic = 'mefriendsandpublic';
FilterType.PublicAndFriends = 'publicandfriends';

module.exports = FilterType;
