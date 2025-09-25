const InteractionScore = class {
  static getList() {
    return [
      InteractionScore.Viewed,
      InteractionScore.Responded,
      InteractionScore.Collaborated,
      InteractionScore.Clicked,
      InteractionScore.Hide,
    ];
  }
};

InteractionScore.Viewed = 1; // User views a prompt
InteractionScore.Responded = 10; // User responds to prompt (publish)
InteractionScore.Collaborated = 10; // User collaborates on drafted memory from prompt
InteractionScore.Clicked = 5; // User clicks on prompt (creates a draft)
InteractionScore.Hide = 10; // User hides a prompt (in score calculation formulla it will be subtracted)

module.exports = InteractionScore;
