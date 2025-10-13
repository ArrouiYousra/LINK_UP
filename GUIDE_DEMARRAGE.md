# 🚀 Guide de Démarrage - Plateforme de Recrutement

## 📋 Vue d'ensemble du projet

Notre équipe développe une plateforme de recrutement similaire à Indeed ou Welcome to the Jungle avec :

- **Backend/API** (Yousra) : Node.js + Express
- **Frontend** (Frank) : À développer
- **Base de données** (Sara) : PostgreSQL

## 🗄️ Schéma de base de données

Sara a fourni un excellent schéma dans `api/src/bdd.sql` avec :
- `user_` - Utilisateurs (candidats, recruteurs, admins)
- `company` - Entreprises
- `job_offer` - Offres d'emploi
- `apply` - Candidatures
- `message` - Messagerie
- `filter_` - Filtres de recherche
- `banishment` - Système de bannissement
- `match_` - Association offres/filtres

## 🛠️ API Développée

### ✅ Fonctionnalités implémentées

1. **Authentification complète**
   - Inscription/Connexion avec JWT
   - Gestion des rôles (user, admin)
   - Middleware d'authentification

2. **Gestion des utilisateurs**
   - Profil utilisateur
   - Adaptation au nouveau schéma (firstname, lastname, gender)

3. **Système d'offres d'emploi**
   - CRUD complet
   - Recherche et filtrage
   - Gestion des vues
   - Association avec les entreprises

4. **Gestion des entreprises**
   - CRUD complet
   - Recherche par nom/description

5. **Système de candidatures**
   - Postuler aux offres
   - Suivi des candidatures
   - Gestion des statuts
   - Statistiques

6. **Messagerie**
   - Envoi de messages
   - Conversations
   - Marquer comme lu

7. **Système de filtres**
   - Filtres prédéfinis
   - Gestion admin

8. **Administration**
   - Dashboard admin
   - Gestion des utilisateurs/entreprises
   - Système de bannissement

### 📁 Structure des fichiers

```
api/
├── src/
│   ├── app.js                 # Configuration Express
│   ├── server.js             # Point d'entrée
│   ├── bdd.sql              # Schéma de base de données
│   ├── middlewares/
│   │   └── auth.js          # Middleware d'authentification
│   ├── routes/              # Toutes les routes API
│   │   ├── auth.routes.js
│   │   ├── users.routes.js
│   │   ├── jobs.routes.js
│   │   ├── companies.routes.js
│   │   ├── applications.routes.js
│   │   ├── messages.routes.js
│   │   ├── filters.routes.js
│   │   └── admin.routes.js
│   └── services/            # Logique métier
│       ├── userStore.js
│       ├── jobStore.js
│       ├── companyStore.js
│       ├── applicationStore.js
│       ├── messageStore.js
│       └── filterStore.js
├── package.json
└── API_DOCUMENTATION.md     # Documentation complète
```

## 🚀 Démarrage rapide

### 1. Installation
```bash
cd api
npm install
```

### 2. Configuration
Créez un fichier `.env` :
```env
PORT=3000
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
```

### 3. Lancement
```bash
npm run dev
```

L'API sera disponible sur `http://localhost:3000`

### 4. Test
```bash
# Health check
curl http://localhost:3000/health

# Inscription
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","firstname":"Test","lastname":"User"}'
```

## 🔗 Intégration avec le Frontend

### Endpoints essentiels pour le frontend

1. **Authentification**
   - `POST /auth/signup` - Inscription
   - `POST /auth/login` - Connexion
   - `GET /users/me` - Profil utilisateur

2. **Offres d'emploi**
   - `GET /jobs` - Liste avec filtres
   - `GET /jobs/:id` - Détail d'une offre
   - `POST /jobs` - Créer une offre (recruteurs)

3. **Candidatures**
   - `POST /applications` - Postuler
   - `GET /applications/my` - Mes candidatures

4. **Messagerie**
   - `GET /messages/conversations` - Conversations
   - `POST /messages` - Envoyer un message

5. **Filtres**
   - `GET /filters` - Filtres disponibles

### Headers requis
```javascript
// Pour les routes protégées
headers: {
  'Authorization': 'Bearer ' + token,
  'Content-Type': 'application/json'
}
```

## 🔄 Prochaines étapes

### Pour Moi (API)
1. **Intégration base de données** : Remplacer les stores en mémoire par des requêtes PostgreSQL
2. **Validation des données** : Ajouter des validations plus robustes
3. **Upload de fichiers** : CV, photos de profil, logos d'entreprises
4. **Notifications** : Système de notifications en temps réel
5. **Tests** : Tests unitaires et d'intégration

### Pour l'équipe
1. **Frontend** : Interface utilisateur avec React/Vue/Angular
2. **Base de données** : Mise en place PostgreSQL avec le schéma fourni
3. **Déploiement** : Configuration pour la production

## 📞 Communication avec l'équipe

### Points d'intégration
- **Schéma de base de données** : `api/src/bdd.sql`
- **Documentation API** : `api/API_DOCUMENTATION.md`
- **Format des données** : Tous les endpoints retournent du JSON

### Exemples de données
```json
// Utilisateur
{
  "id_user": "uuid",
  "email": "user@example.com",
  "firstname": "John",
  "lastname": "Doe",
  "role": "user",
  "gender": "M",
  "created_at": "2024-01-01T00:00:00.000Z"
}

// Offre d'emploi
{
  "id_job_offer": "uuid",
  "title": "Développeur Full Stack",
  "description": "Description...",
  "location": "Paris",
  "contract_type": "CDI",
  "id_company": "uuid",
  "published_at": "2024-01-01T00:00:00.000Z"
}
```

## 🎯 Objectifs atteints

✅ **Base de données** : Schéma complet et bien structuré  
✅ **Backend/API** : CRUD complet, authentification, messagerie  
✅ **Admin** : Gestion des données et bannissements  
✅ **Documentation** : Guide complet pour l'équipe  

L'API est prête pour l'intégration avec le frontend ! 🚀