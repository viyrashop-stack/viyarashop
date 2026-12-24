const mongoose = require('mongoose');

const branding = new mongoose.Schema({
  name: { type: String, default: 'Veyra' },
  tagline: { type: String, default: 'Everyday things, considered properly.' },
  logo: { type: String, default: '' },
  logoPublicId: { type: String, default: '' },
  favicon: { type: String, default: '' },
  faviconPublicId: { type: String, default: '' },
}, { _id: false });

const hero = new mongoose.Schema({
  kicker: { type: String, default: 'THE VEYRA EDIT' },
  title: { type: String, default: 'Objects with a point of view.' },
  subtitle: { type: String, default: 'Thoughtful tech, home essentials and small upgrades for your everyday.' },
  buttonText: { type: String, default: 'Explore the edit' },
  link: { type: String, default: '/' },
  image: { type: String, default: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=2000&q=90' },
  imagePublicId: { type: String, default: '' },
}, { _id: false });

const about = new mongoose.Schema({
  title: { type: String, default: 'Everyday products, considered properly.' },
  text: { type: String, default: 'We look for useful details, honest value and things you will be glad to keep around. No noise. Just a better way to shop the everyday.' },
}, { _id: false });

const footer = new mongoose.Schema({
  phone: { type: String, default: '1800 123 456' },
  whatsapp: { type: String, default: '' },
  email: { type: String, default: 'care@veyra.com' },
  address: { type: String, default: '[Your Address]' },
  instagram: { type: String, default: '' },
  youtube: { type: String, default: '' },
  x: { type: String, default: '' },
  copyright: { type: String, default: '© 2026 Veyra. All rights reserved.' },
}, { _id: false });

const colors = new mongoose.Schema({
  primary: { type: String, default: '#121212' },
  accent: { type: String, default: '#F5B301' },
  background: { type: String, default: '#FDF6E4' },
  text: { type: String, default: '#1E1E1E' },
}, { _id: false });

module.exports = mongoose.model('SiteSettings', new mongoose.Schema({
  announcement: { type: String, default: 'Free shipping on orders above ₹999' },
  announcementActive: { type: Boolean, default: true },
  branding, hero, about, footer, colors,
}, { timestamps: true }));