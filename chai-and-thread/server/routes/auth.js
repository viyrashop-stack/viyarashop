const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/auth');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
console.log('[GoogleAuth] Backend GOOGLE_CLIENT_ID =', process.env.GOOGLE_CLIENT_ID);
console.log('[GoogleAuth] Backend CLIENT_URL =', process.env.CLIENT_URL);

const sign = (u) => jwt.sign(
  { id: u._id, role: u.role },
  process.env.JWT_SECRET || 'development-only-change-me',
  { expiresIn: '1d' }
);
const send = (u, res, code = 200) =>
  res.status(code).json({ token: sign(u), user: { id: u._id, name: u.name, email: u.email, avatar: u.avatar, authProvider: u.authProvider, role: u.role } });

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || name.trim().length < 2) return res.status(400).json({ message: 'Please enter your name' });
    if (!/^\S+@\S+\.\S+$/.test(email || '')) return res.status(400).json({ message: 'Enter a valid email' });
    if (!password || password.length < 6) return res.status(400).json({ message: 'Password needs 6+ characters' });
    if (await User.findOne({ email: email.toLowerCase() }))
      return res.status(400).json({ message: 'That email already has an account' });
    const user = await User.create({ name, email, authProvider: 'local', password: await bcrypt.hash(password, 10) });
    send(user, res, 201);
  } catch (e) { next(e); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase() });
    if (!user || user.authProvider !== 'local' || !(await bcrypt.compare(password || '', user.password || '')))
      return res.status(401).json({ message: 'Wrong email or password' });
    send(user, res);
  } catch (e) { next(e); }
});

router.post('/google', async (req, res, next) => {
  try {
    if (!process.env.GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID.includes('your-google-client-id')) {
      return res.status(503).json({ message: 'Google Sign-In is not configured on the server.' });
    }
    const { credential } = req.body;
    if (!credential) return res.status(400).json({ message: 'Google credential is required' });

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });
    const payload = ticket.getPayload();
    if (!payload) return res.status(401).json({ message: 'Invalid Google token' });

    const email = payload.email;
    const name = payload.name || '';
    const avatar = payload.picture || '';
    const googleId = payload.sub;

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name, email, googleId, avatar, authProvider: 'google',
        password: await bcrypt.hash(Math.random().toString(36).slice(2), 10)
      });
    } else if (user.authProvider !== 'google') {
      return res.status(400).json({ message: 'An account with this email already exists. Please log in with your password.' });
    } else {
      user.avatar = avatar;
      user.googleId = googleId;
      await user.save();
    }

    send(user, res);
  } catch (e) { next(e); }
});

router.get('/me', protect, (req, res) => res.json(req.user));
module.exports = router;
