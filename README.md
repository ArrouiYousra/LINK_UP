# T-WEB-501-TLS_3 - Plateforme de Recrutement

## 🎯 Description
API REST complète pour une plateforme de recrutement avec authentification par cookies sécurisés, gestion des offres d'emploi, candidatures, messagerie, fichiers utilisateurs et administration.

## 🚀 Démarrage rapide

### Prérequis
- Node.js (v18+)
- npm
- Base de données Supabase configurée

### Installation
```bash
# Backend
cd backend
npm install

# Frontend
cd ../linkup-frontend
npm install
```

### Configuration
1. Copier `.env.example` vers `.env` dans le dossier `backend`
2. Configurer les variables d'environnement Supabase
3. Importer le schéma de base de données (`bdd.sql`)

### Lancement

#### Option 1 : Scripts automatiques (Windows)
```bash
# Démarrer le backend
start-backend.bat
# ou
powershell -ExecutionPolicy Bypass -File start-backend.ps1

# Démarrer le frontend (dans un autre terminal)
start-frontend.bat
# ou
powershell -ExecutionPolicy Bypass -File start-frontend.ps1
```

#### Option 2 : Commandes manuelles
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd linkup-frontend
npm run dev
```

### URLs d'accès
- **Frontend** : http://localhost:3001
- **Backend** : http://localhost:3000
- **Health Check** : http://localhost:3000/health

## 📚 Documentation

- [Guide de démarrage](GUIDE_DEMARRAGE.md)
- [Documentation API](backend/API_DOCUMENTATION.md)

## 🧪 Tests

```bash
cd backend
node test.js
```

### Test d'authentification par cookies
```bash
cd backend
node test-hybrid-auth.js
```

### Test du scénario réaliste complet
```bash
# Scénario réaliste : Utilisateurs, entreprises, offres, candidatures, vues
cd backend
node test-realistic-scenario.js
```

## 🏗️ Architecture

```
backend/
├── src/
│   ├── routes/          # Routes API (auth, users, companies, jobs, etc.)
│   ├── services/        # Logique métier (stores)
│   ├── middlewares/     # Middlewares (auth, etc.)
│   ├── database/        # Configuration Supabase
│   ├── types/           # Déclarations TypeScript
│   ├── app.js          # Configuration Express
│   └── server.js       # Point d'entrée
├── API_DOCUMENTATION.md # Documentation complète
├── test.js             # Tests de l'API
├── test-hybrid-auth.js  # Tests d'authentification
└── bdd.sql             # Schéma de base de données
```

## 🔐 Authentification

L'API utilise des **cookies sécurisés** pour l'authentification web responsive :

- **Login** : Crée automatiquement un cookie `token` sécurisé
- **Accès** : Le cookie est envoyé automatiquement par le navigateur  
- **Logout** : Supprime le cookie et révoque le token
- **Sécurité** : `httpOnly`, `secure`, `sameSite` pour la protection CSRF

**Note** : Plus besoin de gérer manuellement les tokens côté client !

## 📊 Endpoints principaux

### Authentification
- `POST /auth/users/signup` - Inscription utilisateur
- `POST /auth/users/login` - Connexion utilisateur
- `POST /auth/companies/signup` - Inscription entreprise
- `POST /auth/companies/login` - Connexion entreprise
- `POST /auth/users/logout` - Déconnexion
- `POST /auth/companies/logout` - Déconnexion entreprise

### Gestion des comptes
- `GET /users/me` - Profil utilisateur
- `PUT /users/me` - Modifier profil
- `DELETE /users/me` - Supprimer compte utilisateur
- `DELETE /companies/me` - Supprimer compte entreprise

### Offres et candidatures
- `GET /jobs` - Liste des offres
- `POST /jobs` - Créer une offre
- `GET /companies` - Liste des entreprises
- `POST /applications` - Postuler
- `GET /applications/my` - Mes candidatures

### Fichiers et messagerie
- `POST /user-files/upload` - Upload CV/Photo
- `POST /messages` - Envoyer message
- `GET /messages/conversations` - Conversations

Voir [API_DOCUMENTATION.md](backend/API_DOCUMENTATION.md) pour la liste complète.

## 👥 Équipe
- Yousra Arroui - Développement API Node.js Express
- Harel Frank - Front-End React 
- Sara Colombel - Base de données Supabase

## 🚀 Fonctionnalités

### ✅ Implémentées
- **Authentification** : Cookies sécurisés, JWT, déconnexion
- **Gestion des comptes** : Création, modification, suppression
- **Offres d'emploi** : CRUD complet avec recherche et filtres
- **Candidatures** : Postulation, suivi, statistiques
- **Messagerie** : Conversations entre utilisateurs
- **Fichiers** : Upload CV/Photos avec Supabase Storage
- **Administration** : Dashboard, gestion utilisateurs/entreprises
- **Sécurité** : Protection CSRF, révocation de tokens

### 🔧 Technologies
- **Backend** : Node.js, Express.js, Supabase
- **Authentification** : JWT + Cookies sécurisés
- **Base de données** : PostgreSQL (Supabase)
- **Stockage** : Supabase Storage
- **Sécurité** : bcryptjs, httpOnly cookies

## 📝 Notes
- Base de données : Supabase (PostgreSQL)
- Admin par défaut : admin@test.com / admin123
- Authentification : Cookies sécurisés pour app web responsive