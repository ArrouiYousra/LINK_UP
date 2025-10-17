# 🚀 **GUIDE D'INTÉGRATION FRONTEND/BACKEND - LINKUP**

## 📋 **VUE D'ENSEMBLE**

Ce guide détaille l'intégration complète du frontend Next.js avec le backend Node.js pour créer une application de recrutement style LinkedIn.

---

## 🏗️ **ARCHITECTURE CRÉÉE**

### **📁 Structure des Fichiers**

```
linkup-frontend/
├── lib/
│   ├── api-client.ts          # Client API centralisé
│   └── config.ts              # Configuration de l'app
├── types/
│   └── api.ts                 # Types TypeScript pour l'API
├── hooks/
│   └── use-api.ts             # Hooks personnalisés pour l'API
├── contexts/
│   └── AuthContextNew.tsx     # Contexte d'auth avec API
└── INTEGRATION_GUIDE.md       # Ce guide
```

---

## 🔧 **COMPOSANTS CRÉÉS**

### **1. Client API (`lib/api-client.ts`)**

**Fonctionnalités :**
- ✅ Gestion centralisée des requêtes HTTP
- ✅ Authentification JWT automatique
- ✅ Gestion des erreurs
- ✅ Types TypeScript stricts
- ✅ Support des uploads de fichiers

**Endpoints supportés :**
- 🔐 **Auth** : `loginUser`, `loginCompany`, `signupUser`, `signupCompany`
- 👤 **Users** : `getCurrentUser`, `getUsers`
- 🏢 **Companies** : `getCompanies`, `getCompany`, `createCompany`, `updateCompany`
- 💼 **Jobs** : `getJobs`, `getJob`, `createJob`, `updateJob`, `deleteJob`
- 📝 **Applications** : `applyToJob`, `getMyApplications`, `updateApplicationStatus`
- 💬 **Messages** : `sendMessage`, `getConversations`, `getMessagesWithUser`
- 🔖 **Saved Jobs** : `getSavedJobs`, `saveJob`, `unsaveJob`
- 📁 **Files** : `uploadFile`, `getMyFiles`, `deleteFile`
- 👑 **Admin** : `getAdminDashboard`, `banUser`, `banCompany`

### **2. Types TypeScript (`types/api.ts`)**

**Types créés :**
- `User` - Structure utilisateur
- `Company` - Structure entreprise
- `JobOffer` - Structure offre d'emploi
- `Application` - Structure candidature
- `Message` - Structure message
- `UserFile` - Structure fichier utilisateur
- `SavedJob` - Structure emploi sauvegardé

### **3. Hooks API (`hooks/use-api.ts`)**

**Hooks disponibles :**
- `useApi<T>()` - Hook générique pour les requêtes
- `useMutation<T, P>()` - Hook pour les mutations
- `useAuth()` - Hook d'authentification
- `useJobs()` - Hook pour les emplois
- `useCompanies()` - Hook pour les entreprises
- `useMyApplications()` - Hook pour les candidatures
- `useConversations()` - Hook pour les conversations
- `useSavedJobs()` - Hook pour les emplois sauvegardés

### **4. Contexte d'Authentification (`contexts/AuthContextNew.tsx`)**

**Fonctionnalités :**
- ✅ Authentification utilisateur et entreprise
- ✅ Gestion des tokens JWT
- ✅ Persistance de session
- ✅ Notifications toast
- ✅ Rafraîchissement automatique du profil

---

## 🎯 **PLAN D'INTÉGRATION PAR PHASES**

### **📋 PHASE 1 : INFRASTRUCTURE (TERMINÉE)**

✅ **Composants créés :**
- Client API centralisé
- Types TypeScript
- Hooks personnalisés
- Contexte d'authentification
- Configuration de l'application

### **📋 PHASE 2 : AUTHENTIFICATION (EN COURS)**

🔄 **À faire :**
1. Remplacer l'ancien AuthContext par le nouveau
2. Adapter les pages de connexion/inscription
3. Tester l'authentification avec le backend

### **📋 PHASE 3 : PAGES PRINCIPALES (À VENIR)**

📝 **Pages à adapter :**
1. **Dashboard** - Intégrer les vraies données utilisateur
2. **Emplois** - Consommer l'API des emplois
3. **Entreprises** - Intégrer l'API des entreprises
4. **Profil** - Gérer les vraies données de profil
5. **Candidatures** - Intégrer l'API des candidatures

