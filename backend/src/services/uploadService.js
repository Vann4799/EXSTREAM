const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure directories exist
const rawStoragePath = path.join(__dirname, '../../storage/raw');
if (!fs.existsSync(rawStoragePath)) {
    fs.mkdirSync(rawStoragePath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, rawStoragePath);
    },
    filename: (req, file, cb) => {
        // Save with unique name: timestamp-originalName
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'video/mp4') {
            cb(null, true);
        } else {
            cb(new Error('Only .mp4 files are allowed!'), false);
        }
    }
});

module.exports = upload;
