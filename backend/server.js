const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const { testConnection } = require('./config/database');

// Import des routes
const authRoutes = require('./routes/auth');
const internshipRoutes = require('./routes/internships');
const pfeRoutes = require('./routes/pfe');
const visaRoutes = require('./routes/visas');
const notificationRoutes = require('./routes/notifications');
const presentationRoutes = require('./routes/presentations');
const studentProfileRoutes = require('./routes/student-profiles');
const settingsRoutes = require('./routes/settings');
const passwordResetRoutes = require('./routes/password-reset');
const userNotificationSettingsRoutes = require('./routes/user-notification-settings');
const userPrivacySettingsRoutes = require('./routes/user-privacy-settings');
const contactRoutes = require('./routes/contacts');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration de la limite de taux
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limite chaque IP à 100 requêtes par fenêtre
    message: {
        success: false,
        message: 'Trop de requêtes depuis cette IP, veuillez réessayer plus tard.'
    }
});

// Middlewares de sécurité
app.use(helmet());
app.use(limiter);

// Configuration CORS
const corsOptions = {
    origin: process.env.CORS_ORIGIN || 'http://localhost:4200',
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Middleware pour parser le JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware de logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Routes de base
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'API Stage-Connect',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            internships: '/api/internships',
            pfe: '/api/pfe',
            visas: '/api/visas',
            notifications: '/api/notifications',
            presentations: '/api/presentations',
            studentProfiles: '/api/student-profiles',
            settings: '/api/settings',
            passwordReset: '/api/password-reset',
            contacts: '/api/contacts'
        }
    });
});

// Routes API
app.use('/api/auth', authRoutes);
app.use('/api/internships', internshipRoutes);
app.use('/api/pfe', pfeRoutes);
app.use('/api/visas', visaRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/presentations', presentationRoutes);
app.use('/api/student-profiles', studentProfileRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/password-reset', passwordResetRoutes);
app.use('/api/user-notification-settings', userNotificationSettingsRoutes);
app.use('/api/user-privacy-settings', userPrivacySettingsRoutes);
app.use('/api/contacts', contactRoutes);

// Middleware de gestion d'erreurs
app.use((err, req, res, next) => {
    console.error('Erreur serveur:', err);
    
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            success: false,
            message: 'Données JSON invalides'
        });
    }
    
    res.status(500).json({
        success: false,
        message: 'Erreur serveur interne'
    });
});

// Middleware pour les routes non trouvées
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route non trouvée'
    });
});

// Démarrage du serveur
const startServer = async () => {
    try {
        // Tester la connexion à la base de données
        await testConnection();
        
        app.listen(PORT, () => {
            console.log(`🚀 Serveur démarré sur le port ${PORT}`);
            console.log(`📊 Mode: ${process.env.NODE_ENV || 'development'}`);
            console.log(`🌐 URL: http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('❌ Erreur lors du démarrage du serveur:', error);
        process.exit(1);
    }
};

startServer();

module.exports = app; 