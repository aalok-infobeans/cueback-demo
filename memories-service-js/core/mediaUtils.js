/* eslint-disable camelcase */

const mapMedia = (media) => {
  return {
    name: media.media_name,
    alt: media.title,
    title: media.title,
    thumbnails: media.media_path ? JSON.parse(`${media.media_path}`) : '{}',
  };
};

const mapMediaServiceRes = (memoryMedia) => {
  const images = memoryMedia.images.map((media) => mapMedia(media));
  const pdfs = memoryMedia.pdfs.map((pdf) => mapMedia(pdf));
  const audios = memoryMedia.audios.map((audio) => mapMedia(audio));

  return { images, pdfs, audios };
};

module.exports = {
  mapMediaServiceRes,
};
