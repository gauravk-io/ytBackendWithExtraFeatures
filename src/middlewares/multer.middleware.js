import multer from "multer";

const storage = multer.diskStorage({
  deestination: function (req, file, cb) {
    cb(null, "./public/temp");
  },
  filename: function (req, file, cd) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

export { upload };
