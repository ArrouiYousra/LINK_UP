# API Documentation - Plateforme de Recrutement

## 🚀 Endpoints disponibles

### Authentification

- `POST /auth/signup` - Inscription d'un nouvel utilisateur
- `POST /auth/login` - Connexion utilisateur

### Utilisateurs

- `GET /users/me` - Profil de l'utilisateur connecté

### Offres d'emploi

- `GET /jobs` - Liste des offres (avec filtres)
- `POST /jobs` - Créer une offre (authentifié)
- `GET /jobs/:id` - Détail d'une offre
- `PUT /jobs/:id` - Modifier une offre (propriétaire/admin)
- `DELETE /jobs/:id` - Supprimer une offre (propriétaire/admin)

### Entreprises

- `GET /companies` - Liste des entreprises
- `POST /companies` - Créer une entreprise (authentifié)
- `GET /companies/:id` - Détail d'une entreprise
- `PUT /companies/:id` - Modifier une entreprise
- `DELETE /companies/:id` - Supprimer une entreprise (admin)

### Candidatures

- `POST /applications` - Postuler à une offre (authentifié)
- `GET /applications/my` - Mes candidatures
- `GET /applications/job/:jobId` - Candidatures pour une offre
- `PUT /applications/:jobId/status` - Modifier le statut
- `DELETE /applications/:jobId` - Annuler une candidature
- `GET /applications/stats` - Statistiques (admin)

### Messagerie

- `POST /messages` - Envoyer un message (authentifié)
- `GET /messages/conversations` - Mes conversations
- `GET /messages/:userId` - Messages avec un utilisateur
- `PUT /messages/:messageId/read` - Marquer comme lu
- `DELETE /messages/:messageId` - Supprimer un message

### Filtres

- `GET /filters` - Liste des filtres disponibles
- `POST /filters` - Créer un filtre (admin)
- `PUT /filters/:id` - Modifier un filtre (admin)
- `DELETE /filters/:id` - Supprimer un filtre (admin)

### Administration

- `GET /admin/dashboard` - Tableau de bord admin
- `GET /admin/users` - Liste des utilisateurs
- `GET /admin/companies` - Liste des entreprises
- `GET /admin/jobs` - Liste des offres
- `GET /admin/filters` - Liste des filtres
- `POST /admin/users/:userId/ban` - Bannir un utilisateur
- `POST /admin/companies/:companyId/ban` - Bannir une entreprise

## 🔐 Authentification

Toutes les routes protégées nécessitent un header :

```
Authorization: Bearer <jwt_token>
```

## 📝 Exemples d'utilisation

### Inscription

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstname": "John",
    "lastname": "Doe"
  }'
```

### Connexion

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Créer une offre d'emploi

```bash
curl -X POST http://localhost:3000/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "title": "Développeur Full Stack",
    "description": "Recherche développeur expérimenté...",
    "location": "Paris",
    "contractType": "CDI",
    "id_company": "company-uuid"
  }'
```

### Postuler à une offre

```bash
curl -X POST http://localhost:3000/applications \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "id_job_offer": "job-uuid"
  }'
```

## 🗄️ Schéma de base de données

Le schéma est défini dans `src/bdd.sql` et inclut :

- `user_` - Utilisateurs
- `company` - Entreprises
- `job_offer` - Offres d'emploi
- `apply` - Candidatures
- `message` - Messages
- `filter_` - Filtres de recherche
- `banishment` - Bannissements
- `match_` - Association offres/filtres

## 🚀 Démarrage

```bash
cd api
npm install
npm run dev
```

L'API sera disponible sur `http://localhost:3000`
