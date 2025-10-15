# 🍪 Implémentation Backend - Gestion des Cookies LinkUp

## 📋 **Vue d'ensemble**

Ce document détaille l'implémentation backend pour la gestion des cookies dans l'application LinkUp, en conformité avec le RGPD et les bonnes pratiques de sécurité.

## 🛠️ **Installation des Dépendances**

```bash
# Dépendances principales
npm install express-session cookie-parser express-rate-limit helmet

# Dépendances de développement
npm install @types/express-session @types/cookie-parser --save-dev
```

## 🗄️ **Structure de la Base de Données**

### **Table `user_cookie_preferences`**
```sql
CREATE TABLE user_cookie_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  necessary BOOLEAN DEFAULT true,
  analytics BOOLEAN DEFAULT false,
  preferences BOOLEAN DEFAULT false,
  marketing BOOLEAN DEFAULT false,
  consent_date TIMESTAMP DEFAULT NOW(),
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### **Table `cookie_consent_logs`**
```sql
CREATE TABLE cookie_consent_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  session_id VARCHAR(255),
  consent_type VARCHAR(50), -- 'initial', 'update', 'withdrawal'
  preferences JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## ⚙️ **Configuration Express**

### **1. Configuration de Base**
```javascript
const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

const app = express();

// Middleware de sécurité
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Parser des cookies
app.use(cookieParser());

// Configuration des sessions
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 24 * 60 * 60 * 1000 // 24h
  }
}));

// Rate limiting pour les API de cookies
const cookieRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 requêtes par IP
  message: 'Trop de tentatives de modification des préférences cookies'
});
```

### **2. Variables d'Environnement**
```env
# .env
SESSION_SECRET=your-super-secret-session-key-here
COOKIE_DOMAIN=.linkup.com
COOKIE_SECURE=true
COOKIE_SAME_SITE=strict
NODE_ENV=production
```

## 🔐 **Gestion Sécurisée des Cookies**

### **Fonction Helper pour les Cookies**
```javascript
/**
 * Définit les cookies selon les préférences utilisateur
 * @param {Response} res - Objet response Express
 * @param {Object} preferences - Préférences de cookies
 */
function setCookiesBasedOnPreferences(res, preferences) {
  // Cookies nécessaires (toujours définis)
  res.cookie('session_id', generateSessionId(), {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === 'true',
    sameSite: process.env.COOKIE_SAME_SITE || 'strict',
    maxAge: 24 * 60 * 60 * 1000, // 24h
    domain: process.env.COOKIE_DOMAIN
  });
  
  // Cookies analytiques
  if (preferences.analytics) {
    res.cookie('_ga', generateAnalyticsId(), {
      httpOnly: false, // Google Analytics a besoin d'accès JS
      secure: process.env.COOKIE_SECURE === 'true',
      sameSite: 'lax',
      maxAge: 2 * 365 * 24 * 60 * 60 * 1000, // 2 ans
      domain: process.env.COOKIE_DOMAIN
    });
  }
  
  // Cookies de préférences
  if (preferences.preferences) {
    res.cookie('user_preferences', JSON.stringify({
      theme: 'light',
      language: 'fr',
      timezone: 'Europe/Paris'
    }), {
      httpOnly: false,
      secure: process.env.COOKIE_SECURE === 'true',
      sameSite: 'strict',
      maxAge: 365 * 24 * 60 * 60 * 1000, // 1 an
      domain: process.env.COOKIE_DOMAIN
    });
  }
  
  // Cookies marketing
  if (preferences.marketing) {
    res.cookie('marketing_campaign', generateCampaignId(), {
      httpOnly: false,
      secure: process.env.COOKIE_SECURE === 'true',
      sameSite: 'lax',
      maxAge: 180 * 24 * 60 * 60 * 1000, // 6 mois
      domain: process.env.COOKIE_DOMAIN
    });
  }
}

/**
 * Génère un ID de session unique
 */
function generateSessionId() {
  return 'sess_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

/**
 * Génère un ID analytics unique
 */
function generateAnalyticsId() {
  return 'GA1.2.' + Math.random().toString(36).substr(2, 9) + '.' + Date.now();
}

/**
 * Génère un ID de campagne marketing
 */
function generateCampaignId() {
  return 'camp_' + Math.random().toString(36).substr(2, 9);
}

/**
 * Retourne les préférences par défaut
 */
function getDefaultPreferences() {
  return {
    necessary: true,
    analytics: false,
    preferences: false,
    marketing: false
  };
}
```

## 🛡️ **Middleware de Vérification**

