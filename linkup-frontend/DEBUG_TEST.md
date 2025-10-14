# 🐛 Test de Debug - Problème de Redirection

## Problème Identifié
Quand on crée une entreprise avec le composant de debug, ça redirige vers le dashboard candidat au lieu du dashboard entreprise.

## Test à Effectuer

### 1. Ouvrir la Console du Navigateur (F12)

### 2. Cliquer sur "Créer Entreprise Test"

### 3. Vérifier dans la Console
```javascript
// Vérifier les données stockées
console.log('Données utilisateur:', localStorage.getItem('user'));

// Vérifier le rôle
const userData = JSON.parse(localStorage.getItem('user'));
console.log('Rôle détecté:', userData.role);
```

### 4. Vérifier les Logs de Redirection
Le hook `useRedirect` devrait afficher :
```
Redirection vers: /company-dashboard (rôle: company)
```

## Problèmes Possibles

1. **Timing** : La redirection se fait avant que les données soient mises à jour
2. **Cache** : Les données ne sont pas correctement sauvegardées
3. **Validation** : L'ID ne passe pas la validation dans AuthContext
4. **Hook** : Le hook useRedirect ne lit pas correctement les données

## Solution de Debug Temporaire

Ajouter des logs dans le composant de debug pour voir ce qui se passe :

```javascript
const createTestCompany = () => {
  const testUser = {
    id: `user-${Date.now()}-company`,
    first_name: 'Marie',
    last_name: 'Martin',
    email: 'contact@techcorp.com',
    role: 'company',
    profile_completed: true
  };
  
  console.log('Création entreprise:', testUser);
  localStorage.setItem('user', JSON.stringify(testUser));
  
  // Vérifier que c'est bien sauvegardé
  const saved = localStorage.getItem('user');
  console.log('Données sauvegardées:', saved);
  
  window.location.reload();
};
```


