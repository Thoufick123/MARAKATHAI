const mongoose = require('mongoose');

const cmsTopNavSchema = new mongoose.Schema({
  isActive: { type: Boolean, default: true },
  text: { type: String, default: 'Free Shipping on orders above ₹999! 🪵✨' },
  linkText: { type: String, default: '' },
  linkUrl: { type: String, default: '' },
  backgroundColor: { type: String, default: '#8B5E3C' },
  textColor: { type: String, default: '#FFFFFF' },
  alignment: { type: String, enum: ['left', 'center', 'right'], default: 'center' },
  animationStyle: { type: String, enum: ['marquee', 'static', 'fade'], default: 'marquee' },
  isMarquee: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('CmsTopNav', cmsTopNavSchema);
