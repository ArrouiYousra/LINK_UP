# 🧪 Guide de Test - Gestion des Types d'Utilisateurs

## 🚨 **PROBLÈME CORRIGÉ**

Le problème de redirection était causé par :
1. **Filtres trop stricts** qui excluaient les utilisateurs de test
2. **Fonction login** qui ne préservait pas le type d'utilisateur existant

## ✅ **SOLUTIONS APPLIQUÉES**

### 1. **Suppression des Filtres de Test**
- Supprimé les exclusions pour `'Jean'`, `'Dupont'`, `'user-123'`
- Maintenant tous les utilisateurs valides sont acceptés

### 2. **Préservation du Type d'Utilisateur**
- La fonction `login` utilise maintenant l'utilisateur existant avec son type
- Plus de création automatique de candidats

## 🧪 **MÉTHODES DE TEST**

### **Méthode 1 : Composant de Debug (RECOMMANDÉE)**

1. **Ouvrez l'application** : `npm run dev`
2. **Regardez en bas à droite** → Panneau de debug jaune
3. **Cliquez sur "Créer Entreprise Test"**
4. **Vérifiez** :
   - Type d'utilisateur : `company`
   - Redirection vers `/company-dashboard`
   - Navigation adaptée (Mes offres, Candidatures, etc.)

### **Méthode 2 : Inscription + Connexion**

#### **Test Entreprise Complet :**
1. **Inscription** : Allez sur `/register-company`
2. **Remplissez** :
   - Nom entreprise : `TechCorp`
   - Email : `contact@techcorp.com`
   - Prénom : `Marie`
   - Nom : `Martin`
   - Poste : `Responsable RH`
   - Mot de passe : `test123456`
3. **Résultat** : Redirection vers `/company-dashboard`
4. **Déconnexion** puis **Connexion** avec les mêmes identifiants
5. **Vérifiez** : Redirection vers `/company-dashboard`

#### **Test Candidat Complet :**
1. **Inscription** : Allez sur `/register`
2. **Remplissez** :
   - Prénom : `Jean`
   - Nom : `Dupont`
   - Email : `jean.dupont@test.com`
   - Mot de passe : `test123456`
3. **Résultat** : Redirection vers `/dashboard`
4. **Déconnexion** puis **Connexion** avec les mêmes identifiants
5. **Vérifiez** : Redirection vers `/dashboard`

## 🔍 **VÉRIFICATIONS**

### **Pour une Entreprise :**
- ✅ **Type d'utilisateur** : `company`
- ✅ **Redirection** : `/company-dashboard`
- ✅ **Navigation** : "Mes offres", "Candidatures", "Entretiens", "Analytics"
- ✅ **Menu utilisateur** : "Dashboard Entreprise", "Profil Entreprise"

### **Pour un Candidat :**
- ✅ **Type d'utilisateur** : `candidate`
- ✅ **Redirection** : `/dashboard`
- ✅ **Navigation** : "Mes candidatures", "Offres", "Ressources"
- ✅ **Menu utilisateur** : "Mon tableau de bord", "Mon profil"

## 🐛 **Debug en Temps Réel**

Le panneau de debug affiche :
```
🐛 Debug - Types d'Utilisateurs
Authentifié: ✅
Type d'utilisateur: company
Est une entreprise: ✅
Est un candidat: ❌
Est admin: ❌
Chargement: ✅

Données utilisateur:
{
  "id": "user-1234567890-company",
  "first_name": "Marie",
  "last_name": "Martin",
  "email": "contact@techcorp.com",
  "role": "company",
  "profile_completed": true
}
```

## 🚀 **Identifiants de Test Prêts à l'Emploi**

### **Entreprise :**
- **Email** : `contact@techcorp.com`
- **Mot de passe** : `test123456`
- **Attendu** : Redirection vers `/company-dashboard`

### **Candidat :**
- **Email** : `jean.dupont@test.com`
- **Mot de passe** : `test123456`
- **Attendu** : Redirection vers `/dashboard`

## 🔧 **Commandes de Debug**

```javascript
// Dans la console du navigateur

// Vérifier les données stockées
console.log('Utilisateur actuel:', localStorage.getItem('user'));

// Nettoyer le storage
localStorage.clear();

// Créer une entreprise de test manuellement
localStorage.setItem('user', JSON.stringify({
  id: `user-${Date.now()}-company`,
  first_name: 'Marie',
  last_name: 'Martin',
  email: 'contact@techcorp.com',
  role: 'company',
  profile_completed: true
}));

// Recharger la page
window.location.reload();
```

## ✅ **RÉSULTAT ATTENDU**

Maintenant, quand vous vous connectez avec :
- **Email** : `contact@techcorp.com`
- **Mot de passe** : `test123456`

Vous devriez être **automatiquement redirigé vers `/company-dashboard`** avec la navigation adaptée aux entreprises !

---

**🎉 Le problème de redirection est maintenant corrigé !**


