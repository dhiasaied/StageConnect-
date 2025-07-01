const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer tous les projets PFE
const getAllPfeProjects = async (req, res) => {
    try {
        const { page = 1, limit = 10, status, student_id } = req.query;
        const offset = (page - 1) * limit;

        let query = `
            SELECT p.*, u.first_name, u.last_name, u.email
            FROM pfe_projects p
            JOIN users u ON p.student_id = u.id
            WHERE 1=1
        `;
        let params = [];

        // Filtres
        if (status) {
            query += ' AND p.status = ?';
            params.push(status);
        }
        if (student_id) {
            query += ' AND p.student_id = ?';
            params.push(student_id);
        }

        query += ' ORDER BY p.created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [projects] = await pool.execute(query, params);

        // Compter le total
        let countQuery = `
            SELECT COUNT(*) as total
            FROM pfe_projects p
            JOIN users u ON p.student_id = u.id
            WHERE 1=1
        `;
        let countParams = [];

        if (status) {
            countQuery += ' AND p.status = ?';
            countParams.push(status);
        }
        if (student_id) {
            countQuery += ' AND p.student_id = ?';
            countParams.push(student_id);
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
            `SELECT p.*, u.first_name, u.last_name, u.email, u.profile_picture
             FROM pfe_projects p
             JOIN users u ON p.student_id = u.id
             WHERE p.id = ?`,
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

        const userId = req.user.id;
        const { title, description, supervisor, company_partner, start_date, end_date } = req.body;

        // Vérifier que l'utilisateur est un étudiant
        if (req.user.role !== 'student') {
            return res.status(403).json({
                success: false,
                message: 'Seuls les étudiants peuvent créer des projets PFE'
            });
        }

        const [result] = await pool.execute(
            `INSERT INTO pfe_projects (student_id, title, description, supervisor, company_partner, start_date, end_date)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [userId, title, description, supervisor, company_partner, start_date, end_date]
        );

        res.status(201).json({
            success: true,
            message: 'Projet PFE créé avec succès',
            data: {
                id: result.insertId,
                title,
                student_id: userId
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
        const userId = req.user.id;
        const { title, description, supervisor, company_partner, start_date, end_date, status, grade, report_url, presentation_url } = req.body;

        // Vérifier que l'utilisateur est propriétaire du projet ou admin
        const [projects] = await pool.execute(
            'SELECT id FROM pfe_projects WHERE id = ? AND (student_id = ? OR ? = "admin")',
            [id, userId, req.user.role]
        );

        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Projet PFE non trouvé ou accès non autorisé'
            });
        }

        await pool.execute(
            `UPDATE pfe_projects 
             SET title = ?, description = ?, supervisor = ?, company_partner = ?, 
                 start_date = ?, end_date = ?, status = ?, grade = ?, 
                 report_url = ?, presentation_url = ?
             WHERE id = ?`,
            [title, description, supervisor, company_partner, start_date, end_date, status, grade, report_url, presentation_url, id]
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
        const userId = req.user.id;

        // Vérifier que l'utilisateur est propriétaire du projet ou admin
        const [projects] = await pool.execute(
            'SELECT id FROM pfe_projects WHERE id = ? AND (student_id = ? OR ? = "admin")',
            [id, userId, req.user.role]
        );

        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Projet PFE non trouvé ou accès non autorisé'
            });
        }

        await pool.execute('DELETE FROM pfe_projects WHERE id = ?', [id]);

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

// Récupérer les projets PFE d'un étudiant
const getMyPfeProjects = async (req, res) => {
    try {
        const userId = req.user.id;

        const [projects] = await pool.execute(
            'SELECT * FROM pfe_projects WHERE student_id = ? ORDER BY created_at DESC',
            [userId]
        );

        res.json({
            success: true,
            data: projects
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des projets PFE:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour le statut d'un projet PFE (admin uniquement)
const updatePfeStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, grade } = req.body;

        // Vérifier que l'utilisateur est admin
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Accès non autorisé'
            });
        }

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
            message: 'Statut du projet PFE mis à jour avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la mise à jour du statut:', error);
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