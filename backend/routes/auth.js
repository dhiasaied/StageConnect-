const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
    register,
    login,
    getProfile,
    updateProfile,
    changePassword
} = require('../controllers/authController');

const router = express.Router();

// Validation pour l'inscription
const registerValidation = [
    body('email')
        .isEmail()
        .withMessage('Email invalide')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Le mot de passe doit contenir au moins 6 caractères')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Le mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre'),
    body('first_name')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Le prénom doit contenir entre 2 et 50 caractères'),
    body('last_name')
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
    body('role')
        .optional()
        .isIn(['student', 'company', 'admin'])
        .withMessage('Rôle invalide')
];

// Validation pour la connexion
const loginValidation = [
    body('email')
        .isEmail()
        .withMessage('Email invalide')
        .normalizeEmail(),
    body('password')
        .notEmpty()
        .withMessage('Mot de passe requis')
];

// Validation pour la mise à jour du profil
const updateProfileValidation = [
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
router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);

// Routes protégées
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfileValidation, updateProfile);
router.put('/change-password', auth, changePasswordValidation, changePassword);

module.exports = router; 