const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer toutes les présentations
const getAllPresentations = async (req, res) => {
    try {
        const { page = 1, limit = 10, category, is_public = true } = req.query;
        const offset = (page - 1) * limit;

        let query = `
            SELECT p.*, u.first_name, u.last_name, u.profile_picture
            FROM presentations p
            JOIN users u ON p.user_id = u.id
            WHERE p.is_public = ?
        `;
        let params = [is_public === 'true'];

        // Filtre par catégorie
        if (category) {
            query += ' AND p.category = ?';
            params.push(category);
        }

        query += ' ORDER BY p.created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [presentations] = await pool.execute(query, params);

        // Compter le total
        let countQuery = `
            SELECT COUNT(*) as total
            FROM presentations p
            JOIN users u ON p.user_id = u.id
            WHERE p.is_public = ?
        `;
        let countParams = [is_public === 'true'];

        if (category) {
            countQuery += ' AND p.category = ?';
            countParams.push(category);
        }

        const [countResult] = await pool.execute(countQuery, countParams);
        const total = countResult[0].total;

        res.json({
            success: true,
            data: presentations,
            pagination: {
                current_page: parseInt(page),
                total_pages: Math.ceil(total / limit),
                total_items: total,
                items_per_page: parseInt(limit)
            }
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des présentations:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer une présentation par ID
const getPresentationById = async (req, res) => {
    try {
        const { id } = req.params;

        const [presentations] = await pool.execute(
            `SELECT p.*, u.first_name, u.last_name, u.profile_picture
             FROM presentations p
             JOIN users u ON p.user_id = u.id
             WHERE p.id = ? AND (p.is_public = true OR p.user_id = ?)`,
            [id, req.user?.id || 0]
        );

        if (presentations.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Présentation non trouvée'
            });
        }

        res.json({
            success: true,
            data: presentations[0]
        });

    } catch (error) {
        console.error('Erreur lors de la récupération de la présentation:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Créer une nouvelle présentation
const createPresentation = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Données invalides',
                errors: errors.array()
            });
        }

        const userId = req.user.id;
        const { title, description, category, file_url, thumbnail_url, is_public = false } = req.body;

        const [result] = await pool.execute(
            `INSERT INTO presentations (user_id, title, description, category, file_url, thumbnail_url, is_public)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [userId, title, description, category, file_url, thumbnail_url, is_public]
        );

        res.status(201).json({
            success: true,
            message: 'Présentation créée avec succès',
            data: {
                id: result.insertId,
                title,
                user_id: userId
            }
        });

    } catch (error) {
        console.error('Erreur lors de la création de la présentation:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour une présentation
const updatePresentation = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const { title, description, category, file_url, thumbnail_url, is_public } = req.body;

        // Vérifier que l'utilisateur est propriétaire de la présentation
        const [presentations] = await pool.execute(
            'SELECT id FROM presentations WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (presentations.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Présentation non trouvée ou accès non autorisé'
            });
        }

        await pool.execute(
            `UPDATE presentations 
             SET title = ?, description = ?, category = ?, file_url = ?, thumbnail_url = ?, is_public = ?
             WHERE id = ?`,
            [title, description, category, file_url, thumbnail_url, is_public, id]
        );

        res.json({
            success: true,
            message: 'Présentation mise à jour avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la mise à jour de la présentation:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Supprimer une présentation
const deletePresentation = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Vérifier que l'utilisateur est propriétaire de la présentation
        const [result] = await pool.execute(
            'DELETE FROM presentations WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Présentation non trouvée ou accès non autorisé'
            });
        }

        res.json({
            success: true,
            message: 'Présentation supprimée avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la suppression de la présentation:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer les présentations d'un utilisateur
const getUserPresentations = async (req, res) => {
    try {
        const userId = req.user.id;
        const { page = 1, limit = 10 } = req.query;
        const offset = (page - 1) * limit;

        const [presentations] = await pool.execute(
            `SELECT id, title, description, category, file_url, thumbnail_url, is_public, created_at, updated_at
             FROM presentations
             WHERE user_id = ?
             ORDER BY created_at DESC
             LIMIT ? OFFSET ?`,
            [userId, parseInt(limit), offset]
        );

        // Compter le total
        const [countResult] = await pool.execute(
            'SELECT COUNT(*) as total FROM presentations WHERE user_id = ?',
            [userId]
        );
        const total = countResult[0].total;

        res.json({
            success: true,
            data: presentations,
            pagination: {
                current_page: parseInt(page),
                total_pages: Math.ceil(total / limit),
                total_items: total,
                items_per_page: parseInt(limit)
            }
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des présentations utilisateur:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

module.exports = {
    getAllPresentations,
    getPresentationById,
    createPresentation,
    updatePresentation,
    deletePresentation,
    getUserPresentations
}; 