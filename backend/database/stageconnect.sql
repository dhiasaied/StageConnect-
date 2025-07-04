-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : ven. 04 juil. 2025 à 04:56
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `stageconnect`
--

-- --------------------------------------------------------

--
-- Structure de la table `admin_profiles`
--

CREATE TABLE `admin_profiles` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `admin_level` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `admin_profiles`
--

INSERT INTO `admin_profiles` (`id`, `user_id`, `admin_level`, `created_at`) VALUES
(1, 4, 'super', '2025-07-04 01:38:19'),
(2, 3, 'moderator', '2025-07-04 01:38:19'),
(3, 5, 'manager', '2025-07-04 01:38:19'),
(4, 2, 'admin', '2025-07-04 01:38:19'),
(5, 1, 'support', '2025-07-04 01:38:19');

-- --------------------------------------------------------

--
-- Structure de la table `contacts`
--

CREATE TABLE `contacts` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `contacts`
--

INSERT INTO `contacts` (`id`, `name`, `email`, `subject`, `message`, `created_at`) VALUES
(1, 'Alice Dupont', 'alice.dupont@email.com', 'Demande de stage', 'Bonjour, je souhaite avoir plus d\'informations sur les stages disponibles.', '2025-07-04 02:56:21'),
(2, 'Mohamed Ben Ali', 'mohamed.benali@email.com', 'Problème de connexion', 'Je n\'arrive pas à me connecter à mon compte, pouvez-vous m\'aider ?', '2025-07-04 02:56:21'),
(3, 'Sophie Martin', 'sophie.martin@email.com', 'Suggestion', 'Je propose d\'ajouter une fonctionnalité de chat en direct.', '2025-07-04 02:56:21'),
(4, 'Karim Haddad', 'karim.haddad@email.com', 'Erreur sur le site', 'J\'ai remarqué une erreur sur la page d\'inscription.', '2025-07-04 02:56:21'),
(5, 'Leila Mansouri', 'leila.mansouri@email.com', 'Demande d\'information', 'Pouvez-vous me donner plus de détails sur les PFE proposés ?', '2025-07-04 02:56:21'),
(6, 'Yassine Trabelsi', 'yassine.trabelsi@email.com', 'Contact entreprise', 'Je représente une entreprise et souhaite publier une offre de stage.', '2025-07-04 02:56:21');

-- --------------------------------------------------------

--
-- Structure de la table `internships`
--

CREATE TABLE `internships` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `salary_range` varchar(50) DEFAULT NULL,
  `company_name` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `industry` varchar(100) DEFAULT NULL,
  `duration` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `internships`
--

INSERT INTO `internships` (`id`, `title`, `description`, `is_active`, `salary_range`, `company_name`, `location`, `industry`, `duration`) VALUES
(1, 'Web Developer Intern', 'Work on web projects', 1, '1000-1500', 'TechCorp', 'Paris', 'Web Development', '6'),
(2, 'Mobile Developer Intern', 'Develop mobile apps in Flutter.', 1, '800-1200', 'AppMakers', 'Berlin', 'Mobile Development', '3'),
(3, 'Data Analyst Intern', 'Work on data reports and dashboards.', 0, '900-1300', 'DataInsights', 'London', 'Data Analysis', '6'),
(4, 'UI/UX Intern', 'Assist in UI/UX design.', 1, '1000-1500', 'Designify', 'Madrid', 'UI/UX Design', '4'),
(5, 'QA Tester Intern', 'Perform software testing.', 1, '700-1100', 'QualitySoft', 'Rome', 'Quality Assurance', '3');

-- --------------------------------------------------------

--
-- Structure de la table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `type` enum('info','success','warning','error') DEFAULT NULL,
  `message` text DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `type`, `message`, `is_read`, `created_at`) VALUES
(1, 1, 'info', 'Welcome to Stage-Connect!', 0, '2025-07-04 01:38:19'),
(2, 1, 'success', 'You have been accepted for an internship!', 0, '2025-07-04 01:38:19'),
(3, 2, 'info', 'New internship opportunity posted.', 1, '2025-07-04 01:38:19'),
(4, 3, 'warning', 'Update your profile to apply.', 0, '2025-07-04 01:38:19'),
(5, 4, 'error', 'Your submission failed.', 1, '2025-07-04 01:38:19');

-- --------------------------------------------------------

--
-- Structure de la table `pfe_projects`
--

CREATE TABLE `pfe_projects` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `status` enum('planning','in_progress','completed','defended') DEFAULT NULL,
  `grade` float DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `pfe_projects`
--

