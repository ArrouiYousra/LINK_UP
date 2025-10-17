# 📊 Plan d'Intégration Progressive du Dashboard

## 🎯 Objectif
Remplacer progressivement les mock data par de vraies données API, section par section.

## 📋 Sections du Dashboard Identifiées

### 1. **Section Profil Utilisateur** ✅ (DÉJÀ FAIT)
- **Données** : Nom, profession, localisation
- **API** : `/users/me` ✅
- **Status** : Intégré avec vraies données

### 2. **Section Statistiques** 🔄 (PARTIELLEMENT FAIT)
- **Données** : Connexions, vues profil, candidatures, messages
- **APIs disponibles** :
  - ✅ `applications` : `/applications/my` (nombre de candidatures)
  - ✅ `profile_views` : `/users/me` (vues profil)
  - ✅ `connexion_index` : `/users/me` (index de connexion)
  - ❌ `messages` : `/messages/conversations` (à intégrer)

### 3. **Section Emplois Recommandés** ✅ (DÉJÀ FAIT)
- **Données** : Liste des emplois
- **API** : `/jobs` ✅
- **Status** : Intégré avec vraies données

### 4. **Section Candidatures Récentes** ✅ (DÉJÀ FAIT)
- **Données** : Dernières candidatures
- **API** : `/applications/my` ✅
- **Status** : Intégré avec vraies données

### 5. **Section Emplois Sauvegardés** ⚠️ (PROBLÈME BACKEND)
- **Données** : Emplois sauvegardés
- **API** : `/saved-jobs` (erreur 500)
- **Status** : Temporairement désactivé

## 🚀 Plan d'Intégration Progressive

### **Phase 1 : Messages** (PRIORITÉ 1)
- **Objectif** : Remplacer le mock `messages: 12`
- **API** : `/messages/conversations`
- **Effort** : Faible
- **Impact** : Améliore l'expérience utilisateur

### **Phase 2 : Emplois Sauvegardés** (PRIORITÉ 2)
- **Objectif** : Corriger l'erreur backend et intégrer
- **API** : `/saved-jobs` (corriger l'erreur SQL)
- **Effort** : Moyen (correction backend + intégration)
- **Impact** : Fonctionnalité importante

### **Phase 3 : Calcul de Match** (PRIORITÉ 3)
- **Objectif** : Remplacer `Math.random()` par un vrai calcul
- **Logique** : Comparer profil utilisateur vs exigences emploi
- **Effort** : Élevé (algorithme de matching)
- **Impact** : Améliore la pertinence des recommandations

### **Phase 4 : Logos Entreprises** (PRIORITÉ 4)
- **Objectif** : Remplacer les images Unsplash par de vrais logos
- **API** : `/companies/:id` (ajouter champ logo)
- **Effort** : Moyen (backend + frontend)
- **Impact** : Améliore l'aspect visuel

### **Phase 5 : Avatar Utilisateur** (PRIORITÉ 5)
- **Objectif** : Remplacer l'image par défaut par la photo de profil
- **API** : `/user-files/me` (fichiers utilisateur)
- **Effort** : Moyen
- **Impact** : Personnalisation du profil

## 🎯 Recommandation : Commencer par les Messages

**Pourquoi les messages en premier ?**
1. ✅ API disponible et fonctionnelle
2. ✅ Effort minimal (1-2 heures)
3. ✅ Impact immédiat sur l'UX
4. ✅ Pas de dépendances externes

**Prochaines étapes :**
1. Créer un hook `useMessages`
2. Intégrer dans le dashboard
3. Tester et valider
4. Passer à la phase suivante

## 📊 État Actuel du Dashboard

| Section | Mock Data | API Disponible | Status |
|---------|-----------|----------------|---------|
| Profil Utilisateur | ❌ | ✅ | Intégré |
| Statistiques | ⚠️ | ⚠️ | Partiel |
| Emplois Recommandés | ❌ | ✅ | Intégré |
| Candidatures Récentes | ❌ | ✅ | Intégré |
| Emplois Sauvegardés | ⚠️ | ❌ | Erreur Backend |
| Messages | ✅ | ✅ | À intégrer |
| Calcul Match | ✅ | ❌ | À développer |
| Logos Entreprises | ✅ | ❌ | À ajouter |
| Avatar Utilisateur | ✅ | ✅ | À intégrer |
