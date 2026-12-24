require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const corsOrigin = process.env.CLIENT_URL || '*';
const corsOptions = {
  origin: corsOrigin === '*'
    ? '*'
    : corsOrigin.split(',').map((o) => o.trim()),
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());

app.get('/', (req, res) => {
  const indexFile = path.join(__dirname, 'public', 'index.html');
  if (fs.existsSync(indexFile)) return res.sendFile(indexFile);
  res.json({ message: 'Veyra API is running' });
});
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'Veyra API' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/banners', require('./routes/banners'));
app.use('/api/uploads', require('./routes/uploads'));
app.use('/api/site-settings', require('./routes/siteSettings'));

// Serve the built frontend (single-service deployment)
const publicDir = path.join(__dirname, 'public');
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    const indexFile = path.join(publicDir, 'index.html');
    if (fs.existsSync(indexFile)) return res.sendFile(indexFile);
    next();
  });
}

// 404 + central error handler
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;
if (!process.env.GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID.includes('your-google-client-id')) {
  console.warn('[GoogleAuth] WARNING: GOOGLE_CLIENT_ID is not set to a real value. Google sign-in will fail.');
}
connectDB().then(() => app.listen(PORT, () => console.log('Server running on port ' + PORT)));
