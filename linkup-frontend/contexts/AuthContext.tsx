
/**
 * ========================================
 * CONTEXTE D'AUTHENTIFICATION - AUTHCONTEXT
 * ========================================
 * 
 * 🎯 OBJECTIF :
 * Gestion centralisée de l'authentification utilisateur
 * Support des rôles : user, company, admin
 * Intégration avec l'API backend
 * 
 * 🏗️ ARCHITECTURE :
 * - Context API React pour l'état global
 * - API Client pour les requêtes backend
 * - Types TypeScript stricts
 * 
 * 🔐 FONCTIONNALITÉS :
 * - Connexion/Déconnexion utilisateurs et entreprises
 * - Gestion des rôles utilisateur
 * - Persistance de session via JWT
 * - Validation des données
 * 
 * 📱 UTILISATION :
 * - Wrapper de l'application avec AuthProvider
 * - Hook useAuth() pour accéder au contexte
 * - Redirection automatique selon le rôle
 */

"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import { User, Company } from '@/types/api';
import { useToast } from '@/hooks/use-toast';

// ========================================
// INTERFACES TYPESCRIPT
// ========================================

// Types importés depuis l'API
export type { User, Company } from '@/types/api';

/**
 * Interface du contexte d'authentification
 * @interface AuthContextType
 */
interface AuthContextType {
  /** Utilisateur actuellement connecté (null si non connecté) */
  user: User | Company | null;
  /** Indique si l'utilisateur est authentifié */
  isAuthenticated: boolean;
  /** Indique si le chargement est en cours */
  isLoading: boolean;
  /** Fonction de connexion utilisateur */
  login: (email: string, password: string) => Promise<boolean>;
  /** Fonction de connexion entreprise */
  loginCompany: (recruiter_mail: string, password: string) => Promise<boolean>;
  /** Fonction de déconnexion */
  logout: () => void;
  /** Fonction de mise à jour des données utilisateur */
  updateUser: (userData: Partial<User | Company>) => void;
  /** Fonction de rafraîchissement du profil */
  refreshUser: () => Promise<void>;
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
  const [user, setUser] = useState<User | Company | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = apiClient.getToken();
        
        if (process.env.NODE_ENV === 'development') {
          console.log('🔐 Vérification auth au chargement - Token présent:', !!token);
        }
        
        if (!token) {
          setUser(null);
          setIsLoading(false);
          return;
        }

        // Décoder le token pour déterminer le type d'utilisateur
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          const userRole = payload.role;
          
          if (process.env.NODE_ENV === 'development') {
            console.log('🔐 Token décodé - Role:', userRole, 'User ID:', payload.sub);
          }
          
