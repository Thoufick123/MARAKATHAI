const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getRoles, createRole, updateRole, deleteRole } = require('../controllers/roleController');

const adminOnly = [protect, authorize('admin')];

router.get('/', ...adminOnly, getRoles);
router.post('/', ...adminOnly, createRole);
router.put('/:id', ...adminOnly, updateRole);
router.delete('/:id', ...adminOnly, deleteRole);

module.exports = router;
