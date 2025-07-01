const express = require('express');
const { body } = require('express-validator');
const { auth, requireRole } = require('../middleware/auth');
const {
    getAllInternships,
    getInternshipById,
    createInternship,
    updateInternship,
    deleteInternship,
    applyToInternship,
    getMyApplications
} = require('../controllers/internshipController');

const router = express.Router();

// Validation pour la création/mise à jour de stage
const internshipValidation = [
    body('title')
        .trim()
        .isLength({ min: 5, max: 255 })
        .withMessage('Le titre doit contenir entre 5 et 255 caractères'),
    body('description')
        .trim()
        .isLength({ min: 20 })
        .withMessage('La description doit contenir au moins 20 caractères'),
    body('requirements')
        .optional()
        .trim()
        .isLength({ min: 10 })
        .withMessage('Les exigences doivent contenir au moins 10 caractères'),
    body('duration')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('La durée doit contenir entre 2 et 100 caractères'),
    body('location')
        .trim()
        .isLength({ min: 2, max: 255 })
        .withMessage('La localisation doit contenir entre 2 et 255 caractères'),
    body('salary_range')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('La fourchette salariale doit contenir entre 2 et 100 caractères'),
    body('is_remote')
        .optional()
        .isBoolean()
        .withMessage('is_remote doit être un booléen'),
    body('application_deadline')
        .optional()
        .isISO8601()
        .withMessage('Date limite de candidature invalide')
];

// Validation pour la candidature
const applicationValidation = [
    body('cover_letter')
        .trim()
        .isLength({ min: 50 })
        .withMessage('La lettre de motivation doit contenir au moins 50 caractères'),
    body('resume_url')
        .optional()
        .isURL()
        .withMessage('URL du CV invalide')
];

// Routes publiques
router.get('/', getAllInternships);
router.get('/:id', getInternshipById);

// Routes protégées
router.post('/', auth, requireRole(['company', 'admin']), internshipValidation, createInternship);
router.put('/:id', auth, requireRole(['company', 'admin']), internshipValidation, updateInternship);
router.delete('/:id', auth, requireRole(['company', 'admin']), deleteInternship);

// Routes pour les candidatures
router.post('/:internship_id/apply', auth, requireRole(['student']), applicationValidation, applyToInternship);
router.get('/applications/my', auth, requireRole(['student']), getMyApplications);

module.exports = router; 