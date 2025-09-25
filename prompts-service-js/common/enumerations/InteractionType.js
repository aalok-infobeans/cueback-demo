const InteractionType = class {
  static getList() {
    return [
      InteractionType.Viewed,
      InteractionType.Responded,
      InteractionType.Collaborated,
      InteractionType.Clicked,
      InteractionType.Hide,
    ];
  }
};

InteractionType.Viewed = 'viewed';
InteractionType.Responded = 'responded';
InteractionType.Collaborated = 'collaborated';
InteractionType.Clicked = 'clicked';
InteractionType.Hide = 'hide';

module.exports = InteractionType;
