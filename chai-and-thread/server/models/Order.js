const mongoose = require('mongoose');
module.exports = mongoose.model('Order', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String, price: Number, qty: Number
  }],
  total: Number,
  status: { type: String, enum: ['Pending', 'Shipped', 'Delivered'], default: 'Pending' },
  shipping: { name: String, phone: String, address: String, pin: String },
  payment: { type: String, default: 'Cash on delivery' }
}, { timestamps: true }));
