# Backend Express (Prisma)

Ce dossier contient l'API Express qui communique avec la base via Prisma.

Prérequis:

- Node.js 18+ (ou version compatible avec les dépendances)
- Postgres (ou Supabase) et une variable `DATABASE_URL`.

Installation:

1. Installer les dépendances

```bash
npm install
```

2. Copier l'exemple d'env et ajuster `DATABASE_URL`

```bash
cp .env.example .env
# modifier .env
```

3. Générer le client Prisma (si vous modifiez le schema)

```bash
npx prisma generate
```

4. Lancer les migrations (si nécessaire)

```bash
npx prisma migrate dev --name init
```

5. Lancer le serveur en mode développement

```bash
npm run dev
```

Endpoints principaux exposés:

- `GET /` -> test
- `GET /users` -> lister les utilisateurs
- `GET /users/:id` -> obtenir un utilisateur
- `POST /users` -> créer un utilisateur
- `GET /job-offers` -> lister les offres
- `GET /job-offers/:id` -> obtenir une offre
- `POST /job-offers` -> créer une offre
- `GET /companies` -> lister les entreprises
- `POST /companies` -> créer une entreprise
- `GET /applications` -> lister les candidatures
- `POST /applications` -> créer une candidature

Notes:

- Les mots de passe sont actuellement stockés tels quels; il faut ajouter `bcrypt` et hash avant stockage.
- Si vous utilisez Supabase pour l'auth, on peut remplacer la création/utilisateur par l'info retournée par Supabase.
