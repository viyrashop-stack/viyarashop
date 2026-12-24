const router = require('express').Router();
const SiteSettings = require('../models/SiteSettings');
const { mergeSettings } = require('../config/siteDefaults');
const { protect, adminOnly } = require('../middleware/auth');

const getSettings = () => SiteSettings.findOne().then((settings) => settings || SiteSettings.create({}));
const sendSettings = (settings, res) => res.json(mergeSettings(settings.toObject ? settings.toObject() : settings));

router.get('/', async (req, res, next) => {
  try { sendSettings(await getSettings(), res); } catch (e) { next(e); }
});

router.put('/', protect, adminOnly, async (req, res, next) => {
  try {
    const settings = await SiteSettings.findOneAndUpdate(
      {},
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    sendSettings(settings, res);
  } catch (e) { e.status = 400; next(e); }
});

module.exports = router;