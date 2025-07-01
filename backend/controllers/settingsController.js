const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer les paramètres de l'utilisateur
const getUserSettings = async (req, res) => {
    try {
        const userId = req.user.id;

        // Récupérer les paramètres de base de l'utilisateur
        const [users] = await pool.execute(
            `SELECT id, email, first_name, last_name, phone, date_of_birth, nationality, 
                    profile_picture, is_verified, role, created_at
             FROM users 
             WHERE id = ?`,
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Utilisateur non trouvé'
            });
        }

        // Récupérer les préférences de notification (si une table existe)
        const [notificationSettings] = await pool.execute(
            'SELECT * FROM user_notification_settings WHERE user_id = ?',
            [userId]
        );

        // Récupérer les préférences de confidentialité (si une table existe)
        const [privacySettings] = await pool.execute(
            'SELECT * FROM user_privacy_settings WHERE user_id = ?',
            [userId]
        );

        const userData = users[0];
        userData.notification_settings = notificationSettings[0] || {};
        userData.privacy_settings = privacySettings[0] || {};

        res.json({
            success: true,
            data: userData
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des paramètres:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour les paramètres de base
const updateBasicSettings = async (req, res) => {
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
        const { first_name, last_name, phone, date_of_birth, nationality, profile_picture } = req.body;

        await pool.execute(
            `UPDATE users 
             SET first_name = ?, last_name = ?, phone = ?, date_of_birth = ?, 
                 nationality = ?, profile_picture = ?
             WHERE id = ?`,
            [first_name, last_name, phone, date_of_birth, nationality, profile_picture, userId]
        );

        res.json({
            success: true,
            message: 'Paramètres de base mis à jour avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la mise à jour des paramètres de base:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour les paramètres de notification
const updateNotificationSettings = async (req, res) => {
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
            email_notifications = true, 
            push_notifications = true, 
            internship_alerts = true, 
            pfe_updates = true,
            newsletter = false 
        } = req.body;

        // Vérifier si les paramètres existent déjà
        const [existingSettings] = await pool.execute(
            'SELECT id FROM user_notification_settings WHERE user_id = ?',
            [userId]
        );

        if (existingSettings.length === 0) {
            // Créer de nouveaux paramètres
            await pool.execute(
                `INSERT INTO user_notification_settings 
                 (user_id, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [userId, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter]
            );
        } else {
            // Mettre à jour les paramètres existants
            await pool.execute(
                `UPDATE user_notification_settings 
                 SET email_notifications = ?, push_notifications = ?, internship_alerts = ?, 
                     pfe_updates = ?, newsletter = ?
                 WHERE user_id = ?`,
                [email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter, userId]
            );
        }

        res.json({
            success: true,
            message: 'Paramètres de notification mis à jour avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la mise à jour des paramètres de notification:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour les paramètres de confidentialité
const updatePrivacySettings = async (req, res) => {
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
            profile_visibility = 'public', 
            show_email = false, 
            show_phone = false,
            show_birth_date = false,
            allow_messages = true,
            allow_profile_view = true
        } = req.body;

        // Vérifier si les paramètres existent déjà
        const [existingSettings] = await pool.execute(
            'SELECT id FROM user_privacy_settings WHERE user_id = ?',
            [userId]
        );

        if (existingSettings.length === 0) {
            // Créer de nouveaux paramètres
            await pool.execute(
                `INSERT INTO user_privacy_settings 
                 (user_id, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [userId, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view]
            );
        } else {
            // Mettre à jour les paramètres existants
            await pool.execute(
                `UPDATE user_privacy_settings 
                 SET profile_visibility = ?, show_email = ?, show_phone = ?, 
                     show_birth_date = ?, allow_messages = ?, allow_profile_view = ?
                 WHERE user_id = ?`,
                [profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view, userId]
            );
        }

        res.json({
            success: true,
            message: 'Paramètres de confidentialité mis à jour avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la mise à jour des paramètres de confidentialité:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Désactiver le compte
const deactivateAccount = async (req, res) => {
    try {
        const userId = req.user.id;
        const { password } = req.body;

        // Vérifier le mot de passe
        const [users] = await pool.execute(
            'SELECT password FROM users WHERE id = ?',
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Utilisateur non trouvé'
            });
        }

        const bcrypt = require('bcryptjs');
        const isPasswordValid = await bcrypt.compare(password, users[0].password);
        
        if (!isPasswordValid) {
            return res.status(400).json({
                success: false,
                message: 'Mot de passe incorrect'
            });
        }

        // Désactiver le compte
        await pool.execute(
            'UPDATE users SET is_active = false WHERE id = ?',
            [userId]
        );

        res.json({
            success: true,
            message: 'Compte désactivé avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la désactivation du compte:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Exporter les données utilisateur
const exportUserData = async (req, res) => {
    try {
        const userId = req.user.id;

        // Récupérer toutes les données de l'utilisateur
        const [userData] = await pool.execute(
            `SELECT u.*, sp.*, c.*
             FROM users u
             LEFT JOIN student_profiles sp ON u.id = sp.user_id
             LEFT JOIN companies c ON u.id = c.user_id
             WHERE u.id = ?`,
            [userId]
        );

        // Récupérer les candidatures
        const [applications] = await pool.execute(
            `SELECT a.*, i.title as internship_title, i.company_id
             FROM applications a
             JOIN internships i ON a.internship_id = i.id
             WHERE a.student_id = ?`,
            [userId]
        );

        // Récupérer les projets PFE
        const [pfeProjects] = await pool.execute(
            'SELECT * FROM pfe_projects WHERE student_id = ?',
            [userId]
        );

        // Récupérer les présentations
        const [presentations] = await pool.execute(
            'SELECT * FROM presentations WHERE user_id = ?',
            [userId]
        );

        const exportData = {
            user: userData[0] || {},
            applications: applications,
            pfe_projects: pfeProjects,
            presentations: presentations,
            export_date: new Date().toISOString()
        };

        res.json({
            success: true,
            data: exportData
        });

    } catch (error) {
        console.error('Erreur lors de l\'export des données:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

module.exports = {
    getUserSettings,
    updateBasicSettings,
    updateNotificationSettings,
    updatePrivacySettings,
    deactivateAccount,
    exportUserData
}; 