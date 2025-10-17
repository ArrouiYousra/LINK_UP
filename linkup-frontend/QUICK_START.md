# 🚀 **GUIDE DE DÉMARRAGE RAPIDE - INTÉGRATION API**

## 📋 **PRÉREQUIS**

1. **Backend démarré** sur `http://localhost:3000`
2. **Base de données** configurée avec des données de test
3. **Node.js** version 18+ installé

## ⚡ **DÉMARRAGE RAPIDE**

### **1. Configuration de l'environnement**

Créez un fichier `.env.local` dans le dossier `linkup-frontend` :

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=LinkUp
NEXT_PUBLIC_APP_VERSION=1.0.0
```

### **2. Installation des dépendances**

```bash
cd linkup-frontend
npm install
```

### **3. Démarrage du frontend**

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3001`

## 🧪 **TESTS D'INTÉGRATION**

### **Test 1 : Authentification**

1. **Inscription** : Allez sur `/register` et créez un compte
2. **Connexion** : Allez sur `/login` et connectez-vous
3. **Vérification** : Vous devriez être redirigé vers `/dashboard`

### **Test 2 : Dashboard**

1. **Données utilisateur** : Vérifiez que vos informations s'affichent
2. **Emplois recommandés** : Vérifiez que les emplois de l'API s'affichent
3. **Candidatures** : Vérifiez que vos candidatures s'affichent

### **Test 3 : Navigation**

1. **Page des emplois** : Allez sur `/jobs`
2. **Page des entreprises** : Allez sur `/companies`
3. **Profil** : Allez sur `/profile`

## 🔧 **FONCTIONNALITÉS INTÉGRÉES**

### **✅ Authentification**
- [x] Inscription utilisateur
- [x] Inscription entreprise
- [x] Connexion utilisateur
- [x] Connexion entreprise
- [x] Déconnexion
- [x] Persistance de session

### **✅ Dashboard**
- [x] Données utilisateur réelles
- [x] Emplois recommandés depuis l'API
- [x] Candidatures récentes
- [x] Statistiques personnelles

### **✅ API Client**
- [x] Tous les endpoints backend
- [x] Gestion des erreurs
- [x] Types TypeScript
- [x] Authentification JWT

## 🐛 **DÉPANNAGE**

### **Erreur de connexion API**

```bash
# Vérifiez que le backend est démarré
curl http://localhost:3000/jobs

# Vérifiez la configuration
echo $NEXT_PUBLIC_API_URL
```

### **Erreur d'authentification**

1. Vérifiez que le token JWT est valide
2. Vérifiez les logs du backend
3. Vérifiez la configuration CORS

### **Données manquantes**

1. Vérifiez que la base de données contient des données
2. Vérifiez les logs de l'API
3. Vérifiez la structure des réponses

## 📊 **STATUT D'INTÉGRATION**

| **Fonctionnalité** | **Status** | **Notes** |
|-------------------|------------|-----------|
| **AuthContext** | ✅ **Terminé** | Intégration complète avec l'API |
| **Pages d'auth** | ✅ **Terminé** | Login, register, register-company |
| **Dashboard** | ✅ **Terminé** | Données réelles de l'API |
| **API Client** | ✅ **Terminé** | Tous les endpoints supportés |
| **Types TS** | ✅ **Terminé** | Types complets pour l'API |
| **Hooks API** | ✅ **Terminé** | Hooks personnalisés |

## 🎯 **PROCHAINES ÉTAPES**

1. **Page des emplois** - Intégrer la recherche et les filtres
2. **Page des entreprises** - Intégrer la liste des entreprises
3. **Profil utilisateur** - Intégrer l'édition du profil
4. **Candidatures** - Intégrer le système de candidatures
5. **Messagerie** - Intégrer le système de messages

## 📞 **SUPPORT**

En cas de problème :

1. **Vérifiez les logs** dans la console du navigateur
2. **Vérifiez les logs** du backend
3. **Testez les endpoints** avec Postman/curl
4. **Consultez la documentation** de l'API

---

**🎉 Félicitations ! L'intégration de base est terminée. Vous avez maintenant une vraie application de recrutement connectée à votre backend !**
