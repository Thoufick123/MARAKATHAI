const express = require('express');
const router = express.Router();
const { getWalletConfig, updateWalletConfig, getCodConfig, updateCodConfig } = require('../controllers/systemSettingController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/wallet')
  .get(getWalletConfig)
  .put(protect, authorize('admin'), updateWalletConfig);

router.route('/cod')
  .get(getCodConfig)
  .put(protect, authorize('admin'), updateCodConfig);

module.exports = router;
