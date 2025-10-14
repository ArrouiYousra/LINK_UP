/**
 * Hook pour gérer la détection du type d'utilisateur
 * Centralise la logique de détection entre candidat et entreprise
 */

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export type UserType = 'candidate' | 'company' | 'admin' | null;

export function useUserType() {
  const [userType, setUserType] = useState<UserType>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const detectUserType = () => {
      if (!isAuthenticated) {
        setUserType(null);
        setIsLoading(false);
        return;
      }

      try {
        // Priorité 1: Utiliser les données du contexte AuthContext
        if (user?.role) {
          setUserType(user.role as UserType);
          setIsLoading(false);
          return;
        }

        // Priorité 2: Fallback vers localStorage
        if (typeof window !== 'undefined') {
          const userData = localStorage.getItem('user');
          if (userData) {
            const parsedUser = JSON.parse(userData);
            setUserType(parsedUser.role as UserType);
          } else {
            setUserType(null);
          }
        }
      } catch (error) {
        console.error('Erreur lors de la détection du type d\'utilisateur:', error);
        setUserType(null);
      } finally {
        setIsLoading(false);
      }
    };

    detectUserType();
  }, [user, isAuthenticated]);

  const isCompany = userType === 'company';
  const isCandidate = userType === 'candidate';
  const isAdmin = userType === 'admin';

  return {
    userType,
    isCompany,
    isCandidate,
    isAdmin,
    isLoading
  };
}


