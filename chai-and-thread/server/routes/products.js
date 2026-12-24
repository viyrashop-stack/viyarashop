const router = require('express').Router();
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/products?search=tote&category=Bags&minPrice=100&maxPrice=900&sort=price_asc
router.get('/', async (req, res, next) => {
  try {
    const { search, category, minPrice, maxPrice, sort } = req.query;
    const filter = {};
    if (search) filter.name = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    if (category && category !== 'All') filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    const order = sort === 'price_asc' ? { price: 1 } : sort === 'price_desc' ? { price: -1 } : { createdAt: -1 };
    res.json(await Product.find(filter).sort(order));
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch (e) { next(e); }
});

router.post('/', protect, adminOnly, async (req, res, next) => {
  try { res.status(201).json(await Product.create(req.body)); } catch (e) { e.status = 400; next(e); }
});
router.put('/:id', protect, adminOnly, async (req, res, next) => {
  try { res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })); }
  catch (e) { e.status = 400; next(e); }
});
router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try { await Product.findByIdAndDelete(req.params.id); res.json({ message: 'Product removed' }); } catch (e) { next(e); }
});
module.exports = router;
