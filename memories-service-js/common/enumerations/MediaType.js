const MediaType = class {
  static getList() {
    return [MediaType.Image, MediaType.Pdf, MediaType.Audio];
  }
};

MediaType.Image = 'image';
MediaType.Pdf = 'pdf';
MediaType.Audio = 'audio';
MediaType.Prefix = 'thumb';

module.exports = MediaType;
