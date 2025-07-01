const { pool } = require('../config/database');
const { validationResult } = require('express-validator');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

// Demander une réinitialisation de mot de passe
const requestPasswordReset = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Données invalides',
                errors: errors.array()
            });
        }

        const { email } = req.body;

        // Vérifier si l'utilisateur existe
        const [users] = await pool.execute(
            'SELECT id, email, first_name, last_name FROM users WHERE email = ? AND is_active = true',
            [email]
        );

        if (users.length === 0) {
            // Pour des raisons de sécurité, ne pas révéler si l'email existe ou non
            return res.json({
                success: true,
                message: 'Si cet email existe dans notre base de données, vous recevrez un lien de réinitialisation'
            });
        }

        const user = users[0];

        // Générer un token unique
        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 heure

        // Sauvegarder le token en base
        await pool.execute(
            'UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE id = ?',
            [resetToken, resetTokenExpiry, user.id]
        );

        // Ici, vous devriez envoyer un email avec le lien de réinitialisation
        // Pour l'exemple, on retourne le token (en production, envoyez un email)
        const resetLink = `${process.env.FRONTEND_URL || 'http://localhost:4200'}/reset-password?token=${resetToken}`;

        // En production, utilisez un service d'email comme Nodemailer
        console.log(`Lien de réinitialisation pour ${user.email}: ${resetLink}`);

        res.json({
            success: true,
            message: 'Si cet email existe dans notre base de données, vous recevrez un lien de réinitialisation'
        });

    } catch (error) {
        console.error('Erreur lors de la demande de réinitialisation:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Vérifier la validité du token de réinitialisation
const verifyResetToken = async (req, res) => {
    try {
        const { token } = req.params;

        const [users] = await pool.execute(
            'SELECT id, email, reset_token_expiry FROM users WHERE reset_token = ? AND is_active = true',
            [token]
        );

        if (users.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Token de réinitialisation invalide'
            });
        }

        const user = users[0];

        // Vérifier si le token n'a pas expiré
        if (new Date() > new Date(user.reset_token_expiry)) {
            return res.status(400).json({
                success: false,
                message: 'Token de réinitialisation expiré'
            });
        }

        res.json({
            success: true,
            message: 'Token valide'
        });

    } catch (error) {
        console.error('Erreur lors de la vérification du token:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Réinitialiser le mot de passe
const resetPassword = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Données invalides',
                errors: errors.array()
            });
        }

        const { token, newPassword } = req.body;

        // Vérifier le token
        const [users] = await pool.execute(
            'SELECT id, email, reset_token_expiry FROM users WHERE reset_token = ? AND is_active = true',
            [token]
        );

        if (users.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Token de réinitialisation invalide'
            });
        }

        const user = users[0];

        // Vérifier si le token n'a pas expiré
        if (new Date() > new Date(user.reset_token_expiry)) {
            return res.status(400).json({
                success: false,
                message: 'Token de réinitialisation expiré'
            });
        }

        // Hasher le nouveau mot de passe
        const saltRounds = 12;
        const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

        // Mettre à jour le mot de passe et supprimer le token
        await pool.execute(
            'UPDATE users SET password = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?',
            [hashedPassword, user.id]
        );

        res.json({
            success: true,
            message: 'Mot de passe réinitialisé avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la réinitialisation du mot de passe:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Changer le mot de passe (utilisateur connecté)
const changePassword = async (req, res) => {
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
        const { currentPassword, newPassword } = req.body;

        // Récupérer le mot de passe actuel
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

        // Vérifier le mot de passe actuel
        const isCurrentPasswordValid = await bcrypt.compare(currentPassword, users[0].password);
        if (!isCurrentPasswordValid) {
            return res.status(400).json({
                success: false,
                message: 'Mot de passe actuel incorrect'
            });
        }

        // Hasher le nouveau mot de passe
        const saltRounds = 12;
        const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);

        // Mettre à jour le mot de passe
        await pool.execute(
            'UPDATE users SET password = ? WHERE id = ?',
            [hashedNewPassword, userId]
        );

        res.json({
            success: true,
            message: 'Mot de passe modifié avec succès'
        });

    } catch (error) {
        console.error('Erreur lors du changement de mot de passe:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

module.exports = {
    requestPasswordReset,
    verifyResetToken,
    resetPassword,
    changePassword
}; 