INSERT INTO `pfe_projects` (`id`, `title`, `status`, `grade`) VALUES
(1, 'AI Research', 'completed', 100),
(2, 'Machine Learning for Finance', 'completed', 100),
(3, 'Blockchain-based Voting System', 'completed', 16.5),
(4, 'E-commerce Recommendation Engine', 'defended', 17.2),
(5, 'IoT Smart Home', 'in_progress', 50),
(6, 'Real-Time Traffic Monitoring System', 'planning', 20);

-- --------------------------------------------------------

--
-- Structure de la table `presentations`
--

CREATE TABLE `presentations` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `file_url` varchar(255) DEFAULT NULL,
  `thumbnail_url` varchar(255) DEFAULT NULL,
  `is_public` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `presentations`
--

INSERT INTO `presentations` (`id`, `title`, `description`, `category`, `file_url`, `thumbnail_url`, `is_public`, `created_at`, `updated_at`) VALUES
(1, 'Final Defense', 'Présentation finale', 'PFE', 'assets/presentations/final-defense.pptx', 'assets/presentations/final-defense-thumb.jpg', 1, '2025-07-04 01:38:19', '2025-07-04 01:38:19'),
(2, 'PFE Kickoff', 'Début du PFE', 'PFE', 'assets/presentations/kickoff.pdf', 'assets/presentations/kickoff-thumb.jpg', 1, '2025-07-04 01:38:19', '2025-07-04 01:38:19'),
(3, 'Midterm Review', 'Revue de mi-parcours', 'Stage', 'assets/presentations/midterm.pdf', 'assets/presentations/midterm-thumb.jpg', 0, '2025-07-04 01:38:19', '2025-07-04 01:38:19'),
(4, 'Internship Report', 'Rapport de stage', 'Stage', 'assets/presentations/internship.pdf', 'assets/presentations/internship-thumb.jpg', 1, '2025-07-04 01:38:19', '2025-07-04 01:38:19'),
(5, 'Visa Application Guide', 'Guide pour la demande de visa', 'Guide', 'assets/presentations/visa_guide.pdf', 'assets/presentations/visa_guide-thumb.jpg', 1, '2025-07-04 01:38:19', '2025-07-04 01:38:19');

-- --------------------------------------------------------

--
-- Structure de la table `student_profiles`
--

CREATE TABLE `student_profiles` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `current_year` int(11) DEFAULT NULL,
  `gpa` float DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `student_profiles`
--

INSERT INTO `student_profiles` (`id`, `user_id`, `current_year`, `gpa`) VALUES
(1, 1, 3, 3.5),
(2, 2, 2, 3.8),
(3, 5, 1, 3.2),
(4, 1, 3, 3.5),
(5, 2, 4, 3);

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('student','admin','company') DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `email`, `password`, `role`, `is_active`) VALUES
(1, 'John', 'Doe', 'john.doe@example.com', 'hashedpassword', 'student', 1),
(2, 'Alice', 'Smith', 'alice.smith@example.com', 'hashedpwd1', 'student', 1),
(3, 'Bob', 'Johnson', 'bob.johnson@example.com', 'hashedpwd2', 'company', 1),
(4, 'Charlie', 'Lee', 'charlie.lee@example.com', 'hashedpwd3', 'admin', 1),
(5, 'Diana', 'Brown', 'diana.brown@example.com', 'hashedpwd4', 'student', 0);

-- --------------------------------------------------------

--
-- Structure de la table `user_notification_settings`
--

CREATE TABLE `user_notification_settings` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `email_notifications` tinyint(1) DEFAULT 1,
  `push_notifications` tinyint(1) DEFAULT 1,
  `internship_alerts` tinyint(1) DEFAULT 1,
  `pfe_updates` tinyint(1) DEFAULT 1,
  `newsletter` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `user_notification_settings`
--

INSERT INTO `user_notification_settings` (`id`, `user_id`, `email_notifications`, `push_notifications`, `internship_alerts`, `pfe_updates`, `newsletter`) VALUES
(1, 1, 1, 1, 1, 1, 0),
(2, 2, 1, 0, 1, 1, 1),
(3, 3, 0, 1, 0, 1, 1),
(4, 4, 1, 1, 1, 1, 1),
(5, 5, 0, 0, 1, 0, 0);

-- --------------------------------------------------------

--
-- Structure de la table `user_privacy_settings`
--

CREATE TABLE `user_privacy_settings` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `profile_visibility` enum('public','private','friends') DEFAULT 'public',
  `show_email` tinyint(1) DEFAULT 0,
  `show_phone` tinyint(1) DEFAULT 0,
  `show_birth_date` tinyint(1) DEFAULT 0,
  `allow_messages` tinyint(1) DEFAULT 1,
  `allow_profile_view` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `user_privacy_settings`
