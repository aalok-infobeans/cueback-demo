const MediaThumbSize = class {
  static getList() {
    return [
      MediaThumbSize.w2400,
      MediaThumbSize.w1600,
      MediaThumbSize.w800,
      MediaThumbSize.w400,
    ];
  }
};

MediaThumbSize.w2400 = '2400';
MediaThumbSize.w1600 = '1600';
MediaThumbSize.w800 = '800';
MediaThumbSize.w400 = '400';

module.exports = MediaThumbSize;
