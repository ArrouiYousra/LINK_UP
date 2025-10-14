/**
 * Hook pour gérer les redirections selon le type d'utilisateur
 * Centralise toute la logique de redirection
 */

import { useRouter } from 'next/navigation';

export function useRedirect() {
  const router = useRouter();

  const redirectToDashboard = (userRole?: string, fallbackPath?: string) => {
    // Détecter le rôle depuis localStorage si pas fourni
    let role = userRole;
    if (!role && typeof window !== 'undefined') {
      try {
        const userData = localStorage.getItem('user');
        console.log('🐛 DEBUG: Données utilisateur dans redirectToDashboard:', userData);
        if (userData) {
          const user = JSON.parse(userData);
          role = user.role;
          console.log('🐛 DEBUG: Rôle extrait:', role);
        }
      } catch (error) {
        console.error('Erreur lors de la lecture du rôle utilisateur:', error);
      }
    }

    // Rediriger selon le rôle
    const dashboardPath = role === 'company' ? '/company-dashboard' : '/dashboard';
    const finalPath = fallbackPath || dashboardPath;
    
    console.log(`🐛 DEBUG: Redirection vers: ${finalPath} (rôle: ${role})`);
    
    // Utiliser window.location.href pour une redirection plus fiable
    if (typeof window !== 'undefined') {
      window.location.href = finalPath;
    } else {
      router.push(finalPath);
    }
  };

  const redirectToLogin = (redirectPath?: string) => {
    const loginPath = redirectPath ? `/login?redirect=${redirectPath}` : '/login';
    router.push(loginPath);
  };

  return {
    redirectToDashboard,
    redirectToLogin
  };
}
