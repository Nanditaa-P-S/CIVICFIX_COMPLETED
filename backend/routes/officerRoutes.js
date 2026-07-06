const express = require('express');
const router = express.Router();
const {
  getAssignedComplaints,
  startWorking,
  completeWork,
} = require('../controllers/officerController');
const { protect, officerOnly } = require('../middleware/authMiddleware');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'civicfix',
    allowed_formats: ['jpg', 'jpeg', 'png'],
  },
});

const upload = multer({ storage });

router.get('/assigned', protect, officerOnly, getAssignedComplaints);
router.put('/start/:id', protect, officerOnly, startWorking);
router.put('/complete/:id', protect, officerOnly, upload.single('image'), completeWork);

module.exports = router;