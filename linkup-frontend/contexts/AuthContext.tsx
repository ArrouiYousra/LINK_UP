/**
 * ========================================
 * CONTEXTE D'AUTHENTIFICATION - AUTHCONTEXT
 * ========================================
 * 
 * 🎯 OBJECTIF :
 * Gestion centralisée de l'authentification utilisateur
 * Support des rôles : postulant, company, admin
 * Persistance des données via localStorage
 * 
 * 🏗️ ARCHITECTURE :
 * - Context API React pour l'état global
 * - localStorage pour la persistance
 * - Types TypeScript stricts
 * 
 * 🔐 FONCTIONNALITÉS :
 * - Connexion/Déconnexion
 * - Gestion des rôles utilisateur
 * - Persistance de session
 * - Validation des données
 * 
 * 📱 UTILISATION :
 * - Wrapper de l'application avec AuthProvider
 * - Hook useAuth() pour accéder au contexte
 * - Redirection automatique selon le rôle
 */

"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

// ========================================
// INTERFACES TYPESCRIPT
// ========================================

/**
 * Interface utilisateur avec tous les champs nécessaires
 * @interface User
 */
export interface User {
  /** Identifiant unique de l'utilisateur */
  id_user: string;
  /** Prénom de l'utilisateur */
  firstname: string;
  /** Nom de famille de l'utilisateur */
  lastname: string;
  /** Email de l'utilisateur (utilisé pour la connexion) */
  email: string;
  /** Rôle de l'utilisateur : user, company, ou admin */
  role: 'user' | 'company' | 'admin';
  /** Date de création du compte */
  created_at?: string;
  /** Date de naissance (optionnel) */
  birth_date?: string;
  /** Numéro de téléphone (optionnel) */
  phone?: string;
}

/**
 * Interface du contexte d'authentification
 * @interface AuthContextType
 */
interface AuthContextType {
  /** Utilisateur actuellement connecté (null si non connecté) */
  user: User | null;
  /** Indique si l'utilisateur est authentifié */
  isAuthenticated: boolean;
  /** Indique si le chargement est en cours */
  isLoading: boolean;
  /** Fonction de connexion */
  login: (email: string, password: string) => Promise<boolean>;
  /** Fonction de déconnexion */
  logout: () => void;
  /** Fonction de mise à jour des données utilisateur */
  updateUser: (userData: Partial<User>) => void;
}

// ========================================
// CRÉATION DU CONTEXTE
// ========================================

/**
 * Contexte React pour l'authentification
 * Utilisé par le hook useAuth() pour accéder aux données d'authentification
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const checkAuth = () => {
      try {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          // Vérification plus stricte : l'utilisateur doit avoir TOUS les champs requis
          // ET ne pas être un utilisateur de test
          if (userData && 
              userData.id_user && 
              userData.email && 
              userData.firstname && 
              userData.lastname &&
              userData.role &&
              userData.id_user !== 'user-123' && // Exclure l'utilisateur de test
              userData.firstname !== 'Jean' && // Exclure les données de test
              userData.lastname !== 'Dupont' &&
              userData.id_user.startsWith('user-') && // S'assurer que c'est un ID valide
              userData.id_user.length > 10) { // ID doit être assez long
            setUser(userData);
          } else {
            // Nettoyer les données invalides ou de test
            localStorage.removeItem('user');
            localStorage.removeItem('profileCompleted');
            localStorage.removeItem('userSkills');
          }
        }
      } catch (error) {
        // Erreur lors de la vérification de l'authentification
        // Nettoyer toutes les données d'authentification
        localStorage.removeItem('user');
        localStorage.removeItem('profileCompleted');
        localStorage.removeItem('userSkills');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  /**
   * ========================================
   * FONCTION DE CONNEXION
   * ========================================
   * 
   * @param email - Email de l'utilisateur
   * @param password - Mot de passe (non utilisé en mode démo)
   * @returns Promise<boolean> - true si connexion réussie, false sinon
   */
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // ========================================
      // VÉRIFICATION DE L'UTILISATEUR EXISTANT
      // ========================================
      
      const existingUser = localStorage.getItem('user');
      let userToLogin: User;
      
      if (existingUser) {
        // Utiliser l'utilisateur existant si l'email correspond
        const userData = JSON.parse(existingUser);
        if (userData.email === email) {
          userToLogin = userData;
        } else {
          // Email différent : retourner false pour éviter la confusion
          console.log('Email ne correspond pas à l\'utilisateur existant');
          return false;
        }
      } else {
        // Aucun utilisateur existant : retourner false
        console.log('Aucun utilisateur trouvé pour cet email');
        return false;
      }

      // ========================================
      // SIMULATION D'AUTHENTIFICATION
      // ========================================
      
      // Simuler un délai d'authentification (1 seconde)
      await new Promise(resolve => setTimeout(resolve, 1000));

      // ========================================
      // MISE À JOUR DE L'ÉTAT ET PERSISTANCE
      // ========================================
      
      setUser(userToLogin);
      localStorage.setItem('user', JSON.stringify(userToLogin));
      return true;
      
    } catch (error) {
      // ========================================
      // GESTION D'ERREUR
      // ========================================
      
      console.error('Erreur lors de la connexion:', error);
      return false;
    }
  };

  /**
   * ========================================
   * FONCTION DE DÉCONNEXION
   * ========================================
   * 
   * Nettoie toutes les données d'authentification et redirige vers l'accueil
   */
  const logout = () => {
    // ========================================
    // NETTOYAGE DE L'ÉTAT
    // ========================================
    
    setUser(null);
    
    // ========================================
    // NETTOYAGE DU LOCALSTORAGE
    // ========================================
    
    localStorage.removeItem('user');
    localStorage.removeItem('profileCompleted');
    localStorage.removeItem('userSkills');
    
    // ========================================
    // REDIRECTION
    // ========================================
    
    // Rediriger vers la page d'accueil
    window.location.href = '/';
  };

  /**
   * ========================================
   * FONCTION DE MISE À JOUR UTILISATEUR
   * ========================================
   * 
   * @param userData - Données partielles à mettre à jour
   */
  const updateUser = (userData: Partial<User>) => {
    if (user) {
      // ========================================
      // FUSION DES DONNÉES
      // ========================================
      
      const updatedUser = { ...user, ...userData };
      
      // ========================================
      // MISE À JOUR DE L'ÉTAT ET PERSISTANCE
      // ========================================
      
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  // ========================================
  // VALEUR DU CONTEXTE
  // ========================================
  
  const value: AuthContextType = {
    user,
    isAuthenticated: !!user, // Convertit en boolean
    isLoading,
    login,
    logout,
    updateUser
  };

  // ========================================
  // RENDU DU PROVIDER
  // ========================================
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * ========================================
 * HOOK D'UTILISATION DU CONTEXTE
 * ========================================
 * 
 * Hook personnalisé pour accéder au contexte d'authentification
 * Vérifie que le hook est utilisé dans un AuthProvider
 * 
 * @returns AuthContextType - Contexte d'authentification
 * @throws Error si utilisé en dehors d'un AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  
  return context;
}
