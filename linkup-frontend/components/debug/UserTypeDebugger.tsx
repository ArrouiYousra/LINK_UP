/**
 * Composant de débogage pour tester la gestion des types d'utilisateurs
 * À supprimer en production
 */

"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useUserType } from "@/hooks/use-user-type";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function UserTypeDebugger() {
  const { user, isAuthenticated } = useAuth();
  const { userType, isCompany, isUser, isAdmin, isLoading } = useUserType();

  const clearStorage = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('companyProfile');
    localStorage.removeItem('profileCompleted');
    localStorage.removeItem('userSkills');
    window.location.reload();
  };

  const createTestCandidate = () => {
    const testUser = {
      id_user: `user-${Date.now()}-user`,
      firstname: 'Jean',
      lastname: 'Dupont',
      email: 'jean.dupont@test.com',
      role: 'user',
      created_at: new Date().toISOString(),
      birth_date: '1990-01-01',
      phone: '+33123456789'
    };
    localStorage.setItem('user', JSON.stringify(testUser));
    
    // Redirection directe vers le dashboard utilisateur
    window.location.href = '/dashboard';
  };

  const createTestCompany = () => {
    const testUser = {
      id_user: `user-${Date.now()}${Math.random().toString(36).substr(2, 9)}-company`,
      firstname: 'Marie',
      lastname: 'Martin',
      email: 'contact@techcorp.com',
      role: 'company',
      created_at: new Date().toISOString(),
      birth_date: '1985-05-15',
      phone: '+33987654321'
    };
    
    console.log('🐛 DEBUG: Création entreprise:', testUser);
    console.log('🐛 DEBUG: Longueur ID:', testUser.id_user.length);
    localStorage.setItem('user', JSON.stringify(testUser));
    
    // Vérifier que c'est bien sauvegardé
    const saved = localStorage.getItem('user');
    console.log('🐛 DEBUG: Données sauvegardées:', saved);
    
    // Redirection directe vers le dashboard entreprise
    window.location.href = '/company-dashboard';
  };

  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <Card className="fixed bottom-4 right-4 w-80 z-50 bg-yellow-50 border-yellow-200">
      <CardHeader>
        <CardTitle className="text-sm text-yellow-800">🐛 Debug - Types d'Utilisateurs</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-xs space-y-1">
          <div><strong>Authentifié:</strong> {isAuthenticated ? '✅' : '❌'}</div>
          <div><strong>Type d'utilisateur:</strong> {userType || 'null'}</div>
          <div><strong>Est une entreprise:</strong> {isCompany ? '✅' : '❌'}</div>
          <div><strong>Est un utilisateur:</strong> {isUser ? '✅' : '❌'}</div>
          <div><strong>Est admin:</strong> {isAdmin ? '✅' : '❌'}</div>
          <div><strong>Chargement:</strong> {isLoading ? '⏳' : '✅'}</div>
        </div>
        
        <div className="text-xs">
          <strong>Données utilisateur:</strong>
          <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto max-h-20">
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>

        <div className="flex flex-col gap-2">
          <Button size="sm" onClick={createTestCandidate} className="text-xs">
            Créer Utilisateur Test
          </Button>
          <Button size="sm" onClick={createTestCompany} className="text-xs">
            Créer Entreprise Test
          </Button>
          <Button size="sm" variant="destructive" onClick={clearStorage} className="text-xs">
            Nettoyer Storage
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
