import multer from "multer";

const storage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith("image/")) {
    cb(new Error("Only image files are allowed!"), false);
  } else {
    cb(null, true);
  }
}

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
})


export const acceptImageFields = upload.fields([
  { name: "photo", maxCount: 1 },
  { name: "image", maxCount: 1 },
  { name: "file", maxCount: 1 },
])

export const normalizeSingleFile = (req, _res, next) => {
  const files = req.files || {};
  req.file = (files.photo?.[0] || files.image?.[0] || files.file?.[0] || undefined);
  next();
}

export default upload