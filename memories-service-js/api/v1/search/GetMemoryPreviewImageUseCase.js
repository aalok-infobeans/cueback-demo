const BaseUseCase = require('../../BaseUseCase');
const { Memory } = require('../../../models');

module.exports = class GetMemoryPreviewImageUseCase extends BaseUseCase {
  constructor(request, response, memory) {
    super(request, response);
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'GetMemoryPreviewImageUseCase.js',
    });
  }

  validate() {}

  getImageUrlsFromMemoryContent(doc) {
    const imagesUrls = [];

    function extractImagesFromContent(content) {
      content.forEach((item) => {
        if (item.type === 'image' && item.attrs && item.attrs.src) {
          imagesUrls.push(item.attrs.src);
        }
        if (item.content) {
          extractImagesFromContent(item.content);
        }
      });
    }

    if (doc && doc.content) {
      extractImagesFromContent(doc.content);
    }
    return imagesUrls[0] || '';
  }

  mapMemoryDataList(response) {
    const memoryWithPreviewImage = response.map((item) => ({
      memoryID: item.id,
      previewImage: this.getImageUrlsFromMemoryContent(
        JSON.parse(item.description)
      ),
    }));

    return memoryWithPreviewImage;
  }

  async getMemoryList(memoryIds) {
    try {
      const response = await this.memory.findAll({
        where: { id: memoryIds },
        attributes: ['id', 'description'],
        raw: true,
      });
      const mappedData = this.mapMemoryDataList(response);
      return mappedData;
    } catch (error) {
      this.logger.error('Error occurred in getMemoryList ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      const { memoryID } = this.request.params;
      const memoryIDs = memoryID.trim().split(',');
      const memoryData = await this.getMemoryList(memoryIDs);
      return {
        data: memoryData,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error('Error occurred in GetMemoriesUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetMemoryPreviewImageUseCase(request, response, Memory);
    return useCase;
  }
};
