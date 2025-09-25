const multer = require('multer');
const path = require('path');
const util = require('util');
const fs = require('fs');

const unlink = util.promisify(fs.unlink);

const createFileUploadMiddlware = (fieldName) => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'uploads/raw/');
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const fileExtension = path.extname(file.originalname);
      cb(null, `${fieldName}-${uniqueSuffix}${fileExtension}`);
    },
  });

  const upload = multer({ storage });
  return upload.single(fieldName);
};

const deleteLocalFile = async (request) => {
  const { file } = request;
  if (file && fs.existsSync(file.path)) {
    await unlink(file.path);
  }
};

module.exports = { createFileUploadMiddlware, deleteLocalFile };
