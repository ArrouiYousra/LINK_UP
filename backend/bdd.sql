CREATE TABLE user_ (
    Id_user COUNTER,
    firstname VARCHAR(50) NOT NULL,
    lastname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL,
    role VARCHAR(50) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    bio_pro VARCHAR(200),
    city VARCHAR(50),
    website VARCHAR(255),
    country VARCHAR(50),
    connexion_index INT,
    profile_views INT,
    applies_index INT,
    private_visibility LOGICAL NOT NULL,
    PRIMARY KEY (Id_user),
    UNIQUE (email)
);

CREATE TABLE company (
    Id_company COUNTER,
    name VARCHAR(50) NOT NULL,
    description VARCHAR(255) NOT NULL,
    website VARCHAR(255),
    created_at DATETIME NOT NULL,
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
    PRIMARY KEY (Id_company)
);

CREATE TABLE job_offer (
    Id_job_offer COUNTER,
    title VARCHAR(100) NOT NULL,
    description VARCHAR(255) NOT NULL,
    location VARCHAR(50) NOT NULL,
    contract_type VARCHAR(50) NOT NULL,
    published_at DATETIME NOT NULL,
    salary_min INT,
    salary_max INT,
    salary INT,
    remote VARCHAR(50),
    experience VARCHAR(255),
    industry VARCHAR(255),
    contract_duration VARCHAR(50),
    working_time VARCHAR(255),
    formation_required VARCHAR(255),
    Id_company INT NOT NULL,
    PRIMARY KEY (Id_job_offer),
    FOREIGN KEY (Id_company) REFERENCES company (Id_company)
);

CREATE TABLE message (
    Id_message COUNTER,
    content VARCHAR(255),
    send_at DATETIME NOT NULL,
    id_receiver INT NOT NULL,
    id_sender INT NOT NULL,
    PRIMARY KEY (Id_message),
    FOREIGN KEY (id_receiver) REFERENCES user_ (Id_user),
    FOREIGN KEY (id_sender) REFERENCES user_ (Id_user)
);

CREATE TABLE user_files (
    Id_user_files COUNTER,
    file_type VARCHAR(50),
    file_url VARCHAR(50),
    uploaded_at DATETIME,
    Id_user INT NOT NULL,
    PRIMARY KEY (Id_user_files),
    FOREIGN KEY (Id_user) REFERENCES user_ (Id_user)
);

CREATE TABLE Apply (
    Id_user INT,
    Id_job_offer INT,
    application_date DATETIME NOT NULL,
    status VARCHAR(50) NOT NULL,
    PRIMARY KEY (Id_user, Id_job_offer),
    FOREIGN KEY (Id_user) REFERENCES user_ (Id_user),
    FOREIGN KEY (Id_job_offer) REFERENCES job_offer (Id_job_offer)
);

CREATE TABLE Save (
    Id_user INT,
    Id_job_offer INT,
    saved_at DATETIME,
    PRIMARY KEY (Id_user, Id_job_offer),
    FOREIGN KEY (Id_user) REFERENCES user_ (Id_user),
    FOREIGN KEY (Id_job_offer) REFERENCES job_offer (Id_job_offer)
);