const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const User = require('../models/User');
const Product = require('../models/Product');
const Banner = require('../models/Banner');
const SiteSettings = require('../models/SiteSettings');
const siteDefaults = require('./siteDefaults');

const sample = [
  { name: 'Noise Cancelling Headphones', category: 'Electronics', price: 3499, stock: 18, emoji: '🎧', color: '#dfe4ee', description: 'Wireless over-ear headphones with 40-hour battery.' },
  { name: '5G Android Smartphone', category: 'Mobiles', price: 18999, stock: 12, emoji: '📱', color: '#d8e7ef', description: '128GB storage, 50MP camera and all-day battery.' },
  { name: 'Slim Fit Cotton Shirt', category: 'Fashion', price: 899, stock: 24, emoji: '👔', color: '#dde7d9', description: 'Comfortable all-day cotton shirt in regular fit.' },
  { name: 'Running Sneakers', category: 'Sports', price: 1499, stock: 16, emoji: '👟', color: '#eadfd4', description: 'Lightweight trainers with cushioned soles.' },
  { name: 'Air Fryer 4.2L', category: 'Appliances', price: 4499, stock: 9, emoji: '🍳', color: '#e5e1d8', description: 'Digital air fryer for faster, low-oil cooking.' },
  { name: 'Smart LED TV 43 Inch', category: 'Electronics', price: 21990, stock: 7, emoji: '📺', color: '#cfd8df', description: 'Full HD smart TV with streaming apps built in.' },
  { name: 'Vitamin C Face Serum', category: 'Beauty', price: 599, stock: 28, emoji: '🧴', color: '#f2dfcf', description: 'Brightening daily serum for clearer-looking skin.' },
  { name: 'Cotton Bedsheet Set', category: 'Home', price: 1299, stock: 20, emoji: '🛏️', color: '#dbe4df', description: 'Double bedsheet set with two matching pillow covers.' },
  { name: 'Mixer Grinder 750W', category: 'Appliances', price: 2799, stock: 11, emoji: '🥤', color: '#dce5dc', description: 'Three jars for blending, grinding and chutneys.' },
  { name: 'Yoga Mat 6mm', category: 'Sports', price: 699, stock: 32, emoji: '🧘', color: '#cfdde0', description: 'Non-slip exercise mat with carry strap.' },
  { name: 'Premium Coffee Beans 1kg', category: 'Grocery', price: 749, stock: 22, emoji: '☕', color: '#dfd1c2', description: 'Medium roast whole beans with chocolate notes.' },
  { name: 'Hand-block Tote', category: 'Fashion', price: 649, stock: 14, emoji: '👜', color: '#f6d28b', description: 'Printed cotton tote for everyday use.' }
];

module.exports = async function connectDB() {
  try {
    let uri = process.env.MONGO_URI;
    
    if (!uri || uri === 'memory') {
      // Development only: use in-memory MongoDB
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const dbPath = path.join(__dirname, '..', 'data');
      fs.mkdirSync(dbPath, { recursive: true });
      const mongod = await MongoMemoryServer.create({ instance: { dbPath, storageEngine: 'wiredTiger' } });
      uri = mongod.getUri('chai_and_thread');
    }
    
    await mongoose.connect(uri);
    console.log('MongoDB connected');

    // Fill the shop automatically the first time
    if ((await Product.countDocuments()) === 0) await Product.insertMany(sample);
    const adminEmail = (process.env.ADMIN_EMAIL || 'viyra.shop@gmail.com').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'viyra2026';
    const admin = await User.findOne({ email: adminEmail });
    if (!admin)
      await User.create({ name: 'Shop Owner', email: adminEmail, password: await bcrypt.hash(adminPassword, 10), role: 'admin' });
    else {
      admin.role = 'admin';
      admin.password = await bcrypt.hash(adminPassword, 10);
      await admin.save();
    }
    if ((await Banner.countDocuments()) === 0)
      await Banner.create({ title: 'Welcome to Veyra', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1440&q=78', order: 0, active: true });
    if (!(await SiteSettings.exists()))
      await SiteSettings.create(siteDefaults);
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};