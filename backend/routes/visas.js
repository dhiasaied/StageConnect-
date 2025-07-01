const express = require('express');
const { body } = require('express-validator');
const { auth, requireRole } = require('../middleware/auth');
const {
    getAllVisaGuides,
    getVisaGuideById,
    createVisaGuide,
    updateVisaGuide,
    deleteVisaGuide,
    searchVisaGuides,
    getContinents
} = require('../controllers/visaController');

const router = express.Router();

// Validation pour la création/mise à jour de guide de visa
const visaGuideValidation = [
    body('country')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Le pays doit contenir entre 2 et 100 caractères'),
    body('flag_url')
        .optional()
        .isURL()
        .withMessage('URL du drapeau invalide'),
    body('continent')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Le continent doit contenir entre 2 et 50 caractères'),
    body('summary')
        .trim()
        .isLength({ min: 20 })
        .withMessage('Le résumé doit contenir au moins 20 caractères'),
    body('passport_requirement')
        .trim()
        .isLength({ min: 10 })
        .withMessage('Les exigences de passeport doivent contenir au moins 10 caractères'),
    body('visa_type')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Le type de visa doit contenir entre 2 et 100 caractères'),
    body('duration')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('La durée doit contenir entre 2 et 100 caractères'),
    body('entry_requirements')
        .trim()
        .isLength({ min: 10 })
        .withMessage('Les exigences d\'entrée doivent contenir au moins 10 caractères'),
    body('documents_required')
        .isArray({ min: 1 })
        .withMessage('Au moins un document requis doit être spécifié'),
    body('documents_required.*')
        .trim()
        .isLength({ min: 2, max: 255 })
        .withMessage('Chaque document requis doit contenir entre 2 et 255 caractères'),
    body('additional_info')
        .optional()
        .trim()
        .isLength({ min: 10 })
        .withMessage('Les informations supplémentaires doivent contenir au moins 10 caractères'),
    body('is_active')
        .optional()
        .isBoolean()
        .withMessage('is_active doit être un booléen')
];

// Routes publiques
router.get('/', getAllVisaGuides);
router.get('/search', searchVisaGuides);
router.get('/continents', getContinents);
router.get('/:id', getVisaGuideById);

// Routes protégées (admin uniquement)
router.post('/', auth, requireRole(['admin']), visaGuideValidation, createVisaGuide);
router.put('/:id', auth, requireRole(['admin']), visaGuideValidation, updateVisaGuide);
router.delete('/:id', auth, requireRole(['admin']), deleteVisaGuide);

module.exports = router; 