--

INSERT INTO `user_privacy_settings` (`id`, `user_id`, `profile_visibility`, `show_email`, `show_phone`, `show_birth_date`, `allow_messages`, `allow_profile_view`) VALUES
(1, 1, 'public', 0, 0, 0, 1, 1),
(2, 2, 'private', 1, 0, 1, 0, 1),
(3, 3, 'friends', 1, 1, 0, 1, 1),
(4, 4, 'private', 0, 0, 0, 0, 0),
(5, 5, 'public', 1, 1, 1, 1, 1);

-- --------------------------------------------------------

--
-- Structure de la table `visas`
--

CREATE TABLE `visas` (
  `id` int(11) NOT NULL,
  `country` varchar(100) NOT NULL,
  `passport_requirement` text DEFAULT NULL,
  `visa_type` varchar(100) DEFAULT NULL,
  `duration` varchar(100) DEFAULT NULL,
  `entry_requirements` text DEFAULT NULL,
  `documents_required` text DEFAULT NULL,
  `additional_info` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `visas`
--

INSERT INTO `visas` (`id`, `country`, `passport_requirement`, `visa_type`, `duration`, `entry_requirements`, `documents_required`, `additional_info`) VALUES
(1, 'France', 'Passeport valide au moins 6 mois après la date de retour.', 'Visa Schengen', '90 jours', 'Entrée unique ou multiple selon le visa.', 'Lettre d\'invitation, assurance voyage, justificatif de ressources, réservation d\'hôtel', 'Le traitement peut prendre jusqu\'à 15 jours ouvrables.'),
(2, 'Canada', 'Passeport valide pendant toute la durée du séjour.', 'Visa de visiteur', '6 mois', 'Preuve de fonds, lettre d\'invitation, billet de retour.', 'Formulaire IMM5257, photo d\'identité, frais de traitement', 'Certains demandeurs peuvent avoir besoin de fournir des données biométriques.'),
(3, 'Espagne', 'Passeport valide au moins 6 mois après la date d\'entrée.', 'Visa Schengen', '90 jours', 'Entrée unique ou multiple selon les besoins.', 'Lettre d\'invitation, assurance voyage, preuve de moyens financiers.', 'Les demandes doivent être faites au moins 15 jours avant le départ.'),
(4, 'Mexique', 'Passeport valide pendant toute la durée du séjour.', 'Visa de tourisme', '180 jours', 'Billet aller-retour, preuve d\'hébergement.', 'Formulaire de demande, photo récente, justificatif de ressources.', 'Les ressortissants de certains pays sont exemptés de visa pour des séjours de moins de 180 jours.'),
(5, 'Thaïlande', 'Passeport valide au moins 6 mois à partir de la date d\'entrée.', 'Visa touristique', '60 jours (renouvelable 30 jours supplémentaires)', 'Billet de retour, preuve de fonds suffisants.', 'Formulaire de demande, photo, frais de visa.', 'Possibilité de prolongation sur place auprès du bureau de l\'immigration.'),
(6, 'États-Unis', 'Passeport valide au moins 6 mois après la date prévue de départ.', 'Visa B-2 (tourisme)', '6 mois', 'Entretien à l\'ambassade, preuve de retour au pays d\'origine.', 'Formulaire DS-160, confirmation de rendez-vous, preuve de ressources.', 'Le processus de demande peut inclure une prise d\'empreintes et un entretien consulaire.');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `admin_profiles`
--
ALTER TABLE `admin_profiles`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `internships`
--
ALTER TABLE `internships`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `pfe_projects`
--
ALTER TABLE `pfe_projects`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `presentations`
--
ALTER TABLE `presentations`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `student_profiles`
--
ALTER TABLE `student_profiles`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Index pour la table `user_notification_settings`
--
ALTER TABLE `user_notification_settings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `user_privacy_settings`
--
ALTER TABLE `user_privacy_settings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `visas`
--
ALTER TABLE `visas`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `admin_profiles`
--
ALTER TABLE `admin_profiles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `internships`
--
ALTER TABLE `internships`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `pfe_projects`
--
ALTER TABLE `pfe_projects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `presentations`
--
ALTER TABLE `presentations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `student_profiles`
--
ALTER TABLE `student_profiles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `user_notification_settings`
--
ALTER TABLE `user_notification_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `user_privacy_settings`
--
ALTER TABLE `user_privacy_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `visas`
--
ALTER TABLE `visas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `admin_profiles`
--
ALTER TABLE `admin_profiles`
  ADD CONSTRAINT `admin_profiles_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
