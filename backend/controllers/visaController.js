const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer tous les visas
const getAllVisaGuides = async (req, res) => {
    try {
        const { country, status } = req.query;

        let query = 'SELECT * FROM visas';
        let params = [];
        let conditions = [];

        if (country) {
            conditions.push('country LIKE ?');
            params.push(`%${country}%`);
        }
        if (status) {
            conditions.push('status = ?');
            params.push(status);
        }
        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }
        query += ' ORDER BY country ASC';

        const [visas] = await pool.execute(query, params);

        res.json({
            success: true,
            data: visas
        });
    } catch (error) {
        console.error('Erreur lors de la récupération des visas:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer un visa par ID
const getVisaGuideById = async (req, res) => {
    try {
        const { id } = req.params;
        const [visas] = await pool.execute(
            'SELECT * FROM visas WHERE id = ?',
            [id]
        );
        if (visas.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Visa non trouvé'
            });
        }
        res.json({
            success: true,
            data: visas[0]
        });
    } catch (error) {
        console.error('Erreur lors de la récupération du visa:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Créer un nouveau visa (admin uniquement)
const createVisaGuide = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Données invalides',
                errors: errors.array()
            });
        }
        const { country, status, application_date } = req.body;
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Accès non autorisé'
            });
        }
        const [result] = await pool.execute(
            `INSERT INTO visas (country, status, application_date) VALUES (?, ?, ?)`,
            [country, status, application_date]
        );
        res.status(201).json({
            success: true,
            message: 'Visa créé avec succès',
            data: {
                id: result.insertId,
                country
            }
        });
    } catch (error) {
        console.error('Erreur lors de la création du visa:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour un visa
const updateVisaGuide = async (req, res) => {
    try {
        const { id } = req.params;
        const { country, status, application_date } = req.body;
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Accès non autorisé'
            });
        }
        const [visas] = await pool.execute(
            'SELECT id FROM visas WHERE id = ?',
            [id]
        );
        if (visas.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Visa non trouvé'
            });
        }
        await pool.execute(
            `UPDATE visas SET country = ?, status = ?, application_date = ? WHERE id = ?`,
            [country, status, application_date, id]
        );
        res.json({
            success: true,
            message: 'Visa mis à jour avec succès'
        });
    } catch (error) {
        console.error('Erreur lors de la mise à jour du visa:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Supprimer un visa
const deleteVisaGuide = async (req, res) => {
    try {
        const { id } = req.params;
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Accès non autorisé'
            });
        }
        const [visas] = await pool.execute(
            'SELECT id FROM visas WHERE id = ?',
            [id]
        );
        if (visas.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Visa non trouvé'
            });
        }
        await pool.execute('DELETE FROM visas WHERE id = ?', [id]);
        res.json({
            success: true,
            message: 'Visa supprimé avec succès'
        });
    } catch (error) {
        console.error('Erreur lors de la suppression du visa:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Rechercher des visas
const searchVisaGuides = async (req, res) => {
    try {
        const { q, continent } = req.query;

        let query = 'SELECT * FROM visas WHERE is_active = true';
        let params = [];

        if (q) {
            query += ' AND (country LIKE ? OR summary LIKE ? OR visa_type LIKE ?)';
            const searchTerm = `%${q}%`;
            params.push(searchTerm, searchTerm, searchTerm);
        }

        if (continent) {
            query += ' AND continent = ?';
            params.push(continent);
        }

        query += ' ORDER BY country ASC';

        const [visas] = await pool.execute(query, params);

        res.json({
            success: true,
            data: visas
        });

    } catch (error) {
        console.error('Erreur lors de la recherche des visas:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer les continents disponibles
const getContinents = async (req, res) => {
    try {
        const [continents] = await pool.execute(
            'SELECT DISTINCT continent FROM visas WHERE is_active = true ORDER BY continent'
        );

        const continentList = continents.map(c => c.continent);

        res.json({
            success: true,
            data: continentList
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des continents:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

module.exports = {
    getAllVisaGuides,
    getVisaGuideById,
    createVisaGuide,
    updateVisaGuide,
    deleteVisaGuide,
    searchVisaGuides,
    getContinents
}; 