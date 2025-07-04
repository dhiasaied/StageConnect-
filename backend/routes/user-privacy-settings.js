const express = require('express');
const router = express.Router();
const { getAllPrivacySettings, getPrivacySettingById, createPrivacySetting, updatePrivacySetting, deletePrivacySetting } = require('../controllers/userPrivacySettingsController');
const { auth } = require('../middleware/auth');

// Get all privacy settings
router.get('/', auth, getAllPrivacySettings);
// Get privacy setting by ID
router.get('/:id', auth, getPrivacySettingById);
// Create new privacy setting
router.post('/', auth, createPrivacySetting);
// Update privacy setting
router.put('/:id', auth, updatePrivacySetting);
// Delete privacy setting
router.delete('/:id', auth, deletePrivacySetting);

module.exports = router; 