# T-WEB-501-TLS_3 - Plateforme de Recrutement

## 🎯 Description
API REST complète pour une plateforme de recrutement avec authentification JWT, gestion des offres d'emploi, candidatures, messagerie et administration.

## 🚀 Démarrage rapide

### Prérequis
- Node.js (v14+)
- npm

### Installation
```bash
cd backend
npm install
```

### Lancement
```bash
npm run dev
```

L'API sera disponible sur `http://localhost:3000`

## 📚 Documentation

- [Guide de démarrage](GUIDE_DEMARRAGE.md)
- [Documentation API](api/API_DOCUMENTATION.md)

## 🧪 Tests

```bash
cd api
node test-api.js
```

## 🏗️ Architecture

```
api/
├── src/
│   ├── routes/          # Routes API
│   ├── services/        # Logique métier
│   ├── middlewares/     # Middlewares (auth, etc.)
│   ├── app.js          # Configuration Express
│   └── server.js       # Point d'entrée
├── API_DOCUMENTATION.md # Documentation complète
└── test-api.js         # Tests de l'API
```

## 🔐 Authentification

L'API utilise JWT pour l'authentification. Incluez le token dans l'en-tête :
```
Authorization: Bearer <token>
```

## 📊 Endpoints principaux

- `POST /auth/signup` - Inscription
- `POST /auth/login` - Connexion
- `GET /jobs` - Liste des offres
- `POST /jobs` - Créer une offre
- `GET /companies` - Liste des entreprises
- `POST /applications` - Postuler
- `GET /filters` - Filtres de recherche

Voir [API_DOCUMENTATION.md](api/API_DOCUMENTATION.md) pour la liste complète.

## 👥 Équipe
- Yousra Arroui - Développement API Node.js Express
- Harel Frank - Front-End React 
- Sara Colombel - Base de données PostgreSQL

## 📝 Notes
- Base de données en mémoire (PostgreSQL)
- Admin par défaut : admin@example.com / admin123