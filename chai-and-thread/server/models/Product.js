const mongoose = require('mongoose');
module.exports = mongoose.model('Product', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  category: { type: String, required: true },
  price: { type: Number, required: true, min: 1 },
  stock: { type: Number, required: true, min: 0 },
  emoji: { type: String, default: '🎁' },
  image: { type: String, default: '' },
  imagePublicId: { type: String, default: '' },
  color: { type: String, default: '#d7dcf5' },
  brand: { type: String, default: '' },
  originalPrice: { type: Number, min: 1 },
  sku: { type: String, default: '' },
  warranty: { type: String, default: '1 year manufacturer warranty' }
}, { timestamps: true }));
