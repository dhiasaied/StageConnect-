const express = require('express');
const { body } = require('express-validator');
const { auth, requireRole } = require('../middleware/auth');
const {
    getAllPresentations,
    getPresentationById,
    createPresentation,
    updatePresentation,
    deletePresentation,
    getUserPresentations
} = require('../controllers/presentationController');

const router = express.Router();

// Validation pour la création/mise à jour de présentation
const presentationValidation = [
    body('title')
        .trim()
        .isLength({ min: 1, max: 255 })
        .withMessage('Le titre doit contenir entre 1 et 255 caractères'),
    body('description')
        .optional()
        .trim()
        .isLength({ max: 1000 })
        .withMessage('La description ne peut pas dépasser 1000 caractères'),
    body('category')
        .optional()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('La catégorie doit contenir entre 1 et 100 caractères'),
    body('file_url')
        .optional()
        .isURL()
        .withMessage('URL de fichier invalide'),
    body('thumbnail_url')
        .optional()
        .isURL()
        .withMessage('URL de miniature invalide'),
    body('is_public')
        .optional()
        .isBoolean()
        .withMessage('is_public doit être un booléen')
];

// Routes publiques
router.get('/', getAllPresentations);
router.get('/:id', getPresentationById);

// Routes protégées
router.get('/user/my', auth, getUserPresentations);
router.post('/', auth, presentationValidation, createPresentation);
router.put('/:id', auth, presentationValidation, updatePresentation);
router.delete('/:id', auth, deletePresentation);

module.exports = router; 