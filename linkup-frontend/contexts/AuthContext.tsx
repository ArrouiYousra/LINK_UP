"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

// Types pour l'authentification
export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: 'candidate' | 'recruiter' | 'admin';
  profile_picture?: string;
  profile_completed?: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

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
              userData.id && 
              userData.email && 
              userData.first_name && 
              userData.last_name &&
              userData.role &&
              userData.id !== 'user-123' && // Exclure l'utilisateur de test
              userData.first_name !== 'Jean' && // Exclure les données de test
              userData.last_name !== 'Dupont' &&
              userData.id.startsWith('user-') && // S'assurer que c'est un ID valide
              userData.id.length > 10) { // ID doit être assez long
            setUser(userData);
          } else {
            // Nettoyer les données invalides ou de test
            localStorage.removeItem('user');
            localStorage.removeItem('profileCompleted');
            localStorage.removeItem('userSkills');
          }
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de l\'authentification:', error);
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

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Simulation d'une authentification
      // Dans une vraie app, ceci ferait un appel API
      const mockUser: User = {
        id: `user-${Date.now()}`, // ID unique pour éviter les conflits
        first_name: 'Utilisateur',
        last_name: 'Test',
        email: email,
        role: 'candidate',
        profile_picture: 'https://i.pravatar.cc/150?img=1',
        profile_completed: false
      };

      // Simuler un délai d'authentification
      await new Promise(resolve => setTimeout(resolve, 1000));

      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return true;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    // Nettoyer toutes les données d'authentification
    localStorage.removeItem('user');
    localStorage.removeItem('profileCompleted');
    localStorage.removeItem('userSkills');
    // Rediriger vers la page d'accueil
    window.location.href = '/';
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
}
