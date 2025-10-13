# 🗄️ Configuration de la Base de Données PostgreSQL

## 📋 Prérequis

1. **PostgreSQL installé** sur votre système
2. **Node.js** et **npm** installés
3. **Dépendances** installées avec `npm install`

## 🚀 Étapes de configuration

### 1. **Installer PostgreSQL**

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

**Windows:**
- Télécharger depuis [postgresql.org](https://www.postgresql.org/download/windows/)
- Installer avec l'installateur officiel

**macOS:**
```bash
brew install postgresql
```

### 2. **Créer la base de données**

```bash
# Se connecter à PostgreSQL
sudo -u postgres psql

# Créer la base de données
CREATE DATABASE jobboard;

# Créer un utilisateur (optionnel)
CREATE USER jobuser WITH PASSWORD 'jobpass';
GRANT ALL PRIVILEGES ON DATABASE jobboard TO jobuser;

# Quitter
\q
```

### 3. **Configurer la connexion**

Créer un fichier `.env` dans le dossier `api/` :

```env
DATABASE_URL=postgresql://username:password@localhost:5432/jobboard
PORT=3000
NODE_ENV=development
```

**Exemples de DATABASE_URL :**
- `postgresql://postgres:password@localhost:5432/jobboard`
- `postgresql://jobuser:jobpass@localhost:5432/jobboard`

### 5. **Tester la connexion**

```bash
node test-db.js
```

### 6. **Démarrer l'API**

```bash
npm run dev
```

## 🧪 **Tests des fonctions async avec SQL**

Une fois la base configurée, testez les endpoints :

```bash
# Inscription (userStore.createUser avec SQL)
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","firstname":"Test","lastname":"User"}'

# Connexion (userStore.findByEmail avec SQL)
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Profil utilisateur (userStore.findById avec SQL)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/users/me

# Liste des jobs (jobStore.searchJobs avec SQL)
curl http://localhost:3000/jobs

# Création d'un job (jobStore.createJob avec SQL)
curl -X POST http://localhost:3000/jobs \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Développeur Node.js","description":"Développement APIs","location":"Lyon","contractType":"CDI"}'
```

## 🔍 **Vérification des données**

Connectez-vous à PostgreSQL pour voir les données :

```bash
sudo -u postgres psql -d jobboard

# Voir les utilisateurs
SELECT * FROM user_;

# Voir les offres d'emploi
SELECT * FROM job_offer;

# Quitter
\q
```

## ⚠️ **Dépannage**

**Erreur de connexion :**
- Vérifiez que PostgreSQL est démarré : `sudo systemctl status postgresql`
- Vérifiez la DATABASE_URL dans `.env`
- Vérifiez que la base `jobboard` existe

**Erreur de permissions :**
- Vérifiez que l'utilisateur a les droits sur la base
- Essayez avec l'utilisateur `postgres`

**Erreur de migration :**
- Vérifiez que le fichier `bdd.sql` est correct
- Vérifiez que PostgreSQL accepte la syntaxe utilisée

## 📊 **Avantages de l'approche async + SQL**

✅ **Persistance des données** - Les données survivent aux redémarrages  
✅ **Requêtes optimisées** - SQL est plus efficace que les tableaux en mémoire  
✅ **Sécurité** - Protection contre les injections SQL avec les paramètres  
✅ **Scalabilité** - Peut gérer de gros volumes de données  
✅ **Transactions** - Support des opérations atomiques  
✅ **Indexation** - Recherches rapides sur de gros datasets