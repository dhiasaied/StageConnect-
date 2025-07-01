const express = require('express');
const { body } = require('express-validator');
const { auth, requireRole } = require('../middleware/auth');
const {
    getUserNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
    createNotification
} = require('../controllers/notificationController');

const router = express.Router();

// Validation pour la création de notification
const createNotificationValidation = [
    body('user_id')
        .isInt()
        .withMessage('ID utilisateur invalide'),
    body('title')
        .trim()
        .isLength({ min: 1, max: 255 })
        .withMessage('Le titre doit contenir entre 1 et 255 caractères'),
    body('message')
        .trim()
        .isLength({ min: 1 })
        .withMessage('Le message est requis'),
    body('type')
        .optional()
        .isIn(['info', 'success', 'warning', 'error'])
        .withMessage('Type de notification invalide')
];

// Routes protégées
router.get('/', auth, getUserNotifications);
router.put('/:id/read', auth, markNotificationAsRead);
router.put('/read-all', auth, markAllNotificationsAsRead);
router.delete('/:id', auth, deleteNotification);

// Route admin pour créer des notifications
router.post('/', auth, requireRole(['admin']), createNotificationValidation, createNotification);

module.exports = router; 