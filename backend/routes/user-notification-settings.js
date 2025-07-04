const express = require('express');
const router = express.Router();
const { getAllSettings, getSettingById, createSetting, updateSetting, deleteSetting } = require('../controllers/userNotificationSettingsController');
const { auth } = require('../middleware/auth');

// Get all settings
router.get('/', auth, getAllSettings);
// Get setting by ID
router.get('/:id', auth, getSettingById);
// Create new setting
router.post('/', auth, createSetting);
// Update setting
router.put('/:id', auth, updateSetting);
// Delete setting
router.delete('/:id', auth, deleteSetting);

module.exports = router; 