### **Vérification des Consentements**
```javascript
/**
 * Middleware pour vérifier les consentements cookies
 * @param {string} requiredType - Type de cookie requis
 */
const checkCookieConsent = (requiredType) => {
  return (req, res, next) => {
    const consent = req.cookies.cookie_consent;
    
    if (!consent) {
      return res.status(403).json({ 
        error: 'Consentement requis',
        redirect: '/cookies',
        message: 'Vous devez accepter les cookies pour accéder à cette fonctionnalité'
      });
    }
    
    try {
      const preferences = JSON.parse(consent);
      
      if (!preferences[requiredType]) {
        return res.status(403).json({ 
          error: `Consentement ${requiredType} requis`,
          message: `Vous devez accepter les cookies ${requiredType} pour accéder à cette fonctionnalité`
        });
      }
      
      next();
    } catch (error) {
      return res.status(400).json({ 
        error: 'Format de consentement invalide' 
      });
    }
  };
};

// Utilisation du middleware
app.use('/api/analytics', checkCookieConsent('analytics'));
app.use('/api/marketing', checkCookieConsent('marketing'));
app.use('/api/tracking', checkCookieConsent('analytics'));
```

## 📡 **API Endpoints**

### **1. Sauvegarde des Préférences**
```javascript
/**
 * POST /api/cookie-preferences
 * Sauvegarde les préférences de cookies de l'utilisateur
 */
app.post('/api/cookie-preferences', cookieRateLimit, async (req, res) => {
  try {
    const { preferences } = req.body;
    const userId = req.user?.id;
    const sessionId = req.sessionID;
    
    // Validation des préférences
    const validPreferences = {
      necessary: true, // Toujours true
      analytics: Boolean(preferences.analytics),
      preferences: Boolean(preferences.preferences),
      marketing: Boolean(preferences.marketing)
    };
    
    // Sauvegarder en base de données
    if (userId) {
      await UserCookiePreferences.upsert({
        userId,
        ...validPreferences,
        consentDate: new Date(),
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });
    }
    
    // Logger le consentement
    await CookieConsentLog.create({
      userId,
      sessionId,
      consentType: 'update',
      preferences: validPreferences,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });
    
    // Définir les cookies selon les préférences
    setCookiesBasedOnPreferences(res, validPreferences);
    
    // Cookie de consentement global
    res.cookie('cookie_consent', JSON.stringify(validPreferences), {
      httpOnly: false,
      secure: process.env.COOKIE_SECURE === 'true',
      sameSite: 'strict',
      maxAge: 365 * 24 * 60 * 60 * 1000, // 1 an
      domain: process.env.COOKIE_DOMAIN
    });
    
    res.json({ 
      success: true, 
      message: 'Préférences sauvegardées avec succès',
      preferences: validPreferences
    });
    
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des préférences:', error);
    res.status(500).json({ 
      error: 'Erreur interne du serveur',
      message: 'Impossible de sauvegarder les préférences'
    });
  }
});
```

### **2. Récupération des Préférences**
```javascript
/**
 * GET /api/cookie-preferences
 * Récupère les préférences de cookies de l'utilisateur
 */
app.get('/api/cookie-preferences', async (req, res) => {
  try {
    const userId = req.user?.id;
    
    if (userId) {
      const preferences = await UserCookiePreferences.findOne({
        where: { userId }
      });
      
      if (preferences) {
        res.json({
          necessary: preferences.necessary,
          analytics: preferences.analytics,
          preferences: preferences.preferences,
          marketing: preferences.marketing,
          consentDate: preferences.consentDate
        });
      } else {
        res.json(getDefaultPreferences());
      }
    } else {
      // Utilisateur non connecté - retourner les préférences par défaut
      res.json(getDefaultPreferences());
    }
  } catch (error) {
    console.error('Erreur lors de la récupération des préférences:', error);
    res.status(500).json({ 
      error: 'Erreur interne du serveur' 
    });
  }
});
```

### **3. Révocation du Consentement**
```javascript
/**
 * DELETE /api/cookie-preferences
 * Révoque le consentement et supprime les cookies
 */
app.delete('/api/cookie-preferences', cookieRateLimit, async (req, res) => {
  try {
    const userId = req.user?.id;
    const sessionId = req.sessionID;
    
    // Supprimer toutes les préférences
    if (userId) {
      await UserCookiePreferences.destroy({ where: { userId } });
    }
    
    // Supprimer tous les cookies non-nécessaires
    res.clearCookie('_ga', { domain: process.env.COOKIE_DOMAIN });
    res.clearCookie('user_preferences', { domain: process.env.COOKIE_DOMAIN });
    res.clearCookie('marketing_campaign', { domain: process.env.COOKIE_DOMAIN });
    res.clearCookie('cookie_consent', { domain: process.env.COOKIE_DOMAIN });
    
    // Logger la révocation
    await CookieConsentLog.create({
      userId,
      sessionId,
      consentType: 'withdrawal',
      preferences: null,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });
    
    res.json({ 
      success: true, 
      message: 'Consentement révoqué avec succès' 
    });
    
  } catch (error) {
    console.error('Erreur lors de la révocation:', error);
    res.status(500).json({ 
      error: 'Erreur interne du serveur' 
    });
  }
});
```

