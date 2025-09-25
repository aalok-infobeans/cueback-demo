const multer = require('multer');
const path = require('path');
const util = require('util');
const fs = require('fs');
const { envData } = require('../config/config');

const unlink = util.promisify(fs.unlink);

const { ALLOWED_NUMBER_OF_IMAGES_PER_REQUEST } = envData;

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/raw/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const fileExtension = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${fileExtension}`);
  },
});

const upload = multer({ storage });
const multipleFileUpload = upload.array(
  'images',
  parseInt(ALLOWED_NUMBER_OF_IMAGES_PER_REQUEST, 10)
);

const deleteLocalFiles = async (request) => {
  const { files } = request;
  const existingFiles = files.filter((file) => fs.existsSync(file.path));
  const unlinkPromises = existingFiles.map((file) => unlink(file.path));

  await Promise.all(unlinkPromises);
};

module.exports = { multipleFileUpload, deleteLocalFiles };
