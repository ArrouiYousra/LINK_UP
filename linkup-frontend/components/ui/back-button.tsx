/**
 * Composant BackButton - Bouton de retour intelligent
 */

"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  fallbackPath?: string;
  className?: string;
}

export function BackButton({ 
  fallbackPath, 
  className
}: BackButtonProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const handleBack = () => {
    console.log('🔙 BackButton clicked!', { 
      fallbackPath, 
      isAuthenticated,
      historyLength: window?.history?.length,
      referrer: document?.referrer,
      currentUrl: window?.location?.href
    });
    
    // Essayer d'abord d'utiliser l'historique du navigateur
    if (window?.history?.length > 1) {
      console.log('📖 Using browser history back');
      window.history.back();
    } else {
      // Si pas d'historique, utiliser le fallback
      if (fallbackPath) {
        console.log('📍 Using fallback path:', fallbackPath);
        router.push(fallbackPath);
      } else {
        // Si authentifié, aller au dashboard, sinon à l'accueil
        if (isAuthenticated) {
          console.log('✅ User authenticated, going to dashboard');
          router.push('/dashboard');
        } else {
          console.log('❌ User not authenticated, going to home');
          router.push('/');
        }
      }
    }
  };

  return (
    <button 
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handleBack();
      }}
      className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-gray-100 hover:text-gray-900 h-10 w-10 border border-gray-300 bg-white ${className || ''}`}
      type="button"
      title="Retour"
    >
      <ArrowLeft className="h-5 w-5" />
    </button>
  );
}
