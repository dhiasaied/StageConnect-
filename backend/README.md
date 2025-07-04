# Stage-Connect Backend API

Backend Node.js avec MySQL pour l'application Stage-Connect, une plateforme de gestion de stages et projets PFE.

## 🚀 Fonctionnalités

- **Authentification JWT** avec gestion des rôles (étudiant, entreprise, admin)
- **Gestion des stages** : création, modification, candidatures
- **Gestion des projets PFE** : suivi, évaluation, statuts
- **Guides de visas** : informations par pays
- **API RESTful** avec validation des données
- **Sécurité** : rate limiting, CORS, Helmet
- **Base de données MySQL** avec relations complètes
- **Formulaire de contact** : réception et gestion des messages de contact

## 📋 Prérequis

- Node.js (v16 ou supérieur)
- MySQL (v8.0 ou supérieur)
- npm ou yarn

## 🛠️ Installation

1. **Cloner le projet**
```bash
cd backend
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration de la base de données**
   - Créer une base de données MySQL
   - Exécuter le script SQL : `database/schema.sql`

4. **Configuration des variables d'environnement**
```bash
cp config.env.example .env
```

Modifier le fichier `.env` avec vos paramètres :
```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=stage_connect_db
DB_PORT=3306

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=votre_secret_jwt_tres_securise
JWT_EXPIRES_IN=24h

# CORS Configuration
CORS_ORIGIN=http://localhost:4200
```

5. **Démarrer le serveur**
```bash
# Mode développement
npm run dev

# Mode production
npm start
```

## 📚 Structure de l'API

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/profile` - Profil utilisateur
- `PUT /api/auth/profile` - Mise à jour profil
- `PUT /api/auth/change-password` - Changement mot de passe

### Stages
- `GET /api/internships` - Liste des stages
- `GET /api/internships/:id` - Détails d'un stage
- `POST /api/internships` - Créer un stage (entreprise)
- `PUT /api/internships/:id` - Modifier un stage
- `DELETE /api/internships/:id` - Supprimer un stage
- `POST /api/internships/:id/apply` - Postuler à un stage
- `GET /api/internships/applications/my` - Mes candidatures

### Projets PFE
- `GET /api/pfe` - Liste des projets PFE
- `GET /api/pfe/:id` - Détails d'un projet
- `POST /api/pfe` - Créer un projet (étudiant)
- `PUT /api/pfe/:id` - Modifier un projet
- `DELETE /api/pfe/:id` - Supprimer un projet
- `GET /api/pfe/my/projects` - Mes projets PFE
- `PUT /api/pfe/:id/status` - Mettre à jour le statut (admin)

### Guides de Visas
- `GET /api/visas` - Liste des guides
- `GET /api/visas/search` - Rechercher des guides
- `GET /api/visas/continents` - Liste des continents
- `GET /api/visas/:id` - Détails d'un guide
- `POST /api/visas` - Créer un guide (admin)
- `PUT /api/visas/:id` - Modifier un guide (admin)
- `DELETE /api/visas/:id` - Supprimer un guide (admin)

### Contacts
- `GET /api/contacts` - Liste des messages de contact (admin)
- `GET /api/contacts/:id` - Détail d'un message de contact (admin)
- `POST /api/contacts` - Envoyer un message de contact (public)
- `PUT /api/contacts/:id` - Mettre à jour un message de contact (admin)
- `DELETE /api/contacts/:id` - Supprimer un message de contact (admin)

## 🔐 Authentification

L'API utilise JWT pour l'authentification. Incluez le token dans le header :
```
Authorization: Bearer <votre_token_jwt>
```

### Rôles utilisateurs
- **student** : Étudiants (peuvent postuler aux stages, créer des PFE)
- **company** : Entreprises (peuvent créer des stages)
- **admin** : Administrateurs (accès complet)

## 📊 Base de données

### Tables principales
- `users` - Utilisateurs du système
- `student_profiles` - Profils étudiants
- `companies` - Profils entreprises
- `internships` - Offres de stages
- `applications` - Candidatures aux stages
- `pfe_projects` - Projets PFE
- `visa_guides` - Guides de visas
- `notifications` - Notifications utilisateurs
- `presentations` - Présentations
- `favorites` - Favoris utilisateurs
- `messages` - Messages entre utilisateurs
- `contacts` - Messages envoyés via le formulaire de contact

## 🛡️ Sécurité

- **Rate Limiting** : 100 requêtes par IP par 15 minutes
- **CORS** : Configuration sécurisée
- **Helmet** : Headers de sécurité
- **Validation** : Validation des données avec express-validator
- **Hachage** : Mots de passe hachés avec bcrypt
- **JWT** : Tokens sécurisés avec expiration

## 🧪 Tests

```bash
npm test
```

## 📝 Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|---------|
| `DB_HOST` | Hôte MySQL | localhost |
| `DB_USER` | Utilisateur MySQL | root |
| `DB_PASSWORD` | Mot de passe MySQL | - |
| `DB_NAME` | Nom de la base de données | stage_connect_db |
| `DB_PORT` | Port MySQL | 3306 |
| `PORT` | Port du serveur | 3000 |
| `NODE_ENV` | Environnement | development |
| `JWT_SECRET` | Secret JWT | - |
| `JWT_EXPIRES_IN` | Expiration JWT | 24h |
| `CORS_ORIGIN` | Origine CORS | http://localhost:4200 |

## 🔧 Scripts disponibles

- `npm start` - Démarrer en mode production
- `npm run dev` - Démarrer en mode développement avec nodemon
- `npm test` - Lancer les tests

## 📞 Support

Pour toute question ou problème, veuillez créer une issue sur le repository.

## 📄 Licence

MIT License 