### **📋 PHASE 4 : FONCTIONNALITÉS AVANCÉES (À VENIR)**

🔧 **Fonctionnalités à intégrer :**
1. **Messagerie** - Système de messages en temps réel
2. **Notifications** - Système de notifications
3. **Upload de fichiers** - CV et photos de profil
4. **Recherche avancée** - Filtres et recherche
5. **Admin** - Interface d'administration

---

## 🚀 **ÉTAPES SUIVANTES**

### **1. Remplacer l'AuthContext**

```bash
# Sauvegarder l'ancien
mv contexts/AuthContext.tsx contexts/AuthContextOld.tsx

# Utiliser le nouveau
mv contexts/AuthContextNew.tsx contexts/AuthContext.tsx
```

### **2. Adapter les Pages de Connexion**

**Fichiers à modifier :**
- `app/(routes)/login/page.tsx`
- `app/(routes)/register/page.tsx`
- `app/(routes)/register-company/page.tsx`

### **3. Tester l'Intégration**

```bash
# Démarrer le backend
cd backend && npm start

# Démarrer le frontend
cd linkup-frontend && npm run dev
```

### **4. Adapter les Pages Principales**

**Ordre de priorité :**
1. Dashboard utilisateur
2. Page des emplois
3. Page des entreprises
4. Profil utilisateur
5. Candidatures

---

## 🔧 **CONFIGURATION REQUISE**

### **Variables d'Environnement**

Créer un fichier `.env.local` :

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=LinkUp
NEXT_PUBLIC_APP_VERSION=1.0.0
```

### **Dépendances**

Aucune nouvelle dépendance requise - utilise les packages existants.

---

## 🧪 **TESTS D'INTÉGRATION**

### **Tests à Effectuer**

1. **Authentification**
   - [ ] Connexion utilisateur
   - [ ] Connexion entreprise
   - [ ] Déconnexion
   - [ ] Persistance de session

2. **API Endpoints**
   - [ ] Récupération des emplois
   - [ ] Récupération des entreprises
   - [ ] Candidatures
   - [ ] Messages
   - [ ] Upload de fichiers

3. **Interface Utilisateur**
   - [ ] Affichage des données réelles
   - [ ] Gestion des erreurs
   - [ ] États de chargement
   - [ ] Notifications

---

## 🐛 **GESTION DES ERREURS**

### **Types d'Erreurs Gérées**

1. **Erreurs de Réseau**
   - Timeout
   - Connexion refusée
   - Erreur serveur

2. **Erreurs d'Authentification**
   - Token expiré
   - Credentials invalides
   - Accès refusé

3. **Erreurs de Validation**
   - Données manquantes
   - Format invalide
   - Contraintes violées

### **Stratégie de Gestion**

- **Toast notifications** pour les erreurs utilisateur
- **Logs console** pour le debugging
- **Fallbacks** pour les données manquantes
- **Retry automatique** pour les erreurs temporaires

---

## 📊 **MÉTRIQUES DE SUCCÈS**

### **Objectifs d'Intégration**

- [ ] **100%** des endpoints API intégrés
- [ ] **0** erreur de compilation TypeScript
- [ ] **< 2s** temps de chargement des pages
- [ ] **100%** des fonctionnalités core opérationnelles

### **KPIs Techniques**

- **Couverture API** : 100%
- **Types TypeScript** : 100%
- **Gestion d'erreurs** : 100%
- **Tests d'intégration** : 100%

---

## 🎉 **RÉSULTAT ATTENDU**

À la fin de l'intégration, vous aurez :

✅ **Une application complètement fonctionnelle**
✅ **Authentification réelle avec JWT**
✅ **Données dynamiques depuis l'API**
✅ **Gestion d'erreurs robuste**
✅ **Interface utilisateur responsive**
✅ **Types TypeScript stricts**
✅ **Architecture scalable**

---

## 📞 **SUPPORT**

Pour toute question ou problème :

1. **Vérifier les logs** dans la console
2. **Tester les endpoints** avec Postman/curl
3. **Vérifier la configuration** des variables d'environnement
4. **Consulter la documentation** de l'API backend

---

**🎯 Objectif : Transformer LinkUp en une vraie application de recrutement professionnelle !**
