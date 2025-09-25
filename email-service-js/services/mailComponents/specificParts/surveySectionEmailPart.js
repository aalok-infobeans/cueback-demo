const EmailPart = require('../emailPart');
const surveySectionHtml = require('./html/surveySectionHTML');
const EmailPartType = require('../../../common/enumerations/EmailPartType');

class SurveySectionEmailPart extends EmailPart {
  constructor(user) {
    super();
    this.user = user;
  }

  async render() {
    const partDetails = {
      content: surveySectionHtml,
      type: EmailPartType.SURVEY_SECTION_PART,
    };
    return partDetails;
  }
}

module.exports = SurveySectionEmailPart;
