const router = require('express').Router();
const { upload, uploadToCloudinary } = require('../config/cloudinary');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/', protect, adminOnly, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Image file is required' });
    const result = await uploadToCloudinary(req.file.buffer, 'veyra/products');
    res.status(201).json({ url: result.secure_url, publicId: result.public_id });
  } catch (e) { next(e); }
});

module.exports = router;