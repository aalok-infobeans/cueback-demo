const EmailPart = require('../emailPart');
const firstMemoryCongratsHtml = require('./html/firstMemoryCongratsHTML');
const {
  getImageUrlsFromMemoryContent,
  extractParagraph,
} = require('../../../core/memoryUtils');
const EmailPartType = require('../../../common/enumerations/EmailPartType');

class FirstMemoryCongratsEmailPart extends EmailPart {
  constructor(user) {
    super();
    this.user = user;
  }

  async render() {
    // prepare mail content
    const { memories } = this.user;
    const [memory] = memories;
    const memoryImage = getImageUrlsFromMemoryContent(
      JSON.parse(memory.description)
    );
    const memoryPreview = extractParagraph(memory.description);
    const memoryTitle = memory.subject;

    let updatedHtml = firstMemoryCongratsHtml;

    updatedHtml = updatedHtml.replace('{{memoryImage}}', memoryImage);
    updatedHtml = updatedHtml.replace('{{memoryPreview}}', memoryPreview);
    updatedHtml = updatedHtml.replace('{{memoryTitle}}', memoryTitle);

    const partDetails = {
      content: updatedHtml,
      type: EmailPartType.FIRST_MEMORY_CONGRATS_PART,
    };
    return partDetails;
  }
}

module.exports = FirstMemoryCongratsEmailPart;
