CREATE TABLE user_(
   Id_user COUNTER,
   firstname VARCHAR(50) NOT NULL,
   lastname VARCHAR(50) NOT NULL,
   email VARCHAR(50) NOT NULL,
   password VARCHAR(50) NOT NULL,
   created_at DATETIME NOT NULL,
   gender VARCHAR(50),
   role VARCHAR(50) NOT NULL,
   brith_date DATE NOT NULL,
   phone VARCHAR(20) NOT NULL,
   PRIMARY KEY(Id_user),
   UNIQUE(email)
);

CREATE TABLE company(
   Id_company COUNTER,
   name VARCHAR(50) NOT NULL,
   description VARCHAR(50) NOT NULL,
   website VARCHAR(50),
   created_at DATETIME NOT NULL,
   PRIMARY KEY(Id_company)
);

CREATE TABLE job_offer(
   Id_job_offer COUNTER,
   title VARCHAR(50) NOT NULL,
   description VARCHAR(50) NOT NULL,
   location VARCHAR(50) NOT NULL,
   contract_type VARCHAR(50) NOT NULL,
   published_at DATETIME NOT NULL,
   Id_company INT NOT NULL,
   PRIMARY KEY(Id_job_offer),
   FOREIGN KEY(Id_company) REFERENCES company(Id_company)
);

CREATE TABLE message(
   Id_message COUNTER,
   content VARCHAR(50),
   send_at DATETIME NOT NULL,
   id_receiver INT NOT NULL,
   id_sender INT NOT NULL,
   PRIMARY KEY(Id_message),
   FOREIGN KEY(id_receiver) REFERENCES user_(Id_user),
   FOREIGN KEY(id_sender) REFERENCES user_(Id_user)
);

CREATE TABLE filter_(
   Id_filter COUNTER,
   filter_name VARCHAR(50) NOT NULL,
   PRIMARY KEY(Id_filter),
   UNIQUE(filter_name)
);

CREATE TABLE Apply(
   Id_user INT,
   Id_job_offer INT,
   application_date DATETIME NOT NULL,
   status VARCHAR(50) NOT NULL,
   PRIMARY KEY(Id_user, Id_job_offer),
   FOREIGN KEY(Id_user) REFERENCES user_(Id_user),
   FOREIGN KEY(Id_job_offer) REFERENCES job_offer(Id_job_offer)
);

CREATE TABLE Match_(
   Id_job_offer INT,
   Id_filter INT,
   PRIMARY KEY(Id_job_offer, Id_filter),
   FOREIGN KEY(Id_job_offer) REFERENCES job_offer(Id_job_offer),
   FOREIGN KEY(Id_filter) REFERENCES filter_(Id_filter)
);