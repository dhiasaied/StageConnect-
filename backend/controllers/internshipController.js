const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer tous les stages
const getAllInternships = async (req, res) => {
    try {
        const { page = 1, limit = 10, location, is_remote, company_id } = req.query;
        const offset = (page - 1) * limit;

        let query = `
            SELECT i.*, c.company_name, c.industry, c.logo_url, c.company_size
            FROM internships i
            JOIN companies c ON i.company_id = c.id
            WHERE i.is_active = true
        `;
        let params = [];

        // Filtres
        if (location) {
            query += ' AND i.location LIKE ?';
            params.push(`%${location}%`);
        }
        if (is_remote !== undefined) {
            query += ' AND i.is_remote = ?';
            params.push(is_remote === 'true');
        }
        if (company_id) {
            query += ' AND i.company_id = ?';
            params.push(company_id);
        }

        query += ' ORDER BY i.created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [internships] = await pool.execute(query, params);

        // Compter le total
        let countQuery = `
            SELECT COUNT(*) as total
            FROM internships i
            JOIN companies c ON i.company_id = c.id
            WHERE i.is_active = true
        `;
        let countParams = [];

        if (location) {
            countQuery += ' AND i.location LIKE ?';
            countParams.push(`%${location}%`);
        }
        if (is_remote !== undefined) {
            countQuery += ' AND i.is_remote = ?';
            countParams.push(is_remote === 'true');
        }
        if (company_id) {
            countQuery += ' AND i.company_id = ?';
            countParams.push(company_id);
        }

        const [countResult] = await pool.execute(countQuery, countParams);
        const total = countResult[0].total;

        res.json({
            success: true,
            data: internships,
            pagination: {
                current_page: parseInt(page),
                total_pages: Math.ceil(total / limit),
                total_items: total,
                items_per_page: parseInt(limit)
            }
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des stages:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer un stage par ID
const getInternshipById = async (req, res) => {
    try {
        const { id } = req.params;

        const [internships] = await pool.execute(
            `SELECT i.*, c.company_name, c.industry, c.logo_url, c.company_size, c.website, c.description as company_description
             FROM internships i
             JOIN companies c ON i.company_id = c.id
             WHERE i.id = ? AND i.is_active = true`,
            [id]
        );

        if (internships.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Stage non trouvé'
            });
        }

        res.json({
            success: true,
            data: internships[0]
        });

    } catch (error) {
        console.error('Erreur lors de la récupération du stage:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Créer un nouveau stage (entreprise uniquement)
const createInternship = async (req, res) => {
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
        const { title, description, requirements, duration, location, salary_range, is_remote, application_deadline } = req.body;

        // Vérifier que l'utilisateur a une entreprise
        const [companies] = await pool.execute(
            'SELECT id FROM companies WHERE user_id = ?',
            [userId]
        );

        if (companies.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Vous devez avoir un profil entreprise pour créer un stage'
            });
        }

        const companyId = companies[0].id;

        const [result] = await pool.execute(
            `INSERT INTO internships (company_id, title, description, requirements, duration, location, salary_range, is_remote, application_deadline)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [companyId, title, description, requirements, duration, location, salary_range, is_remote, application_deadline]
        );

        res.status(201).json({
            success: true,
            message: 'Stage créé avec succès',
            data: {
                id: result.insertId,
                title,
                company_id: companyId
            }
        });

    } catch (error) {
        console.error('Erreur lors de la création du stage:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour un stage
const updateInternship = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const { title, description, requirements, duration, location, salary_range, is_remote, application_deadline, is_active } = req.body;

        // Vérifier que l'utilisateur est propriétaire du stage
        const [internships] = await pool.execute(
            `SELECT i.id FROM internships i
             JOIN companies c ON i.company_id = c.id
             WHERE i.id = ? AND c.user_id = ?`,
            [id, userId]
        );

        if (internships.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Stage non trouvé ou accès non autorisé'
            });
        }

        await pool.execute(
            `UPDATE internships 
             SET title = ?, description = ?, requirements = ?, duration = ?, location = ?, 
                 salary_range = ?, is_remote = ?, application_deadline = ?, is_active = ?
             WHERE id = ?`,
            [title, description, requirements, duration, location, salary_range, is_remote, application_deadline, is_active, id]
        );

        res.json({
            success: true,
            message: 'Stage mis à jour avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la mise à jour du stage:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Supprimer un stage
const deleteInternship = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Vérifier que l'utilisateur est propriétaire du stage
        const [internships] = await pool.execute(
            `SELECT i.id FROM internships i
             JOIN companies c ON i.company_id = c.id
             WHERE i.id = ? AND c.user_id = ?`,
            [id, userId]
        );

        if (internships.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Stage non trouvé ou accès non autorisé'
            });
        }

        await pool.execute('DELETE FROM internships WHERE id = ?', [id]);

        res.json({
            success: true,
            message: 'Stage supprimé avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la suppression du stage:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Postuler à un stage
const applyToInternship = async (req, res) => {
    try {
        const userId = req.user.id;
        const { internship_id } = req.params;
        const { cover_letter, resume_url } = req.body;

        // Vérifier que l'utilisateur est un étudiant
        if (req.user.role !== 'student') {
            return res.status(403).json({
                success: false,
                message: 'Seuls les étudiants peuvent postuler aux stages'
            });
        }

        // Vérifier que le stage existe et est actif
        const [internships] = await pool.execute(
            'SELECT id, application_deadline FROM internships WHERE id = ? AND is_active = true',
            [internship_id]
        );

        if (internships.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Stage non trouvé ou inactif'
            });
        }

        const internship = internships[0];

        // Vérifier la date limite
        if (internship.application_deadline && new Date() > new Date(internship.application_deadline)) {
            return res.status(400).json({
                success: false,
                message: 'La date limite de candidature est dépassée'
            });
        }

        // Vérifier si l'étudiant a déjà postulé
        const [existingApplications] = await pool.execute(
            'SELECT id FROM applications WHERE internship_id = ? AND student_id = ?',
            [internship_id, userId]
        );

        if (existingApplications.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Vous avez déjà postulé à ce stage'
            });
        }

        // Créer la candidature
        await pool.execute(
            'INSERT INTO applications (internship_id, student_id, cover_letter, resume_url) VALUES (?, ?, ?, ?)',
            [internship_id, userId, cover_letter, resume_url]
        );

        res.status(201).json({
            success: true,
            message: 'Candidature envoyée avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la candidature:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer les candidatures d'un étudiant
const getMyApplications = async (req, res) => {
    try {
        const userId = req.user.id;

        const [applications] = await pool.execute(
            `SELECT a.*, i.title, i.location, i.duration, c.company_name, c.logo_url
             FROM applications a
             JOIN internships i ON a.internship_id = i.id
             JOIN companies c ON i.company_id = c.id
             WHERE a.student_id = ?
             ORDER BY a.applied_at DESC`,
            [userId]
        );

        res.json({
            success: true,
            data: applications
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des candidatures:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

module.exports = {
    getAllInternships,
    getInternshipById,
    createInternship,
    updateInternship,
    deleteInternship,
    applyToInternship,
    getMyApplications
}; 