const express = require('express');
const { body } = require('express-validator');
const { auth, requireRole } = require('../middleware/auth');
const {
    getMyStudentProfile,
    updateStudentProfile,
    getAllStudentProfiles,
    getStudentProfileById,
    searchStudentProfiles
} = require('../controllers/studentProfileController');

const router = express.Router();

// Validation pour la mise à jour du profil étudiant
const studentProfileValidation = [
    body('university')
        .optional()
        .trim()
        .isLength({ min: 1, max: 255 })
        .withMessage('Le nom de l\'université doit contenir entre 1 et 255 caractères'),
    body('field_of_study')
        .optional()
        .trim()
        .isLength({ min: 1, max: 255 })
        .withMessage('Le domaine d\'études doit contenir entre 1 et 255 caractères'),
    body('current_year')
        .optional()
        .isInt({ min: 1, max: 10 })
        .withMessage('L\'année d\'études doit être entre 1 et 10'),
    body('gpa')
        .optional()
        .isFloat({ min: 0, max: 4 })
        .withMessage('La GPA doit être entre 0 et 4'),
    body('skills')
        .optional()
        .trim()
        .isLength({ max: 1000 })
        .withMessage('Les compétences ne peuvent pas dépasser 1000 caractères'),
    body('languages')
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Les langues ne peuvent pas dépasser 500 caractères'),
    body('resume_url')
        .optional()
        .isURL()
        .withMessage('URL de CV invalide'),
    body('linkedin_url')
        .optional()
        .isURL()
        .withMessage('URL LinkedIn invalide'),
    body('github_url')
        .optional()
        .isURL()
        .withMessage('URL GitHub invalide')
];

// Routes pour les étudiants
router.get('/my', auth, requireRole(['student']), getMyStudentProfile);
router.put('/my', auth, requireRole(['student']), studentProfileValidation, updateStudentProfile);

// Routes pour les admins et entreprises
router.get('/', auth, requireRole(['admin', 'company']), getAllStudentProfiles);
router.get('/search', auth, requireRole(['admin', 'company']), searchStudentProfiles);
router.get('/:id', auth, requireRole(['admin', 'company']), getStudentProfileById);

module.exports = router; 