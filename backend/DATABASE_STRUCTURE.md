# Structure de la Base de Données Stage-Connect

## Vue d'ensemble

La base de données Stage-Connect est conçue pour gérer une plateforme de mise en relation entre étudiants, entreprises et administrateurs. Toutes les entités sont liées via la clé étrangère `user_id` qui référence la table `users`.

## Tables Principales

### 1. Table `users` (Utilisateurs)
Table centrale qui contient les informations de base de tous les utilisateurs.

```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    nationality VARCHAR(100),
    profile_picture VARCHAR(255),
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    role ENUM('student', 'admin', 'company') DEFAULT 'student',
    reset_token VARCHAR(255),
    reset_token_expiry TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Relations :**
- `student_profiles.user_id` → `users.id`
- `companies.user_id` → `users.id`
- `notifications.user_id` → `users.id`
- `presentations.user_id` → `users.id`
- `favorites.user_id` → `users.id`
- `messages.sender_id` → `users.id`
- `messages.receiver_id` → `users.id`
- `applications.student_id` → `users.id`
- `pfe_projects.student_id` → `users.id`

### 2. Table `student_profiles` (Profils Étudiants)
Contient les informations spécifiques aux étudiants.

```sql
CREATE TABLE student_profiles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    university VARCHAR(255),
    field_of_study VARCHAR(255),
    current_year INT,
    gpa DECIMAL(3,2),
    skills TEXT,
    languages TEXT,
    resume_url VARCHAR(255),
    linkedin_url VARCHAR(255),
    github_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 3. Table `companies` (Entreprises)
Contient les informations spécifiques aux entreprises.

```sql
CREATE TABLE companies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    industry VARCHAR(255),
    company_size ENUM('startup', 'small', 'medium', 'large') DEFAULT 'small',
    website VARCHAR(255),
    description TEXT,
    logo_url VARCHAR(255),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**Relations :**
- `internships.company_id` → `companies.id`

### 4. Table `internships` (Stages)
Contient les offres de stages publiées par les entreprises.

```sql
CREATE TABLE internships (
    id INT PRIMARY KEY AUTO_INCREMENT,
    company_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT,
    duration VARCHAR(100),
    location VARCHAR(255),
    salary_range VARCHAR(100),
    is_remote BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    application_deadline DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);
