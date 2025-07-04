const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer tous les projets PFE
const getAllPfeProjects = async (req, res) => {
    try {
        const { page = 1, limit = 10, status } = req.query;
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM pfe_projects WHERE 1=1';
        let params = [];

        if (status) {
            query += ' AND status = ?';
            params.push(status);
        }

        query += ' ORDER BY id DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [projects] = await pool.execute(query, params);

        // Compter le total
        let countQuery = 'SELECT COUNT(*) as total FROM pfe_projects WHERE 1=1';
        let countParams = [];
        if (status) {
            countQuery += ' AND status = ?';
            countParams.push(status);
        }
        const [countResult] = await pool.execute(countQuery, countParams);
        const total = countResult[0].total;

        res.json({
            success: true,
            data: projects,
            pagination: {
                current_page: parseInt(page),
                total_pages: Math.ceil(total / limit),
                total_items: total,
                items_per_page: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Erreur lors de la récupération des projets PFE:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer un projet PFE par ID
const getPfeProjectById = async (req, res) => {
    try {
        const { id } = req.params;
        const [projects] = await pool.execute(
            'SELECT * FROM pfe_projects WHERE id = ?',
            [id]
        );
        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Projet PFE non trouvé'
            });
        }
        res.json({
            success: true,
            data: projects[0]
        });
    } catch (error) {
        console.error('Erreur lors de la récupération du projet PFE:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Créer un nouveau projet PFE
const createPfeProject = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Données invalides',
                errors: errors.array()
            });
        }
        const { title, status, grade } = req.body;
        const [result] = await pool.execute(
            'INSERT INTO pfe_projects (title, status, grade) VALUES (?, ?, ?)',
            [title, status, grade]
        );
        res.status(201).json({
            success: true,
            message: 'Projet PFE créé avec succès',
            data: {
                id: result.insertId,
                title,
                status,
                grade
            }
        });
    } catch (error) {
        console.error('Erreur lors de la création du projet PFE:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour un projet PFE
const updatePfeProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, status, grade } = req.body;
        // Vérifier que le projet existe
        const [projects] = await pool.execute(
            'SELECT id FROM pfe_projects WHERE id = ?',
            [id]
        );
        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Projet PFE non trouvé'
            });
        }
        await pool.execute(
            'UPDATE pfe_projects SET title = ?, status = ?, grade = ? WHERE id = ?',
            [title, status, grade, id]
        );
        res.json({
            success: true,
            message: 'Projet PFE mis à jour avec succès'
        });
    } catch (error) {
        console.error('Erreur lors de la mise à jour du projet PFE:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Supprimer un projet PFE
const deletePfeProject = async (req, res) => {
    try {
        const { id } = req.params;
        // Vérifier que le projet existe
        const [projects] = await pool.execute(
            'SELECT id FROM pfe_projects WHERE id = ?',
            [id]
        );
        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Projet PFE non trouvé'
            });
        }
        await pool.execute(
            'DELETE FROM pfe_projects WHERE id = ?',
            [id]
        );
        res.json({
            success: true,
            message: 'Projet PFE supprimé avec succès'
        });
    } catch (error) {
        console.error('Erreur lors de la suppression du projet PFE:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer les projets PFE de l'utilisateur connecté
const getMyPfeProjects = async (req, res) => {
    try {
        const userId = req.user.id;
        const [projects] = await pool.execute(
            'SELECT * FROM pfe_projects WHERE student_id = ?',
            [userId]
        );
        res.json({
            success: true,
            data: projects
        });
    } catch (error) {
        console.error('Erreur lors de la récupération des projets PFE de l\'utilisateur:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour le statut et la note d'un projet PFE (admin)
const updatePfeStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, grade } = req.body;
        // Vérifier que le projet existe
        const [projects] = await pool.execute(
            'SELECT id FROM pfe_projects WHERE id = ?',
            [id]
        );
        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Projet PFE non trouvé'
            });
        }
        await pool.execute(
            'UPDATE pfe_projects SET status = ?, grade = ? WHERE id = ?',
            [status, grade, id]
        );
        res.json({
            success: true,
            message: 'Statut et note du projet PFE mis à jour avec succès'
        });
    } catch (error) {
        console.error('Erreur lors de la mise à jour du statut du projet PFE:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

module.exports = {
    getAllPfeProjects,
    getPfeProjectById,
    createPfeProject,
    updatePfeProject,
    deletePfeProject,
    getMyPfeProjects,
    updatePfeStatus
}; 