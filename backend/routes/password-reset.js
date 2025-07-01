const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
    requestPasswordReset,
    verifyResetToken,
    resetPassword,
    changePassword
} = require('../controllers/passwordResetController');

const router = express.Router();

// Validation pour la demande de réinitialisation
const requestResetValidation = [
    body('email')
        .isEmail()
        .withMessage('Email invalide')
        .normalizeEmail()
];

// Validation pour la réinitialisation de mot de passe
const resetPasswordValidation = [
    body('token')
        .notEmpty()
        .withMessage('Token requis'),
    body('newPassword')
        .isLength({ min: 6 })
        .withMessage('Le nouveau mot de passe doit contenir au moins 6 caractères')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Le nouveau mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre')
];

// Validation pour le changement de mot de passe
const changePasswordValidation = [
    body('currentPassword')
        .notEmpty()
        .withMessage('Mot de passe actuel requis'),
    body('newPassword')
        .isLength({ min: 6 })
        .withMessage('Le nouveau mot de passe doit contenir au moins 6 caractères')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Le nouveau mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre')
];

// Routes publiques
router.post('/request', requestResetValidation, requestPasswordReset);
router.get('/verify/:token', verifyResetToken);
router.post('/reset', resetPasswordValidation, resetPassword);

// Route protégée
router.put('/change', auth, changePasswordValidation, changePassword);

module.exports = router; 