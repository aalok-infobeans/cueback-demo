const EmailPart = require('../emailPart');
const footerSectionHtml = require('./html/footerSectionHTML');
const EmailPartType = require('../../../common/enumerations/EmailPartType');

class FooterSectionEmailPart extends EmailPart {
  constructor(user) {
    super();
    this.user = user;
  }

  async render() {
    const partDetails = {
      content: footerSectionHtml,
      type: EmailPartType.FOOTER_SECTION_EMAIL,
    };
    return partDetails;
  }
}

module.exports = FooterSectionEmailPart;
