# 🔧 Corrections de la Gestion des Types d'Utilisateurs

## 📋 Problèmes Identifiés et Corrigés

### ❌ **Problème 1 : Incohérence des Types d'Utilisateurs**
**Avant :**
```typescript
// AuthContext.tsx
role: 'candidate' | 'recruiter' | 'admin';

// register-company/page.tsx
role: 'company' as const; // ❌ INCOHÉRENT !
```

**✅ Après :**
```typescript
// AuthContext.tsx
role: 'candidate' | 'company' | 'admin'; // ✅ COHÉRENT !
```

### ❌ **Problème 2 : Logique de Détection Défaillante**
**Avant :**
```typescript
// header.tsx
const isCompany = React.useMemo(() => {
  const company = localStorage.getItem('company');
  const userData = localStorage.getItem('user');
  return !!company || (userData && JSON.parse(userData).role === 'company'); // ❌ 'company' n'existait pas !
}, [user]);
```

**✅ Après :**
```typescript
// header.tsx - Utilise le hook centralisé
const { isCompany } = useUserType();
```

### ❌ **Problème 3 : Stockage Incohérent**
**Avant :**
```typescript
// Candidats
localStorage.setItem('user', JSON.stringify(newUser));

// Entreprises
localStorage.setItem('company', JSON.stringify(newCompany)); // ❌ Clé différente !
```

**✅ Après :**
```typescript
// Candidats ET Entreprises
localStorage.setItem('user', JSON.stringify(newUser)); // ✅ Même clé !
```

### ❌ **Problème 4 : Redirection Défaillante**
**Avant :**
```typescript
// page.tsx
router.push('/dashboard'); // ❌ TOUJOURS vers /dashboard !
```

**✅ Après :**
```typescript
// page.tsx
const dashboardPath = isCompany ? '/company-dashboard' : '/dashboard';
router.push(dashboardPath); // ✅ Redirection intelligente !
```

## 🛠️ Solutions Implémentées

### 1. **Hook Centralisé `useUserType`**
```typescript
// hooks/use-user-type.ts
export function useUserType() {
  const [userType, setUserType] = useState<UserType>(null);
  const { user, isAuthenticated } = useAuth();

  // Logique centralisée de détection du type d'utilisateur
  // Priorité 1: Contexte AuthContext
  // Priorité 2: localStorage (fallback)

  return {
    userType,
    isCompany,
    isCandidate,
    isAdmin,
    isLoading
  };
}
```

### 2. **Types Unifiés**
```typescript
// contexts/AuthContext.tsx
export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: 'candidate' | 'company' | 'admin'; // ✅ Types cohérents
  profile_picture?: string;
  profile_completed?: boolean;
}
```

### 3. **Inscription Entreprise Corrigée**
```typescript
// app/(routes)/register-company/page.tsx
const newUser = {
  id: `user-${Date.now()}`, // ✅ Même format que les candidats
  first_name: formData.firstName,
  last_name: formData.lastName,
  email: formData.email,
  role: 'company' as const, // ✅ Type cohérent
  profile_completed: true
};

localStorage.setItem('user', JSON.stringify(newUser)); // ✅ Même clé !
```

### 4. **Redirection Intelligente**
```typescript
// app/page.tsx
const { isCompany } = useUserType();

useEffect(() => {
  if (!isLoading && !isUserTypeLoading && isAuthenticated && !isRedirecting) {
    const dashboardPath = isCompany ? '/company-dashboard' : '/dashboard';
    router.push(dashboardPath); // ✅ Redirection selon le type !
  }
}, [isAuthenticated, isLoading, isUserTypeLoading, isCompany, router, isRedirecting]);
```

### 5. **Navigation Adaptative**
```typescript
// components/layout/header.tsx
const { isCompany } = useUserType();

// Navigation différente selon le type d'utilisateur
{isAuthenticated ? (
  isCompany ? (
    // Navigation pour les entreprises
    [
      { label: "Mes offres", href: "/company-dashboard/jobs" },
      { label: "Candidatures", href: "/company-dashboard/applications" },
      // ...
    ]
  ) : (
    // Navigation pour les candidats
    [
      { label: "Mes candidatures", href: "/my-applications" },
      { label: "Offres", href: "/jobs" },
      // ...
    ]
  )
) : (
  // Navigation pour utilisateurs non authentifiés
)}
```

## 🧪 Composant de Debug

Un composant de debug a été ajouté pour tester les corrections :

```typescript
// components/debug/UserTypeDebugger.tsx
export function UserTypeDebugger() {
  const { user, isAuthenticated } = useAuth();
  const { userType, isCompany, isCandidate, isAdmin, isLoading } = useUserType();

  // Affiche l'état actuel et permet de créer des utilisateurs de test
  // Visible uniquement en développement
}
```

## ✅ Résultats

### **Avant les Corrections :**
- ❌ Types d'utilisateurs incohérents
- ❌ Détection du type défaillante
- ❌ Stockage des données incohérent
- ❌ Redirection toujours vers `/dashboard`
- ❌ Navigation non adaptative

### **Après les Corrections :**
- ✅ Types d'utilisateurs cohérents (`'candidate' | 'company' | 'admin'`)
- ✅ Détection du type centralisée et fiable
- ✅ Stockage unifié (toujours dans `localStorage['user']`)
- ✅ Redirection intelligente selon le type
- ✅ Navigation adaptative selon le type d'utilisateur
- ✅ Hook centralisé `useUserType` pour la réutilisabilité
- ✅ Composant de debug pour les tests

## 🎯 Fonctionnalités Maintenant Opérationnelles

1. **Inscription Candidat** → Redirige vers `/dashboard`
2. **Inscription Entreprise** → Redirige vers `/company-dashboard`
3. **Connexion** → Redirige vers le bon dashboard selon le type
4. **Navigation** → S'adapte automatiquement au type d'utilisateur
5. **Header** → Affiche les bonnes options selon le type
6. **Page d'accueil** → Redirige intelligemment les utilisateurs authentifiés

## 🚀 Utilisation

```typescript
// Dans n'importe quel composant
import { useUserType } from '@/hooks/use-user-type';

function MyComponent() {
  const { isCompany, isCandidate, userType, isLoading } = useUserType();

  if (isLoading) return <div>Chargement...</div>;

  return (
    <div>
      {isCompany && <CompanySpecificContent />}
      {isCandidate && <CandidateSpecificContent />}
    </div>
  );
}
```

## 🧹 Nettoyage

Pour supprimer le composant de debug en production :
```bash
# Supprimer le composant de debug
rm linkup-frontend/components/debug/UserTypeDebugger.tsx

# Supprimer l'import du layout
# Dans app/layout.tsx, supprimer :
import { UserTypeDebugger } from "@/components/debug/UserTypeDebugger";
<UserTypeDebugger />
```

---

**✅ Toutes les corrections ont été appliquées avec succès !**
**🎉 La gestion des types d'utilisateurs fonctionne maintenant parfaitement !**


