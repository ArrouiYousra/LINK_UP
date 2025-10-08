# 🚀 API Complète - Guide des Endpoints

L'API est maintenant complète avec toutes les fonctionnalités CRUD !

## 🔐 **Authentification**

### POST /auth/signup
Créer un nouveau compte utilisateur
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

### POST /auth/login
Se connecter
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
**Réponse:** `{ "token": "jwt_token_here" }`

## 👤 **Utilisateurs**

### GET /users/me
Récupérer son profil (authentification requise)
**Headers:** `Authorization: Bearer <token>`

## 🏢 **Entreprises**

### GET /companies
Liste toutes les entreprises
**Query params:** `page`, `limit`

### GET /companies/:id
Détail d'une entreprise

### POST /companies
Créer une entreprise (admin seulement)
```json
{
  "name": "Nom de l'entreprise",
  "description": "Description",
  "website": "https://website.com"
}
```

### PUT /companies/:id
Modifier une entreprise (admin seulement)

### DELETE /companies/:id
Supprimer une entreprise (admin seulement)

## 💼 **Offres d'emploi**

### GET /jobs
Liste des offres avec filtres
**Query params:**
- `q` - Recherche textuelle
- `location` - Localisation
- `contractType` - Type de contrat
- `page` - Page (défaut: 1)
- `limit` - Limite par page (défaut: 20)

### GET /jobs/:id
Détail d'une offre

### POST /jobs
Créer une offre (authentification requise)
```json
{
  "title": "Développeur Full Stack",
  "description": "Description du poste",
  "location": "Paris",
  "contractType": "CDI",
  "companyId": "company-uuid"
}
```

### PUT /jobs/:id
Modifier une offre (propriétaire ou admin)

### DELETE /jobs/:id
Supprimer une offre (propriétaire ou admin)

## 📝 **Candidatures**

### POST /jobs/:jobId/apply
Postuler à une offre (authentification requise)

### GET /users/:userId/applications
Liste des candidatures d'un utilisateur (authentification requise)

### GET /jobs/:jobId/applications
Liste des candidatures pour un job (admin seulement)

### DELETE /applications/:id
Retirer une candidature (authentification requise)

### PUT /applications/:id/status
Modifier le statut d'une candidature (admin seulement)
```json
{
  "status": "accepted" // ou "rejected" ou "pending"
}
```

## 🛡️ **Sécurité**

- **JWT Tokens** : Authentification via Bearer token
- **Rôles** : `user`, `admin`
- **Validation** : Tous les inputs sont validés
- **CORS** : Configuré pour toutes les origines

## 🧪 **Test de l'API**

```bash
# Démarrer l'API
npm start

# Tester avec curl
curl http://localhost:3000/health
curl http://localhost:3000/companies
curl http://localhost:3000/jobs
```

## 📊 **Codes de réponse**

- `200` - Succès
- `201` - Créé avec succès
- `204` - Supprimé avec succès
- `400` - Données invalides
- `401` - Non authentifié
- `403` - Accès interdit
- `404` - Ressource introuvable
- `409` - Conflit (ex: email déjà utilisé)
- `500` - Erreur serveur

## 🔧 **Variables d'environnement**

```env
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
PORT=3000
```

## 💾 **Données en mémoire**

- **Utilisateurs** : Stockés dans `users[]`
- **Jobs** : Stockés dans `jobs[]`
- **Entreprises** : Stockées dans `companies[]`
- **Candidatures** : Stockées dans `applications[]`
- **Persistance** : Les données sont perdues au redémarrage

L'API est maintenant complète et prête pour Frank (frontend) !