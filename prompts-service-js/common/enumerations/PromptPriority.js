const PromptPriority = class {
  static getList() {
    return [
      PromptPriority.P0,
      PromptPriority.P1,
      PromptPriority.P2,
      PromptPriority.P3,
      PromptPriority.P4,
      PromptPriority.P5,
    ];
  }
};

PromptPriority.P0 = 0;
PromptPriority.P1 = 1;
PromptPriority.P2 = 2;
PromptPriority.P3 = 3;
PromptPriority.P4 = 4;
PromptPriority.P5 = 5;

module.exports = PromptPriority;
