const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

// Place an order. Prices come from the DB, never from the browser.
router.post('/', protect, async (req, res, next) => {
  try {
    const { items, shipping, payment } = req.body;
    if (!Array.isArray(items) || !items.length) return res.status(400).json({ message: 'Your bag is empty' });
    if (!shipping || !shipping.name || !/^[6-9]\d{9}$/.test(shipping.phone || '') ||
        !shipping.address || !/^\d{6}$/.test(shipping.pin || ''))
      return res.status(400).json({ message: 'Please complete the delivery details' });

    const lines = [];
    let total = 0;
    for (const it of items) {
      const p = await Product.findById(it.productId);
      const qty = Number(it.qty);
      if (!p || !(qty > 0)) return res.status(400).json({ message: 'One of the products is no longer available' });
      if (p.stock < qty) return res.status(400).json({ message: `Only ${p.stock} left of ${p.name}` });
      lines.push({ p, qty });
      total += p.price * qty;
    }
    for (const { p, qty } of lines) { p.stock -= qty; await p.save(); }
    const order = await Order.create({
      user: req.user._id, total, shipping, payment,
      items: lines.map(({ p, qty }) => ({ product: p._id, name: p.name, price: p.price, qty }))
    });
    res.status(201).json(order);
  } catch (e) { next(e); }
});

router.get('/my', protect, async (req, res, next) => {
  try { res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 })); } catch (e) { next(e); }
});

router.get('/', protect, adminOnly, async (req, res, next) => {
  try { res.json(await Order.find().populate('user', 'name email').sort({ createdAt: -1 })); } catch (e) { next(e); }
});

router.put('/:id/status', protect, adminOnly, async (req, res, next) => {
  try {
    if (!['Pending', 'Shipped', 'Delivered'].includes(req.body.status))
      return res.status(400).json({ message: 'Invalid status' });
    res.json(await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }));
  } catch (e) { next(e); }
});
module.exports = router;