### **4. Export des Données Utilisateur (RGPD)**
```javascript
/**
 * GET /api/user-data-export
 * Exporte toutes les données utilisateur (droit à la portabilité)
 */
app.get('/api/user-data-export', async (req, res) => {
  try {
    const userId = req.user?.id;
    
    if (!userId) {
      return res.status(401).json({ error: 'Non authentifié' });
    }
    
    // Récupérer toutes les données utilisateur
    const userData = await User.findByPk(userId, {
      include: [
        { model: UserCookiePreferences },
        { model: CookieConsentLog }
      ]
    });
    
    // Formater les données pour l'export
    const exportData = {
      user: {
        id: userData.id,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        createdAt: userData.createdAt
      },
      cookiePreferences: userData.UserCookiePreferences,
      consentHistory: userData.CookieConsentLogs,
      exportDate: new Date().toISOString()
    };
    
    res.json(exportData);
    
  } catch (error) {
    console.error('Erreur lors de l\'export:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
});
```

## 🔍 **Monitoring et Logs**

### **Middleware de Logging**
```javascript
/**
 * Middleware pour logger les accès aux cookies
 */
const cookieAccessLogger = (req, res, next) => {
  const originalSend = res.send;
  
  res.send = function(data) {
    // Logger l'accès aux cookies
    console.log({
      timestamp: new Date().toISOString(),
      method: req.method,
      url: req.url,
      userAgent: req.get('User-Agent'),
      ip: req.ip,
      cookies: req.cookies,
      userId: req.user?.id
    });
    
    originalSend.call(this, data);
  };
  
  next();
};

// Appliquer le middleware
app.use('/api', cookieAccessLogger);
```

### **Métriques de Conformité**
```javascript
/**
 * GET /api/admin/cookie-metrics
 * Métriques pour le monitoring RGPD (admin uniquement)
 */
app.get('/api/admin/cookie-metrics', async (req, res) => {
  try {
    // Vérifier les droits admin
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Accès non autorisé' });
    }
    
    const metrics = {
      totalConsents: await CookieConsentLog.count(),
      consentByType: await CookieConsentLog.findAll({
        attributes: [
          'consentType',
          [sequelize.fn('COUNT', sequelize.col('id')), 'count']
        ],
        group: ['consentType']
      }),
      recentConsents: await CookieConsentLog.findAll({
        where: {
          createdAt: {
            [Op.gte]: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 7 derniers jours
          }
        },
        order: [['createdAt', 'DESC']],
        limit: 100
      })
    };
    
    res.json(metrics);
    
  } catch (error) {
    console.error('Erreur lors de la récupération des métriques:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
});
```

## 🧪 **Tests**

### **Tests Unitaires**
```javascript
// tests/cookie-preferences.test.js
const request = require('supertest');
const app = require('../app');

describe('Cookie Preferences API', () => {
  test('POST /api/cookie-preferences - Sauvegarde des préférences', async () => {
    const preferences = {
      necessary: true,
      analytics: true,
      preferences: false,
      marketing: true
    };
    
    const response = await request(app)
      .post('/api/cookie-preferences')
      .send({ preferences })
      .expect(200);
    
    expect(response.body.success).toBe(true);
    expect(response.body.preferences).toEqual(preferences);
  });
  
  test('GET /api/cookie-preferences - Récupération des préférences', async () => {
    const response = await request(app)
      .get('/api/cookie-preferences')
      .expect(200);
    
    expect(response.body).toHaveProperty('necessary');
    expect(response.body).toHaveProperty('analytics');
    expect(response.body).toHaveProperty('preferences');
    expect(response.body).toHaveProperty('marketing');
  });
  
  test('DELETE /api/cookie-preferences - Révocation du consentement', async () => {
    const response = await request(app)
      .delete('/api/cookie-preferences')
      .expect(200);
    
    expect(response.body.success).toBe(true);
  });
});
```

## 📋 **Checklist de Déploiement**

### **Avant le Déploiement :**
- [ ] Variables d'environnement configurées
- [ ] Base de données migrée
- [ ] Tests unitaires passent
- [ ] Cookies sécurisés (httpOnly, secure, sameSite)
- [ ] Rate limiting configuré
- [ ] Logs d'audit fonctionnels

### **Après le Déploiement :**
- [ ] Vérifier les cookies dans le navigateur
- [ ] Tester la sauvegarde des préférences
- [ ] Vérifier la révocation du consentement
- [ ] Monitorer les logs d'audit
- [ ] Vérifier la conformité RGPD

## 🚨 **Points d'Attention**

### **Sécurité :**
- ✅ Toujours utiliser `httpOnly: true` pour les cookies sensibles
- ✅ Activer `secure: true` en production
- ✅ Utiliser `sameSite: 'strict'` pour la protection CSRF
- ✅ Implémenter le rate limiting
- ✅ Logger tous les accès aux cookies

### **RGPD :**
- ✅ Consentement explicite avant tout cookie non-nécessaire
- ✅ Granularité des consentements
- ✅ Possibilité de révocation
- ✅ Audit trail complet
- ✅ Durées de conservation respectées

### **Performance :**
- ✅ Minimiser le nombre de cookies
- ✅ Optimiser les tailles des cookies
- ✅ Utiliser des domaines appropriés
- ✅ Implémenter la compression

## 📞 **Support**

Pour toute question concernant cette implémentation, contactez l'équipe de développement frontend.

---

**Version :** 1.0  
**Date :** 13 Octobre 2025  
**Auteur :** Équipe LinkUp Frontend
