const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer le profil étudiant de l'utilisateur connecté
const getMyStudentProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const [profiles] = await pool.execute(
            `SELECT sp.*, u.first_name, u.last_name, u.email, u.phone, u.date_of_birth, u.nationality, u.profile_picture
             FROM student_profiles sp
             JOIN users u ON sp.user_id = u.id
             WHERE sp.user_id = ?`,
            [userId]
        );

        if (profiles.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Profil étudiant non trouvé'
            });
        }

        res.json({
            success: true,
            data: profiles[0]
        });

    } catch (error) {
        console.error('Erreur lors de la récupération du profil étudiant:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour le profil étudiant
const updateStudentProfile = async (req, res) => {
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
        const { 
            university, 
            field_of_study, 
            current_year, 
            gpa, 
            skills, 
            languages, 
            resume_url, 
            linkedin_url, 
            github_url 
        } = req.body;

        // Vérifier que l'utilisateur a un profil étudiant
        const [existingProfiles] = await pool.execute(
            'SELECT id FROM student_profiles WHERE user_id = ?',
            [userId]
        );

        if (existingProfiles.length === 0) {
            // Créer un nouveau profil étudiant
            await pool.execute(
                `INSERT INTO student_profiles (user_id, university, field_of_study, current_year, gpa, skills, languages, resume_url, linkedin_url, github_url)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [userId, university, field_of_study, current_year, gpa, skills, languages, resume_url, linkedin_url, github_url]
            );
        } else {
            // Mettre à jour le profil existant
            await pool.execute(
                `UPDATE student_profiles 
                 SET university = ?, field_of_study = ?, current_year = ?, gpa = ?, skills = ?, 
                     languages = ?, resume_url = ?, linkedin_url = ?, github_url = ?
                 WHERE user_id = ?`,
                [university, field_of_study, current_year, gpa, skills, languages, resume_url, linkedin_url, github_url, userId]
            );
        }

        res.json({
            success: true,
            message: 'Profil étudiant mis à jour avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la mise à jour du profil étudiant:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer tous les profils étudiants (pour les admins/entreprises)
const getAllStudentProfiles = async (req, res) => {
    try {
        const { page = 1, limit = 10, field_of_study, university, skills } = req.query;
        const offset = (page - 1) * limit;

        let query = `
            SELECT sp.*, u.first_name, u.last_name, u.email, u.profile_picture, u.nationality
            FROM student_profiles sp
            JOIN users u ON sp.user_id = u.id
            WHERE u.role = 'student' AND u.is_active = true
        `;
        let params = [];

        // Filtres
        if (field_of_study) {
            query += ' AND sp.field_of_study LIKE ?';
            params.push(`%${field_of_study}%`);
        }
        if (university) {
            query += ' AND sp.university LIKE ?';
            params.push(`%${university}%`);
        }
        if (skills) {
            query += ' AND sp.skills LIKE ?';
            params.push(`%${skills}%`);
        }

        query += ' ORDER BY sp.created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [profiles] = await pool.execute(query, params);

        // Compter le total
        let countQuery = `
            SELECT COUNT(*) as total
            FROM student_profiles sp
            JOIN users u ON sp.user_id = u.id
            WHERE u.role = 'student' AND u.is_active = true
        `;
        let countParams = [];

        if (field_of_study) {
            countQuery += ' AND sp.field_of_study LIKE ?';
            countParams.push(`%${field_of_study}%`);
        }
        if (university) {
            countQuery += ' AND sp.university LIKE ?';
            countParams.push(`%${university}%`);
        }
        if (skills) {
            countQuery += ' AND sp.skills LIKE ?';
            countParams.push(`%${skills}%`);
        }

        const [countResult] = await pool.execute(countQuery, countParams);
        const total = countResult[0].total;

        res.json({
            success: true,
            data: profiles,
            pagination: {
                current_page: parseInt(page),
                total_pages: Math.ceil(total / limit),
                total_items: total,
                items_per_page: parseInt(limit)
            }
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des profils étudiants:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer un profil étudiant par ID (pour les admins/entreprises)
const getStudentProfileById = async (req, res) => {
    try {
        const { id } = req.params;

        const [profiles] = await pool.execute(
            `SELECT sp.*, u.first_name, u.last_name, u.email, u.phone, u.date_of_birth, u.nationality, u.profile_picture
             FROM student_profiles sp
             JOIN users u ON sp.user_id = u.id
             WHERE sp.id = ? AND u.role = 'student'`,
            [id]
        );

        if (profiles.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Profil étudiant non trouvé'
            });
        }

        res.json({
            success: true,
            data: profiles[0]
        });

    } catch (error) {
        console.error('Erreur lors de la récupération du profil étudiant:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Rechercher des profils étudiants
const searchStudentProfiles = async (req, res) => {
    try {
        const { q, field_of_study, university, skills, page = 1, limit = 10 } = req.query;
        const offset = (page - 1) * limit;

        let query = `
            SELECT sp.*, u.first_name, u.last_name, u.email, u.profile_picture, u.nationality
            FROM student_profiles sp
            JOIN users u ON sp.user_id = u.id
            WHERE u.role = 'student' AND u.is_active = true
        `;
        let params = [];

        // Recherche par mot-clé
        if (q) {
            query += ` AND (
                u.first_name LIKE ? OR 
                u.last_name LIKE ? OR 
                sp.field_of_study LIKE ? OR 
                sp.university LIKE ? OR 
                sp.skills LIKE ?
            )`;
            const searchTerm = `%${q}%`;
            params.push(searchTerm, searchTerm, searchTerm, searchTerm, searchTerm);
        }

        // Filtres spécifiques
        if (field_of_study) {
            query += ' AND sp.field_of_study LIKE ?';
            params.push(`%${field_of_study}%`);
        }
        if (university) {
            query += ' AND sp.university LIKE ?';
            params.push(`%${university}%`);
        }
        if (skills) {
            query += ' AND sp.skills LIKE ?';
            params.push(`%${skills}%`);
        }

        query += ' ORDER BY sp.created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const [profiles] = await pool.execute(query, params);

        // Compter le total
        let countQuery = `
            SELECT COUNT(*) as total
            FROM student_profiles sp
            JOIN users u ON sp.user_id = u.id
            WHERE u.role = 'student' AND u.is_active = true
        `;
        let countParams = [];

        if (q) {
            countQuery += ` AND (
                u.first_name LIKE ? OR 
                u.last_name LIKE ? OR 
                sp.field_of_study LIKE ? OR 
                sp.university LIKE ? OR 
                sp.skills LIKE ?
            )`;
            const searchTerm = `%${q}%`;
            countParams.push(searchTerm, searchTerm, searchTerm, searchTerm, searchTerm);
        }

        if (field_of_study) {
            countQuery += ' AND sp.field_of_study LIKE ?';
            countParams.push(`%${field_of_study}%`);
        }
        if (university) {
            countQuery += ' AND sp.university LIKE ?';
            countParams.push(`%${university}%`);
        }
        if (skills) {
            countQuery += ' AND sp.skills LIKE ?';
            countParams.push(`%${skills}%`);
        }

        const [countResult] = await pool.execute(countQuery, countParams);
        const total = countResult[0].total;

        res.json({
            success: true,
            data: profiles,
            pagination: {
                current_page: parseInt(page),
                total_pages: Math.ceil(total / limit),
                total_items: total,
                items_per_page: parseInt(limit)
            }
        });

    } catch (error) {
        console.error('Erreur lors de la recherche des profils étudiants:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

module.exports = {
    getMyStudentProfile,
    updateStudentProfile,
    getAllStudentProfiles,
    getStudentProfileById,
    searchStudentProfiles
}; 