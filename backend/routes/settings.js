const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
    getUserSettings,
    updateBasicSettings,
    updateNotificationSettings,
    updatePrivacySettings,
    deactivateAccount,
    exportUserData
} = require('../controllers/settingsController');

const router = express.Router();

// Validation pour les paramètres de base
const basicSettingsValidation = [
    body('first_name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Le prénom doit contenir entre 2 et 50 caractères'),
    body('last_name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Le nom doit contenir entre 2 et 50 caractères'),
    body('phone')
        .optional()
        .isMobilePhone()
        .withMessage('Numéro de téléphone invalide'),
    body('date_of_birth')
        .optional()
        .isISO8601()
        .withMessage('Date de naissance invalide'),
    body('nationality')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Nationalité invalide'),
    body('profile_picture')
        .optional()
        .isURL()
        .withMessage('URL de photo de profil invalide')
];

// Validation pour les paramètres de notification
const notificationSettingsValidation = [
    body('email_notifications')
        .optional()
        .isBoolean()
        .withMessage('email_notifications doit être un booléen'),
    body('push_notifications')
        .optional()
        .isBoolean()
        .withMessage('push_notifications doit être un booléen'),
    body('internship_alerts')
        .optional()
        .isBoolean()
        .withMessage('internship_alerts doit être un booléen'),
    body('pfe_updates')
        .optional()
        .isBoolean()
        .withMessage('pfe_updates doit être un booléen'),
    body('newsletter')
        .optional()
        .isBoolean()
        .withMessage('newsletter doit être un booléen')
];

// Validation pour les paramètres de confidentialité
const privacySettingsValidation = [
    body('profile_visibility')
        .optional()
        .isIn(['public', 'private', 'friends'])
        .withMessage('profile_visibility doit être public, private ou friends'),
    body('show_email')
        .optional()
        .isBoolean()
        .withMessage('show_email doit être un booléen'),
    body('show_phone')
        .optional()
        .isBoolean()
        .withMessage('show_phone doit être un booléen'),
    body('show_birth_date')
        .optional()
        .isBoolean()
        .withMessage('show_birth_date doit être un booléen'),
    body('allow_messages')
        .optional()
        .isBoolean()
        .withMessage('allow_messages doit être un booléen'),
    body('allow_profile_view')
        .optional()
        .isBoolean()
        .withMessage('allow_profile_view doit être un booléen')
];

// Validation pour la désactivation de compte
const deactivateAccountValidation = [
    body('password')
        .notEmpty()
        .withMessage('Mot de passe requis pour confirmer la désactivation')
];

// Routes protégées
router.get('/', auth, getUserSettings);
router.put('/basic', auth, basicSettingsValidation, updateBasicSettings);
router.put('/notifications', auth, notificationSettingsValidation, updateNotificationSettings);
router.put('/privacy', auth, privacySettingsValidation, updatePrivacySettings);
router.post('/deactivate', auth, deactivateAccountValidation, deactivateAccount);
router.get('/export', auth, exportUserData);

module.exports = router; 