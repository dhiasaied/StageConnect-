const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer toutes les présentations
const getAllPresentations = async (req, res) => {
    try {
        const { page = 1, limit = 10, category } = req.query;
        const offset = (page - 1) * limit;

        let query = `
            SELECT *
            FROM presentations
            WHERE 1
        `;
        let params = [];

        // Filtre par catégorie
        if (category) {
            query += ' AND category = ?';
            params.push(category);
        }

        query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [presentations] = await pool.execute(query, params);

        // Compter le total
        let countQuery = `
            SELECT COUNT(*) as total
            FROM presentations
            WHERE 1
        `;
        let countParams = [];

        if (category) {
            countQuery += ' AND category = ?';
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
            `SELECT * FROM presentations WHERE id = ? AND (is_public = true)`,
            [id]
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

        const { title, description, category, file_url, thumbnail_url, is_public = false } = req.body;

        const [result] = await pool.execute(
            `INSERT INTO presentations (title, description, category, file_url, thumbnail_url, is_public)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [title, description, category, file_url, thumbnail_url, is_public]
        );

        res.status(201).json({
            success: true,
            message: 'Présentation créée avec succès',
            data: {
                id: result.insertId,
                title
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
        const { title, description, category, file_url, thumbnail_url, is_public } = req.body;

        // Vérifier que la présentation existe
        const [presentations] = await pool.execute(
            'SELECT id FROM presentations WHERE id = ?',
            [id]
        );

        if (presentations.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Présentation non trouvée'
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

        const [result] = await pool.execute(
            'DELETE FROM presentations WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Présentation non trouvée'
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

module.exports = {
    getAllPresentations,
    getPresentationById,
    createPresentation,
    updatePresentation,
    deletePresentation
}; 