          if (userRole === 'admin') {
            // Pour les admins, récupérer les données utilisateur mais avec le rôle admin
            const response = await apiClient.getCurrentUser();
            if (response.success && response.data) {
              // S'assurer que le rôle est bien 'admin'
              const adminUser = { ...response.data, role: 'admin' };
              setUser(adminUser);
              if (process.env.NODE_ENV === 'development') {
                console.log('✅ Admin connecté automatiquement:', adminUser.firstname);
              }
            } else {
              apiClient.logout();
              setUser(null);
            }
          } else if (userRole === 'company') {
            const response = await apiClient.getCurrentCompany();
            if (response.success && response.data) {
              setUser(response.data);
              if (process.env.NODE_ENV === 'development') {
                console.log('✅ Entreprise connectée automatiquement:', response.data.name);
              }
            } else {
              apiClient.logout();
              setUser(null);
            }
          } else {
            // Utilisateur normal
            const response = await apiClient.getCurrentUser();
            if (response.success && response.data) {
              setUser(response.data);
              if (process.env.NODE_ENV === 'development') {
                console.log('✅ Utilisateur connecté automatiquement:', response.data.firstname);
              }
            } else {
              apiClient.logout();
              setUser(null);
            }
          }
        } catch (tokenError) {
          console.error('Token invalide:', tokenError);
          apiClient.logout();
          setUser(null);
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de l\'authentification:', error);
        apiClient.logout();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  /**
   * ========================================
   * FONCTION DE CONNEXION UTILISATEUR
   * ========================================
   * 
   * @param email - Email de l'utilisateur
   * @param password - Mot de passe
   * @returns Promise<boolean> - true si connexion réussie, false sinon
   */
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // Nettoyer tout token existant avant la tentative de connexion
      apiClient.clearToken();
      
      const response = await apiClient.loginUser({ email, password });
      
      if (response.success && response.data && response.data.token) {
        // Le token est automatiquement stocké par apiClient.loginUser()
        // Utiliser les données utilisateur de la réponse de connexion
        if (response.data.user) {
          // S'assurer que le rôle est correctement propagé
          const userWithRole = { ...response.data.user, role: response.data.user.role };
          setUser(userWithRole);
          
          toast({
            title: 'Connexion réussie',
            description: `Bienvenue ${response.data.user.firstname || 'utilisateur'} !`,
            variant: 'default',
          });
          
          return true;
        } else {
          // Fallback : récupérer les infos utilisateur si pas dans la réponse
          try {
            const userResponse = await apiClient.getCurrentUser();
            if (userResponse.success && userResponse.data) {
              setUser(userResponse.data);
              
              toast({
                title: 'Connexion réussie',
                description: `Bienvenue ${userResponse.data.firstname || 'utilisateur'} !`,
                variant: 'default',
              });
              
              return true;
            }
          } catch (userError) {
            console.error('Erreur lors de la récupération des infos utilisateur:', userError);
          }
          
          toast({
            title: 'Erreur de connexion',
            description: 'Impossible de récupérer les informations utilisateur',
            variant: 'destructive',
          });
          return false;
        }
      } else {
        // Nettoyer le token en cas d'échec
        apiClient.clearToken();
        toast({
          title: 'Erreur de connexion',
          description: response.error || 'Erreur lors de la connexion',
          variant: 'destructive',
        });
        return false;
      }
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      // Nettoyer le token en cas d'erreur
      apiClient.clearToken();
      const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la connexion';
      
      toast({
        title: 'Erreur de connexion',
        description: errorMessage,
        variant: 'destructive',
      });
      
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * ========================================
   * FONCTION DE CONNEXION ENTREPRISE
   * ========================================
   * 
   * @param recruiter_mail - Email du recruteur
   * @param password - Mot de passe
   * @returns Promise<boolean> - true si connexion réussie, false sinon
   */
  const loginCompany = async (recruiter_mail: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      const response = await apiClient.loginCompany({ recruiter_mail, password });
      
      if (response.success && response.data?.token) {
        // Utiliser les données entreprise de la réponse de connexion
        if (response.data.company) {
          setUser(response.data.company);
          
          toast({
            title: 'Connexion réussie',
            description: `Bienvenue ${response.data.company.name || 'entreprise'} !`,
            variant: 'default',
          });
          
          return true;
        } else {
          // Fallback : récupérer les infos entreprise si pas dans la réponse
          try {
            const companyResponse = await apiClient.getCurrentCompany();
            if (companyResponse.success && companyResponse.data) {
              setUser(companyResponse.data);
              
              toast({
                title: 'Connexion réussie',
                description: `Bienvenue ${companyResponse.data.name || 'entreprise'} !`,
                variant: 'default',
              });
              
              return true;
            }
          } catch (companyError) {
            console.error('Erreur lors de la récupération des infos entreprise:', companyError);
          }
        }
      } else {
        toast({
          title: 'Erreur de connexion',
          description: response.error || 'Erreur lors de la connexion',
          variant: 'destructive',
        });
        return false;
      }
    } catch (error) {
      console.error('Erreur lors de la connexion entreprise:', error);
      const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la connexion';
      
      toast({
        title: 'Erreur de connexion',
        description: errorMessage,
        variant: 'destructive',
      });
      
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * ========================================
   * FONCTION DE DÉCONNEXION DYNAMIQUE
   * ========================================
   * 
   * Nettoie toutes les données d'authentification et redirige vers l'accueil
   * Détecte automatiquement le type d'utilisateur pour utiliser la bonne route
   */
  const logout = async () => {
    try {
      // ========================================
      // DÉTECTION DU TYPE D'UTILISATEUR
      // ========================================
      
      let isCompany = false;
      
      if (user) {
        // Vérifier si c'est une entreprise
        isCompany = 'id_company' in user || 'recruiter_mail' in user;
      } else {
        // Fallback : vérifier le token pour déterminer le type
        const token = apiClient.getToken();
        if (token) {
          try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            isCompany = payload.role === 'company';
          } catch (error) {
            console.warn('Impossible de décoder le token pour la déconnexion');
          }
        }
      }
      
      // ========================================
      // APPEL DE LA BONNE ROUTE DE DÉCONNEXION
      // ========================================
      
      if (isCompany) {
        await apiClient.logoutCompany();
      } else {
        await apiClient.logout();
      }
      
      // ========================================
      // NETTOYAGE DE L'ÉTAT
      // ========================================
      
      setUser(null);
      
      toast({
        title: 'Déconnexion',
        description: 'Vous avez été déconnecté avec succès',
        variant: 'default',
      });
      
      // ========================================
      // REDIRECTION
      // ========================================
      
      // Rediriger vers la page d'accueil
      window.location.href = '/';
      
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      
      // En cas d'erreur, forcer le nettoyage côté client
      apiClient.setToken(null);
      setUser(null);
      
      toast({
        title: 'Déconnexion',
        description: 'Vous avez été déconnecté (nettoyage local)',
        variant: 'default',
      });
      
      window.location.href = '/';
    }
  };

  /**
   * ========================================
   * FONCTION DE MISE À JOUR UTILISATEUR
   * ========================================
   * 
   * @param userData - Données partielles à mettre à jour
   */
  const updateUser = (userData: Partial<User | Company>) => {
    if (user) {
      setUser({ ...user, ...userData });
    }
  };

  /**
   * ========================================
   * FONCTION DE RAFRAÎCHISSEMENT DU PROFIL
   * ========================================
   * 
   * Récupère les dernières données utilisateur depuis l'API
   */
  const refreshUser = async () => {
    try {
      const token = apiClient.getToken();
      if (!token) return;
      
      const payload = JSON.parse(atob(token.split('.')[1]));
      const userRole = payload.role;
      
      if (userRole === 'company') {
        const response = await apiClient.getCurrentCompany();
        if (response.success && response.data) {
          setUser(response.data);
        }
      } else {
        const response = await apiClient.getCurrentUser();
        if (response.success && response.data) {
          setUser(response.data);
        }
      }
    } catch (error) {
      console.error('Erreur lors du rafraîchissement du profil:', error);
    }
  };

  // ========================================
  // VALEUR DU CONTEXTE
  // ========================================
  
  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    loginCompany,
    logout,
    updateUser,
    refreshUser,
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
