-- Script de mise à jour de la base de données Stage-Connect
-- À exécuter sur une base de données existante

USE stage_connect_db;

-- Ajouter les colonnes de réinitialisation de mot de passe à la table users
ALTER TABLE users 
ADD COLUMN reset_token VARCHAR(255) NULL,
ADD COLUMN reset_token_expiry TIMESTAMP NULL;

-- Créer la table des paramètres de notification utilisateur
CREATE TABLE IF NOT EXISTS user_notification_settings (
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

-- Créer la table des paramètres de confidentialité utilisateur
CREATE TABLE IF NOT EXISTS user_privacy_settings (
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

-- Créer des index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_reset_token ON users(reset_token);
CREATE INDEX IF NOT EXISTS idx_student_profiles_user_id ON student_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_companies_user_id ON companies(user_id);
CREATE INDEX IF NOT EXISTS idx_internships_company_id ON internships(company_id);
CREATE INDEX IF NOT EXISTS idx_applications_student_id ON applications(student_id);
CREATE INDEX IF NOT EXISTS idx_applications_internship_id ON applications(internship_id);
CREATE INDEX IF NOT EXISTS idx_pfe_projects_student_id ON pfe_projects(student_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_presentations_user_id ON presentations(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX IF NOT EXISTS idx_user_notification_settings_user_id ON user_notification_settings(user_id);
CREATE INDEX IF NOT EXISTS idx_user_privacy_settings_user_id ON user_privacy_settings(user_id);

-- Ajouter des contraintes de vérification pour améliorer l'intégrité des données
ALTER TABLE users 
ADD CONSTRAINT chk_users_role CHECK (role IN ('student', 'admin', 'company')),
ADD CONSTRAINT chk_users_email CHECK (email REGEXP '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

ALTER TABLE student_profiles 
ADD CONSTRAINT chk_student_profiles_current_year CHECK (current_year >= 1 AND current_year <= 10),
ADD CONSTRAINT chk_student_profiles_gpa CHECK (gpa >= 0 AND gpa <= 4);

ALTER TABLE companies 
ADD CONSTRAINT chk_companies_company_size CHECK (company_size IN ('startup', 'small', 'medium', 'large'));

ALTER TABLE internships 
ADD CONSTRAINT chk_internships_salary_range CHECK (salary_range IS NULL OR salary_range != '');

ALTER TABLE applications 
ADD CONSTRAINT chk_applications_status CHECK (status IN ('pending', 'reviewed', 'accepted', 'rejected', 'interviewed'));

ALTER TABLE pfe_projects 
ADD CONSTRAINT chk_pfe_projects_status CHECK (status IN ('planning', 'in_progress', 'completed', 'defended')),
ADD CONSTRAINT chk_pfe_projects_grade CHECK (grade IS NULL OR (grade >= 0 AND grade <= 20));

ALTER TABLE notifications 
ADD CONSTRAINT chk_notifications_type CHECK (type IN ('info', 'success', 'warning', 'error'));

ALTER TABLE favorites 
ADD CONSTRAINT chk_favorites_item_type CHECK (item_type IN ('internship', 'pfe_project', 'presentation'));

-- Créer des vues utiles pour les requêtes fréquentes
CREATE OR REPLACE VIEW active_internships AS
SELECT i.*, c.company_name, c.industry, c.logo_url, c.company_size
FROM internships i
JOIN companies c ON i.company_id = c.id
WHERE i.is_active = true;

CREATE OR REPLACE VIEW student_profiles_public AS
SELECT sp.*, u.first_name, u.last_name, u.email, u.profile_picture, u.nationality
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.role = 'student' AND u.is_active = true;

CREATE OR REPLACE VIEW user_notifications_count AS
SELECT user_id, 
       COUNT(*) as total_notifications,
       SUM(CASE WHEN is_read = false THEN 1 ELSE 0 END) as unread_notifications
FROM notifications
GROUP BY user_id;

-- Créer des procédures stockées utiles
DELIMITER //

CREATE PROCEDURE GetUserDashboardData(IN user_id INT)
BEGIN
    -- Récupérer les statistiques de l'utilisateur
    SELECT 
        (SELECT COUNT(*) FROM applications WHERE student_id = user_id) as total_applications,
        (SELECT COUNT(*) FROM applications WHERE student_id = user_id AND status = 'accepted') as accepted_applications,
        (SELECT COUNT(*) FROM pfe_projects WHERE student_id = user_id) as total_pfe_projects,
        (SELECT COUNT(*) FROM presentations WHERE user_id = user_id) as total_presentations,
        (SELECT COUNT(*) FROM notifications WHERE user_id = user_id AND is_read = false) as unread_notifications;
END //

CREATE PROCEDURE CleanupExpiredTokens()
BEGIN
    -- Supprimer les tokens de réinitialisation expirés
    UPDATE users 
    SET reset_token = NULL, reset_token_expiry = NULL 
    WHERE reset_token_expiry < NOW();
END //

DELIMITER ;

-- Insérer des données de test supplémentaires si nécessaire
INSERT IGNORE INTO user_notification_settings (user_id, email_notifications, push_notifications, internship_alerts, pfe_updates, newsletter)
SELECT id, true, true, true, true, false FROM users WHERE role = 'student';

INSERT IGNORE INTO user_privacy_settings (user_id, profile_visibility, show_email, show_phone, show_birth_date, allow_messages, allow_profile_view)
SELECT id, 'public', false, false, false, true, true FROM users WHERE role = 'student';

-- Afficher un résumé des modifications
SELECT 'Mise à jour de la base de données terminée' as status;
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_student_profiles FROM student_profiles;
SELECT COUNT(*) as total_companies FROM companies;
SELECT COUNT(*) as total_internships FROM internships;
SELECT COUNT(*) as total_pfe_projects FROM pfe_projects;
SELECT COUNT(*) as total_notifications FROM notifications;
SELECT COUNT(*) as total_presentations FROM presentations; 