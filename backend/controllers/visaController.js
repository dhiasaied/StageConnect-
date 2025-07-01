const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Récupérer tous les guides de visas
const getAllVisaGuides = async (req, res) => {
    try {
        const { continent, country } = req.query;

        let query = 'SELECT * FROM visa_guides WHERE is_active = true';
        let params = [];

        // Filtres
        if (continent) {
            query += ' AND continent = ?';
            params.push(continent);
        }
        if (country) {
            query += ' AND country LIKE ?';
            params.push(`%${country}%`);
        }

        query += ' ORDER BY country ASC';

        const [guides] = await pool.execute(query, params);

        res.json({
            success: true,
            data: guides
        });

    } catch (error) {
        console.error('Erreur lors de la récupération des guides de visas:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Récupérer un guide de visa par ID
const getVisaGuideById = async (req, res) => {
    try {
        const { id } = req.params;

        const [guides] = await pool.execute(
            'SELECT * FROM visa_guides WHERE id = ? AND is_active = true',
            [id]
        );

        if (guides.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Guide de visa non trouvé'
            });
        }

        // Parser les documents requis si c'est une chaîne JSON
        const guide = guides[0];
        if (guide.documents_required && typeof guide.documents_required === 'string') {
            try {
                guide.documents_required = JSON.parse(guide.documents_required);
            } catch (e) {
                guide.documents_required = [];
            }
        }

        res.json({
            success: true,
            data: guide
        });

    } catch (error) {
        console.error('Erreur lors de la récupération du guide de visa:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Créer un nouveau guide de visa (admin uniquement)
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

        const { 
            country, flag_url, continent, summary, passport_requirement, 
            visa_type, duration, entry_requirements, documents_required, additional_info 
        } = req.body;

        // Vérifier que l'utilisateur est admin
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Accès non autorisé'
            });
        }

        // Convertir documents_required en JSON si c'est un tableau
        const documentsJson = Array.isArray(documents_required) 
            ? JSON.stringify(documents_required) 
            : documents_required;

        const [result] = await pool.execute(
            `INSERT INTO visa_guides (country, flag_url, continent, summary, passport_requirement, 
                                     visa_type, duration, entry_requirements, documents_required, additional_info)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [country, flag_url, continent, summary, passport_requirement, 
             visa_type, duration, entry_requirements, documentsJson, additional_info]
        );

        res.status(201).json({
            success: true,
            message: 'Guide de visa créé avec succès',
            data: {
                id: result.insertId,
                country
            }
        });

    } catch (error) {
        console.error('Erreur lors de la création du guide de visa:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Mettre à jour un guide de visa
const updateVisaGuide = async (req, res) => {
    try {
        const { id } = req.params;
        const { 
            country, flag_url, continent, summary, passport_requirement, 
            visa_type, duration, entry_requirements, documents_required, additional_info, is_active 
        } = req.body;

        // Vérifier que l'utilisateur est admin
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Accès non autorisé'
            });
        }

        // Vérifier que le guide existe
        const [guides] = await pool.execute(
            'SELECT id FROM visa_guides WHERE id = ?',
            [id]
        );

        if (guides.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Guide de visa non trouvé'
            });
        }

        // Convertir documents_required en JSON si c'est un tableau
        const documentsJson = Array.isArray(documents_required) 
            ? JSON.stringify(documents_required) 
            : documents_required;

        await pool.execute(
            `UPDATE visa_guides 
             SET country = ?, flag_url = ?, continent = ?, summary = ?, passport_requirement = ?,
                 visa_type = ?, duration = ?, entry_requirements = ?, documents_required = ?, 
                 additional_info = ?, is_active = ?
             WHERE id = ?`,
            [country, flag_url, continent, summary, passport_requirement, 
             visa_type, duration, entry_requirements, documentsJson, additional_info, is_active, id]
        );

        res.json({
            success: true,
            message: 'Guide de visa mis à jour avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la mise à jour du guide de visa:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Supprimer un guide de visa
const deleteVisaGuide = async (req, res) => {
    try {
        const { id } = req.params;

        // Vérifier que l'utilisateur est admin
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Accès non autorisé'
            });
        }

        const [guides] = await pool.execute(
            'SELECT id FROM visa_guides WHERE id = ?',
            [id]
        );

        if (guides.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Guide de visa non trouvé'
            });
        }

        await pool.execute('DELETE FROM visa_guides WHERE id = ?', [id]);

        res.json({
            success: true,
            message: 'Guide de visa supprimé avec succès'
        });

    } catch (error) {
        console.error('Erreur lors de la suppression du guide de visa:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur'
        });
    }
};

// Rechercher des guides de visas
const searchVisaGuides = async (req, res) => {
    try {
        const { q, continent } = req.query;

        let query = 'SELECT * FROM visa_guides WHERE is_active = true';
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

        const [guides] = await pool.execute(query, params);

        res.json({
            success: true,
            data: guides
        });

    } catch (error) {
        console.error('Erreur lors de la recherche des guides de visas:', error);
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
            'SELECT DISTINCT continent FROM visa_guides WHERE is_active = true ORDER BY continent'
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