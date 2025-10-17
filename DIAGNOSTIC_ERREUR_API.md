# 🔍 Diagnostic - Erreur API Client

## ❌ **ERREUR IDENTIFIÉE**

```
lib/api-client.ts (52:15) @ ApiClient.request
throw new Error(data.error || data.message || `HTTP error! status: ${response.status}`);
```

## 🎯 **CAUSE PRINCIPALE**

**Le backend n'est pas accessible** - Le frontend fait des requêtes mais ne peut pas se connecter au backend.

## 🛠️ **SOLUTIONS ÉTAPE PAR ÉTAPE**

### **1. Démarrer le Backend Correctement**

#### **Option A: WSL Terminal (Recommandé)**
```bash
# Ouvrir WSL Terminal (Ubuntu)
cd /home/harel/T-WEB-501-TLS_3/backend
npm start
```

#### **Option B: PowerShell (Séparé)**
```powershell
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend  
cd linkup-frontend
npm run dev
```

#### **Option C: Scripts PowerShell**
```powershell
# Exécuter dans PowerShell
.\start-backend.ps1
```

### **2. Vérifier que le Backend Fonctionne**

#### **Test de Connexion**
```bash
# Dans WSL ou un autre terminal
curl http://localhost:3000/health
```

#### **Test de l'Endpoint**
```bash
# Tester l'endpoint des emplois sauvegardés
curl http://localhost:3000/saved-jobs
# Devrait retourner 401 (non authentifié) - c'est normal
```

### **3. Vérifier les Ports**

#### **Backend** : `http://localhost:3000`
#### **Frontend** : `http://localhost:3001`

### **4. Vérifier les Variables d'Environnement**

#### **Backend** - Fichier `.env` :
```env
PORT=3000
JWT_SECRET=your_secret
JWT_EXPIRES_IN=7d
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_key
```

#### **Frontend** - Fichier `.env.local` :
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## 🔧 **DIAGNOSTIC DÉTAILLÉ**

### **Étape 1: Vérifier le Backend**
```bash
# 1. Aller dans le dossier backend
cd backend

# 2. Vérifier les dépendances
npm list

# 3. Démarrer le backend
npm start

# 4. Vérifier les logs
# Devrait afficher: "Server running on port 3000"
```

### **Étape 2: Vérifier le Frontend**
```bash
# 1. Aller dans le dossier frontend
cd linkup-frontend

# 2. Vérifier les dépendances
npm list

# 3. Démarrer le frontend
npm run dev

# 4. Vérifier les logs
# Devrait afficher: "Ready - started server on 0.0.0.0:3001"
```

### **Étape 3: Tester la Connexion**
```bash
# Test simple
curl http://localhost:3000/health

# Test avec authentification (remplacer YOUR_TOKEN)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/saved-jobs
```

## 🚨 **ERREURS COURANTES**

### **1. "Backend non accessible"**
- **Cause** : Backend pas démarré
- **Solution** : `cd backend && npm start`

### **2. "CORS error"**
- **Cause** : CORS non configuré
- **Solution** : Vérifier la configuration CORS dans `backend/src/app.js`

### **3. "401 Unauthorized"**
- **Cause** : Token JWT invalide/expiré
- **Solution** : Se reconnecter ou vérifier le token

### **4. "500 Internal Server Error"**
- **Cause** : Erreur dans le backend
- **Solution** : Vérifier les logs du backend

## 🎯 **SOLUTION RAPIDE**

### **1. Ouvrir 2 Terminaux**

#### **Terminal 1 - Backend**
```bash
cd /home/harel/T-WEB-501-TLS_3/backend
npm start
```

#### **Terminal 2 - Frontend**
```bash
cd /home/harel/T-WEB-501-TLS_3/linkup-frontend
npm run dev
```

### **2. Vérifier les URLs**
- **Backend** : http://localhost:3000
- **Frontend** : http://localhost:3001

### **3. Tester l'Application**
- Aller sur http://localhost:3001
- Se connecter
- Aller sur le dashboard
- Vérifier que la section "Emplois sauvegardés" s'affiche

## ✅ **RÉSULTAT ATTENDU**

Une fois le backend démarré correctement :
- ✅ **Backend** : "Server running on port 3000"
- ✅ **Frontend** : "Ready - started server on 0.0.0.0:3001"
- ✅ **Dashboard** : Section "Emplois sauvegardés" avec les vraies données
- ✅ **Pas d'erreur** : Plus d'erreur "HTTP error! status: 500"

## 🆘 **SI LE PROBLÈME PERSISTE**

1. **Vérifier les logs** du backend pour voir l'erreur exacte
2. **Vérifier la base de données** Supabase
3. **Vérifier les variables d'environnement**
4. **Redémarrer** les deux serveurs

**L'erreur vient du fait que le backend n'est pas accessible !** 🎯