```

**Relations :**
- `applications.internship_id` → `internships.id`

### 5. Table `applications` (Candidatures)
Gère les candidatures des étudiants aux stages.

```sql
CREATE TABLE applications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    internship_id INT NOT NULL,
    student_id INT NOT NULL,
    status ENUM('pending', 'reviewed', 'accepted', 'rejected', 'interviewed') DEFAULT 'pending',
    cover_letter TEXT,
    resume_url VARCHAR(255),
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP NULL,
    notes TEXT,
    FOREIGN KEY (internship_id) REFERENCES internships(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 6. Table `pfe_projects` (Projets PFE)
Gère les projets de fin d'études des étudiants.

```sql
CREATE TABLE pfe_projects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    supervisor VARCHAR(255),
    company_partner VARCHAR(255),
    start_date DATE,
    end_date DATE,
    status ENUM('planning', 'in_progress', 'completed', 'defended') DEFAULT 'planning',
    grade DECIMAL(4,2),
    report_url VARCHAR(255),
    presentation_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 7. Table `notifications` (Notifications)
Gère les notifications système pour les utilisateurs.

```sql
CREATE TABLE notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('info', 'success', 'warning', 'error') DEFAULT 'info',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 8. Table `presentations` (Présentations)
Gère les présentations partagées par les utilisateurs.

```sql
CREATE TABLE presentations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    file_url VARCHAR(255),
    thumbnail_url VARCHAR(255),
    is_public BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 9. Table `visa_guides` (Guides de Visas)
Contient les guides de visas par pays (pas de relation user_id car contenu statique).

```sql
CREATE TABLE visa_guides (
    id INT PRIMARY KEY AUTO_INCREMENT,
    country VARCHAR(100) NOT NULL,
    flag_url VARCHAR(255),
    continent VARCHAR(50),
    summary TEXT,
    passport_requirement TEXT,
    visa_type VARCHAR(100),
    duration VARCHAR(100),
    entry_requirements TEXT,
    documents_required TEXT,
    additional_info TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 10. Tables de Paramètres

#### `user_notification_settings`
Gère les préférences de notification des utilisateurs.

```sql
CREATE TABLE user_notification_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    email_notifications BOOLEAN DEFAULT TRUE,
    push_notifications BOOLEAN DEFAULT TRUE,
    internship_alerts BOOLEAN DEFAULT TRUE,
    pfe_updates BOOLEAN DEFAULT TRUE,
    newsletter BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

#### `user_privacy_settings`
Gère les paramètres de confidentialité des utilisateurs.

```sql
CREATE TABLE user_privacy_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    profile_visibility ENUM('public', 'private', 'friends') DEFAULT 'public',
    show_email BOOLEAN DEFAULT FALSE,
    show_phone BOOLEAN DEFAULT FALSE,
    show_birth_date BOOLEAN DEFAULT FALSE,
    allow_messages BOOLEAN DEFAULT TRUE,
    allow_profile_view BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 11. Tables Utilitaires

#### `favorites` (Favoris)
Permet aux utilisateurs de marquer des éléments comme favoris.

```sql
CREATE TABLE favorites (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    item_type ENUM('internship', 'pfe_project', 'presentation') NOT NULL,
    item_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_favorite (user_id, item_type, item_id)
);
```

#### `messages` (Messages)
Gère les messages privés entre utilisateurs.

```sql
CREATE TABLE messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## Diagramme des Relations

```
users (1) ←→ (1) student_profiles
users (1) ←→ (1) companies
users (1) ←→ (1) user_notification_settings
users (1) ←→ (1) user_privacy_settings
users (1) ←→ (N) notifications
users (1) ←→ (N) presentations
users (1) ←→ (N) favorites
users (1) ←→ (N) messages (sender)
users (1) ←→ (N) messages (receiver)
users (1) ←→ (N) applications
users (1) ←→ (N) pfe_projects

companies (1) ←→ (N) internships
internships (1) ←→ (N) applications
```

## Index et Optimisations

### Index Principaux
- `idx_users_email` sur `users(email)`
- `idx_users_reset_token` sur `users(reset_token)`
- `idx_student_profiles_user_id` sur `student_profiles(user_id)`
- `idx_companies_user_id` sur `companies(user_id)`
- `idx_internships_company_id` sur `internships(company_id)`
- `idx_applications_student_id` sur `applications(student_id)`
- `idx_applications_internship_id` sur `applications(internship_id)`
- `idx_notifications_user_id` sur `notifications(user_id)`
- `idx_presentations_user_id` sur `presentations(user_id)`

### Vues Utiles
- `active_internships` : Stages actifs avec informations entreprise
- `student_profiles_public` : Profils étudiants publics
- `user_notifications_count` : Compteurs de notifications par utilisateur

### Procédures Stockées
- `GetUserDashboardData(user_id)` : Statistiques utilisateur
- `CleanupExpiredTokens()` : Nettoyage des tokens expirés

## Contraintes d'Intégrité

### Contraintes de Vérification
- Rôles utilisateur : `student`, `admin`, `company`
- Format email valide
- Année d'études : 1-10
- GPA : 0-4
- Taille entreprise : `startup`, `small`, `medium`, `large`
- Statut candidature : `pending`, `reviewed`, `accepted`, `rejected`, `interviewed`
- Statut PFE : `planning`, `in_progress`, `completed`, `defended`
- Type notification : `info`, `success`, `warning`, `error`
- Type favori : `internship`, `pfe_project`, `presentation`

## Sécurité et Performance

### Sécurité
- Mots de passe hashés avec bcrypt (12 rounds)
- Tokens JWT pour l'authentification
- Tokens de réinitialisation avec expiration
- Validation des données avec express-validator
- Contraintes de clés étrangères avec CASCADE

### Performance
- Index sur toutes les clés étrangères
- Index sur les colonnes fréquemment recherchées
- Pagination sur toutes les listes
- Vues pour les requêtes complexes
- Procédures stockées pour les opérations fréquentes

## Migration et Maintenance

### Script de Mise à Jour
Le fichier `update_schema.sql` contient toutes les modifications nécessaires pour mettre à jour une base de données existante.

### Commandes Utiles
```sql
-- Vérifier l'intégrité des relations
SELECT COUNT(*) FROM users u 
LEFT JOIN student_profiles sp ON u.id = sp.user_id 
WHERE u.role = 'student' AND sp.id IS NULL;

-- Nettoyer les tokens expirés
CALL CleanupExpiredTokens();

-- Statistiques utilisateur
CALL GetUserDashboardData(1);
```

## API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/profile` - Profil utilisateur
- `PUT /api/auth/profile` - Mise à jour profil
- `PUT /api/auth/change-password` - Changement mot de passe

### Réinitialisation de Mot de Passe
- `POST /api/password-reset/request` - Demande de réinitialisation
- `GET /api/password-reset/verify/:token` - Vérification token
- `POST /api/password-reset/reset` - Réinitialisation
- `PUT /api/password-reset/change` - Changement (utilisateur connecté)

### Notifications
- `GET /api/notifications` - Liste notifications
- `PUT /api/notifications/:id/read` - Marquer comme lue
- `PUT /api/notifications/read-all` - Marquer toutes comme lues
- `DELETE /api/notifications/:id` - Supprimer notification
- `POST /api/notifications` - Créer (admin)

### Présentations
- `GET /api/presentations` - Liste présentations publiques
- `GET /api/presentations/:id` - Détail présentation
- `GET /api/presentations/user/my` - Mes présentations
- `POST /api/presentations` - Créer présentation
- `PUT /api/presentations/:id` - Mettre à jour
- `DELETE /api/presentations/:id` - Supprimer

### Profils Étudiants
- `GET /api/student-profiles/my` - Mon profil (étudiant)
- `PUT /api/student-profiles/my` - Mettre à jour (étudiant)
- `GET /api/student-profiles` - Liste profils (admin/entreprise)
- `GET /api/student-profiles/search` - Recherche (admin/entreprise)
- `GET /api/student-profiles/:id` - Détail profil (admin/entreprise)

### Paramètres
- `GET /api/settings` - Mes paramètres
- `PUT /api/settings/basic` - Paramètres de base
- `PUT /api/settings/notifications` - Paramètres notifications
- `PUT /api/settings/privacy` - Paramètres confidentialité
- `POST /api/settings/deactivate` - Désactiver compte
- `GET /api/settings/export` - Exporter données

Cette structure garantit une cohérence parfaite des données avec des relations bien définies via la clé étrangère `user_id` dans toutes les entités. 