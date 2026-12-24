const router = require('express').Router();
const Banner = require('../models/Banner');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', async (req, res, next) => {
  try { res.json(await Banner.find({ active: true }).sort({ order: 1, createdAt: -1 })); } catch (e) { next(e); }
});

router.post('/', protect, adminOnly, async (req, res, next) => {
  try { res.status(201).json(await Banner.create(req.body)); } catch (e) { e.status = 400; next(e); }
});

router.put('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!banner) return res.status(404).json({ message: 'Banner not found' });
    res.json(banner);
  } catch (e) { e.status = 400; next(e); }
});

router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try { await Banner.findByIdAndDelete(req.params.id); res.json({ message: 'Banner removed' }); } catch (e) { next(e); }
});

module.exports = router;