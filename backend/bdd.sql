-- TABLE UTILISATEUR
CREATE TABLE user_ (
<<<<<<< HEAD
   id_user SERIAL PRIMARY KEY,
   firstname VARCHAR(50) NOT NULL,
   lastname VARCHAR(50) NOT NULL,
   email VARCHAR(100) NOT NULL UNIQUE,
   password VARCHAR(255) NOT NULL,
   created_at TIMESTAMP NOT NULL DEFAULT NOW(),
   role VARCHAR(50) NOT NULL,
   phone VARCHAR(20) NOT NULL,
   bio_pro VARCHAR(200),
   city VARCHAR(50),
   website VARCHAR(255),
   country VARCHAR(50),
   connexion_index INT,
   profile_views INT,
   applies_index INT,
   private_visibility BOOLEAN
=======
    id_user SERIAL PRIMARY KEY,
    firstname VARCHAR(50) NOT NULL,
    lastname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    role VARCHAR(50) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    bio_pro VARCHAR(200),
    city VARCHAR(50),
    website VARCHAR(255),
    country VARCHAR(50),
    connexion_index INT,
    profile_views INT,
    applies_index INT,
    private_visibility BOOLEAN NOT NULL,
    -- NOUVELLES COLONNES AJOUTÉES
    description TEXT,                    -- Description détaillée
    skills TEXT[],                       -- Compétences (array)
    job_title VARCHAR(100),              -- Titre du poste
    experience_level VARCHAR(20),        -- Niveau d'expérience
    availability BOOLEAN DEFAULT false,  -- Disponibilité
    portfolio_link VARCHAR(255),         -- Lien portfolio
    linkedin_link VARCHAR(255)           -- Lien LinkedIn
>>>>>>> main
);

-- TABLE ENTREPRISE
CREATE TABLE company (
<<<<<<< HEAD
   id_company SERIAL PRIMARY KEY,
   name VARCHAR(50) NOT NULL,
   description VARCHAR(255) NOT NULL,
   website VARCHAR(255),
   created_at TIMESTAMP NOT NULL DEFAULT NOW(),
   password VARCHAR(255),
   industry VARCHAR(100),
   employees_number VARCHAR(50),
   recruiter_firstname VARCHAR(50),
   recruiter_phone VARCHAR(50),
   recruiter_mail VARCHAR(50),
   recruiter_lastname VARCHAR(50),
   city VARCHAR(50),
   zip_code VARCHAR(50),
   country VARCHAR(50)
=======
    id_company SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    description VARCHAR(255) NOT NULL,
    website VARCHAR(255),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    password VARCHAR(255),
    industry VARCHAR(100),
    employees_number VARCHAR(50),
    recruiter_firstname VARCHAR(50),
    recruiter_phone VARCHAR(50),
    recruiter_mail VARCHAR(50),
    recruiter_lastname VARCHAR(50),
    city VARCHAR(50),
    zip_code VARCHAR(50),
    country VARCHAR(50),
    -- NOUVELLE COLONNE AJOUTÉE
    logo VARCHAR(255)                    -- Logo entreprise
>>>>>>> main
);

-- TABLE OFFRES D'EMPLOI
CREATE TABLE job_offer (
   id_job_offer SERIAL PRIMARY KEY,
   title VARCHAR(100) NOT NULL,
   description TEXT NOT NULL,
   location VARCHAR(50) NOT NULL,
   contract_type VARCHAR(50) NOT NULL,
   published_at TIMESTAMP NOT NULL DEFAULT NOW(),
   salary_min INT,
   salary_max INT,
   salary INT,
   remote VARCHAR(50),
   experience VARCHAR(255),
   industry VARCHAR(255),
   contract_duration VARCHAR(50),
   working_time VARCHAR(255),
   formation_required VARCHAR(255),
   id_company INT NOT NULL REFERENCES company(id_company) ON DELETE CASCADE
);

-- TABLE MESSAGES
CREATE TABLE message (
   id_message SERIAL PRIMARY KEY,
   content TEXT,
   send_at TIMESTAMP NOT NULL DEFAULT NOW(),
   id_receiver INT NOT NULL REFERENCES user_(id_user) ON DELETE CASCADE,
   id_sender INT NOT NULL REFERENCES user_(id_user) ON DELETE CASCADE
);

-- TABLE FICHIERS UTILISATEURS
CREATE TABLE user_files (
   id_user_files SERIAL PRIMARY KEY,
   file_type VARCHAR(50),
   file_url VARCHAR(255),
   uploaded_at TIMESTAMP DEFAULT NOW(),
   id_user INT NOT NULL REFERENCES user_(id_user) ON DELETE CASCADE
);

-- TABLE CANDIDATURES
CREATE TABLE apply (
<<<<<<< HEAD
   id_user INT NOT NULL REFERENCES user_(id_user) ON DELETE CASCADE,
   id_job_offer INT NOT NULL REFERENCES job_offer(id_job_offer) ON DELETE CASCADE,
   application_date TIMESTAMP NOT NULL DEFAULT NOW(),
   status VARCHAR(50) NOT NULL,
   PRIMARY KEY (id_user, id_job_offer)
=======
    id_user INT NOT NULL REFERENCES user_ (id_user) ON DELETE CASCADE,
    id_job_offer INT NOT NULL REFERENCES job_offer (id_job_offer) ON DELETE CASCADE,
    application_date TIMESTAMP NOT NULL DEFAULT NOW(),
    status VARCHAR(50) NOT NULL,
    -- NOUVELLES COLONNES AJOUTÉES
    notes TEXT,                           -- Notes candidature
    interview_date TIMESTAMP,             -- Date d'entretien
    is_archived BOOLEAN DEFAULT FALSE,    -- Candidature archivée
    PRIMARY KEY (id_user, id_job_offer)
>>>>>>> main
);

-- TABLE OFFRES SAUVEGARDÉES
CREATE TABLE save (
<<<<<<< HEAD
   id_user INT NOT NULL REFERENCES user_(id_user) ON DELETE CASCADE,
   id_job_offer INT NOT NULL REFERENCES job_offer(id_job_offer) ON DELETE CASCADE,
   saved_at TIMESTAMP DEFAULT NOW(),
   PRIMARY KEY (id_user, id_job_offer)
);
=======
    id_user INT NOT NULL REFERENCES user_ (id_user) ON DELETE CASCADE,
    id_job_offer INT NOT NULL REFERENCES job_offer (id_job_offer) ON DELETE CASCADE,
    saved_at TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (id_user, id_job_offer)
);

-- ========================================
-- MODIFICATIONS AJOUTÉES EN BASE DE DONNÉES
-- ========================================

-- Colonnes ajoutées à la table user_ :
-- - description TEXT                    -- Description détaillée
-- - skills TEXT[]                       -- Compétences (array)
-- - job_title VARCHAR(100)              -- Titre du poste
-- - experience_level VARCHAR(20)        -- Niveau d'expérience
-- - availability BOOLEAN DEFAULT false  -- Disponibilité
-- - portfolio_link VARCHAR(255)         -- Lien portfolio
-- - linkedin_link VARCHAR(255)          -- Lien LinkedIn

-- Colonnes ajoutées à la table company :
-- - logo VARCHAR(255)                   -- Logo entreprise

-- Colonnes ajoutées à la table apply :
-- - notes TEXT                          -- Notes candidature
-- - interview_date TIMESTAMP            -- Date d'entretien
-- - is_archived BOOLEAN DEFAULT FALSE   -- Candidature archivée
>>>>>>> main
