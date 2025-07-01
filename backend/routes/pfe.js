const express = require('express');
const { body } = require('express-validator');
const { auth, requireRole } = require('../middleware/auth');
const {
    getAllPfeProjects,
    getPfeProjectById,
    createPfeProject,
    updatePfeProject,
    deletePfeProject,
    getMyPfeProjects,
    updatePfeStatus
} = require('../controllers/pfeController');

const router = express.Router();

// Validation pour la création/mise à jour de projet PFE
const pfeProjectValidation = [
    body('title')
        .trim()
        .isLength({ min: 5, max: 255 })
        .withMessage('Le titre doit contenir entre 5 et 255 caractères'),
    body('description')
        .trim()
        .isLength({ min: 20 })
        .withMessage('La description doit contenir au moins 20 caractères'),
    body('supervisor')
        .optional()
        .trim()
        .isLength({ min: 2, max: 255 })
        .withMessage('Le superviseur doit contenir entre 2 et 255 caractères'),
    body('company_partner')
        .optional()
        .trim()
        .isLength({ min: 2, max: 255 })
        .withMessage('Le partenaire entreprise doit contenir entre 2 et 255 caractères'),
    body('start_date')
        .optional()
        .isISO8601()
        .withMessage('Date de début invalide'),
    body('end_date')
        .optional()
        .isISO8601()
        .withMessage('Date de fin invalide'),
    body('status')
        .optional()
        .isIn(['planning', 'in_progress', 'completed', 'defended'])
        .withMessage('Statut invalide'),
    body('grade')
        .optional()
        .isFloat({ min: 0, max: 20 })
        .withMessage('Note invalide (0-20)'),
    body('report_url')
        .optional()
        .isURL()
        .withMessage('URL du rapport invalide'),
    body('presentation_url')
        .optional()
        .isURL()
        .withMessage('URL de la présentation invalide')
];

// Validation pour la mise à jour du statut (admin)
const statusValidation = [
    body('status')
        .isIn(['planning', 'in_progress', 'completed', 'defended'])
        .withMessage('Statut invalide'),
    body('grade')
        .optional()
        .isFloat({ min: 0, max: 20 })
        .withMessage('Note invalide (0-20)')
];

// Routes publiques
router.get('/', getAllPfeProjects);
router.get('/:id', getPfeProjectById);

// Routes protégées pour les étudiants
router.post('/', auth, requireRole(['student']), pfeProjectValidation, createPfeProject);
router.put('/:id', auth, pfeProjectValidation, updatePfeProject);
router.delete('/:id', auth, deletePfeProject);
router.get('/my/projects', auth, requireRole(['student']), getMyPfeProjects);

// Routes protégées pour les admins
router.put('/:id/status', auth, requireRole(['admin']), statusValidation, updatePfeStatus);

module.exports = router; 