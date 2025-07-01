# 🚀 Guide de Configuration - Stage-Connect

Ce guide vous accompagne dans la configuration complète du projet Stage-Connect avec le backend Node.js/MySQL et le frontend Angular.

## 📋 Prérequis

- **Node.js** (v16 ou supérieur)
- **MySQL** (v8.0 ou supérieur)
- **npm** ou **yarn**
- **Git**

## 🗄️ Configuration de la Base de Données MySQL

### 1. Installation de MySQL

**Windows :**
- Téléchargez MySQL depuis [mysql.com](https://dev.mysql.com/downloads/mysql/)
- Installez avec MySQL Workbench

**macOS :**
```bash
brew install mysql
brew services start mysql
```

**Linux (Ubuntu/Debian) :**
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

### 2. Configuration MySQL

```bash
# Se connecter à MySQL
mysql -u root -p

# Créer la base de données
CREATE DATABASE stage_connect_db;
USE stage_connect_db;

# Créer un utilisateur dédié (optionnel mais recommandé)
CREATE USER 'stage_connect_user'@'localhost' IDENTIFIED BY 'votre_mot_de_passe';
GRANT ALL PRIVILEGES ON stage_connect_db.* TO 'stage_connect_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Import du Schéma

```bash
# Depuis le dossier backend
mysql -u root -p stage_connect_db < database/schema.sql
```

## 🔧 Configuration du Backend

### 1. Installation des Dépendances

```bash
cd backend
npm install
```

### 2. Configuration des Variables d'Environnement

```bash
# Copier le fichier d'exemple
cp config.env.example .env
```

Modifier le fichier `.env` :

```env
# Database Configuration
DB_HOST=localhost
DB_USER=stage_connect_user
DB_PASSWORD=votre_mot_de_passe
DB_NAME=stage_connect_db
DB_PORT=3306

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=votre_secret_jwt_tres_securise_et_long
JWT_EXPIRES_IN=24h

# CORS Configuration
CORS_ORIGIN=http://localhost:4200

# File Upload Configuration
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
```

### 3. Test de la Connexion

```bash
# Démarrer le serveur en mode développement
npm run dev
```

Vous devriez voir :
```
✅ Connexion à la base de données MySQL réussie
🚀 Serveur démarré sur le port 3000
📊 Mode: development
🌐 URL: http://localhost:3000
```

## 🎨 Configuration du Frontend Angular

### 1. Vérification des Dépendances

Le projet Angular utilise déjà les dépendances nécessaires. Vérifiez que `HttpClientModule` est importé dans `app.module.ts`.

### 2. Configuration de l'Environnement

Le fichier `src/environments/environment.ts` est déjà configuré pour pointer vers `http://localhost:3000/api`.

### 3. Test du Frontend

```bash
# Depuis la racine du projet
ng serve
```

L'application sera disponible sur `http://localhost:4200`.

## 🔐 Test de l'API

### 1. Test de Base

```bash
curl http://localhost:3000
```

Réponse attendue :
```json
{
  "success": true,
  "message": "API Stage-Connect",
  "version": "1.0.0",
  "endpoints": {
    "auth": "/api/auth",
    "internships": "/api/internships",
    "pfe": "/api/pfe",
    "visas": "/api/visas"
  }
}
```

### 2. Test d'Inscription

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123",
    "first_name": "John",
    "last_name": "Doe",
    "role": "student"
  }'
```

### 3. Test de Connexion

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'
```

## 📊 Structure de la Base de Données

### Tables Principales

1. **users** - Utilisateurs du système
2. **student_profiles** - Profils étudiants
3. **companies** - Profils entreprises
4. **internships** - Offres de stages
5. **applications** - Candidatures
6. **pfe_projects** - Projets PFE
7. **visa_guides** - Guides de visas
8. **notifications** - Notifications
9. **presentations** - Présentations
10. **favorites** - Favoris
11. **messages** - Messages

### Relations Clés

- Un utilisateur peut avoir un profil étudiant OU un profil entreprise
- Les stages appartiennent à des entreprises
- Les candidatures lient étudiants et stages
- Les projets PFE appartiennent aux étudiants

## 🔄 Workflow de Développement

### 1. Démarrage Rapide

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
ng serve
```

### 2. Développement

1. **Backend** : Modifiez les contrôleurs dans `backend/controllers/`
2. **Frontend** : Modifiez les composants dans `src/app/`
3. **Base de données** : Modifiez le schéma dans `backend/database/schema.sql`

### 3. Tests

```bash
# Test du backend
cd backend
npm test

# Test du frontend
ng test
```

## 🚀 Déploiement

### Backend (Production)

```bash
cd backend
npm install --production
NODE_ENV=production npm start
```

### Frontend (Production)

```bash
ng build --prod
```

## 🔧 Dépannage

### Problèmes de Connexion MySQL

```bash
# Vérifier que MySQL fonctionne
sudo systemctl status mysql

# Redémarrer MySQL
sudo systemctl restart mysql

# Vérifier les permissions
mysql -u root -p
SHOW GRANTS FOR 'stage_connect_user'@'localhost';
```

### Problèmes de Port

```bash
# Vérifier les ports utilisés
netstat -tulpn | grep :3000
netstat -tulpn | grep :4200

# Tuer un processus sur un port
sudo kill -9 <PID>
```

### Problèmes CORS

Vérifiez que `CORS_ORIGIN` dans `.env` correspond à l'URL de votre frontend.

## 📚 Ressources Utiles

- [Documentation MySQL](https://dev.mysql.com/doc/)
- [Documentation Node.js](https://nodejs.org/docs/)
- [Documentation Angular](https://angular.io/docs)
- [Documentation Express](https://expressjs.com/)

## 🤝 Support

Pour toute question ou problème :
1. Vérifiez les logs du serveur
2. Consultez la documentation
3. Créez une issue sur le repository

---

**🎉 Félicitations !** Votre application Stage-Connect est maintenant configurée et prête à être utilisée. 