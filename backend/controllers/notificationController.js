const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer toutes les notifications d'un utilisateur
const getUserNotifications = async (req, res) => {
    try {
        const userId = req.user.id;
        const { page = 1, limit = 20, is_read } = req.query;
        const offset = (page - 1) * limit;

        let query = `
            SELECT id, title, message, type, is_read, created_at
            FROM notifications
            WHERE user_id = ?
        `;
        let params = [userId];

        // Filtre par statut de lecture
        if (is_read !== undefined) {
            query += ' AND is_read = ?';
            params.push(is_read === 'true');
        }

        query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [notifications] = await pool.execute(query, params);

        // Compter le total
        let countQuery = `
            SELECT COUNT(*) as total
            FROM notifications
            WHERE user_id = ?
        `;
        let countParams = [userId];

        if (is_read !== undefined) {
            countQuery += ' AND is_read = ?';
            countParams.push(is_read === 'true');
        }

        const [countResult] = await pool.execute(countQuery, countParams);
        const total = countResult[0].total;

        // Compter les notifications non lues
        const [unreadCountResult] = await pool.execute(
            'SELECT COUNT(*) as unread_count FROM notifications WHERE user_id = ? AND is_read = false',
            [userId]
        );

        res.json({
            success: true,
            data: notifications,
            unread_count: unreadCountResult[0].unread_count,
            pagination: {
                current_page: parseInt(page),
                total_pages: Math.ceil(total / limit),
                total_items: total,
                items_per_page: parseInt(limit)
            }
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des notifications:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Marquer une notification comme lue
const markNotificationAsRead = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const [result] = await pool.execute(
            'UPDATE notifications SET is_read = true WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Notification non trouvée'
            });
        }

        res.json({
            success: true,
            message: 'Notification marquée comme lue'
        });

    } catch (error) {
        console.error('Erreur lors du marquage de la notification:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Marquer toutes les notifications comme lues
const markAllNotificationsAsRead = async (req, res) => {
    try {
        const userId = req.user.id;

        await pool.execute(
            'UPDATE notifications SET is_read = true WHERE user_id = ?',
            [userId]
        );

        res.json({
            success: true,
            message: 'Toutes les notifications ont été marquées comme lues'
        });

    } catch (error) {
        console.error('Erreur lors du marquage des notifications:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Supprimer une notification
const deleteNotification = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const [result] = await pool.execute(
            'DELETE FROM notifications WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Notification non trouvée'
            });
        }

        res.json({
            success: true,
            message: 'Notification supprimée'
        });

    } catch (error) {
        console.error('Erreur lors de la suppression de la notification:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Créer une notification (pour les admins)
const createNotification = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Données invalides',
                errors: errors.array()
            });
        }

        const { user_id, title, message, type = 'info' } = req.body;

        // Vérifier que l'utilisateur existe
        const [users] = await pool.execute(
            'SELECT id FROM users WHERE id = ?',
            [user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Utilisateur non trouvé'
            });
        }

        const [result] = await pool.execute(
            'INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)',
            [user_id, title, message, type]
        );

        res.status(201).json({
            success: true,
            message: 'Notification créée avec succès',
            data: {
                id: result.insertId,
                user_id,
                title,
                message,
                type
            }
        });

    } catch (error) {
        console.error('Erreur lors de la création de la notification:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

module.exports = {
    getUserNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
    createNotification
}; 