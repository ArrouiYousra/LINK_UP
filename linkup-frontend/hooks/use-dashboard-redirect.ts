/**
 * Hook pour la redirection automatique vers le bon dashboard
 * Gère la détection du type d'utilisateur et la redirection appropriée
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/api-client';

export function useDashboardRedirect() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    console.log('🔄 useDashboardRedirect - État:', { isLoading, isAuthenticated, isRedirecting, user: user ? { role: user.role, type: typeof user } : null });
    
    if (!isLoading && isAuthenticated && !isRedirecting) {
      setIsRedirecting(true);
      
      // Déterminer le type d'utilisateur et rediriger vers le bon dashboard
      let redirectPath = '/dashboard'; // Par défaut pour les utilisateurs
      
      if (user) {
        console.log('👤 Données utilisateur:', user);
        // Vérifier le rôle depuis les données utilisateur
        if (user.role === 'admin') {
          redirectPath = '/admin-dashboard';
          console.log('🛡️ Redirection admin vers:', redirectPath);
        } else if ('id_company' in user || 'recruiter_mail' in user || user.role === 'company') {
          // C'est une entreprise
          redirectPath = '/company-dashboard';
          console.log('🏢 Redirection entreprise vers:', redirectPath);
        } else if ('id_user' in user || user.role === 'user') {
          // C'est un utilisateur
          redirectPath = '/dashboard';
          console.log('👤 Redirection utilisateur vers:', redirectPath);
        } else {
          // Fallback: utiliser le token pour déterminer le rôle
          try {
            const token = apiClient.getToken();
            if (token) {
              const payload = JSON.parse(atob(token.split('.')[1]));
              console.log('🔐 Token payload:', payload);
              if (payload.role === 'admin') {
                redirectPath = '/admin-dashboard';
                console.log('🛡️ Redirection admin (token) vers:', redirectPath);
              } else if (payload.role === 'company') {
                redirectPath = '/company-dashboard';
                console.log('🏢 Redirection entreprise (token) vers:', redirectPath);
              } else {
                redirectPath = '/dashboard';
                console.log('👤 Redirection utilisateur (token) vers:', redirectPath);
              }
            }
          } catch (error) {
            console.error('Erreur lors de la lecture du token:', error);
            redirectPath = '/dashboard'; // Fallback par défaut
          }
        }
      } else {
        console.log('❌ Aucune donnée utilisateur disponible');
      }
      
      console.log('🎯 Redirection finale vers:', redirectPath);
      router.push(redirectPath);
    } else if (!isLoading && !isAuthenticated) {
      // Utilisateur non connecté, rediriger vers le dashboard par défaut
      console.log('🚫 Utilisateur non connecté, redirection vers /dashboard');
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, user, router, isRedirecting]);

  return { isRedirecting };
}
