const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Storage configuration for course uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let dir = "./uploads";
    if (file.fieldname === "courseThumbnail" || file.fieldname === "courseImage") {
      dir += "/images";
    } else if (file.fieldname === "courseVideo") {
      dir += "/videos";
    }

    // Create directory if not exists
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

module.exports = upload;
