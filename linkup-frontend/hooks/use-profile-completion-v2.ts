/**
 * Hook de complétion de profil - Version 2 (Propre et Logique)
 * 
 * PRINCIPES :
 * - Single Source of Truth : authUser uniquement
 * - Logique simple et claire
 * - Séparation des responsabilités
 * - Performance optimisée
 */

import { useState, useEffect, useMemo } from 'react';
import { useUpdateUser } from './use-api';
import { useAuth } from '@/contexts/AuthContext';

// Interface simplifiée et claire
export interface ProfileCompletionData {
  // Champs essentiels (obligatoires pour un profil complet)
  essential: {
    firstName: boolean;
    lastName: boolean;
    email: boolean;
    phone: boolean;
    bio: boolean;
    location: boolean;
    profilePicture: boolean;
    skills: boolean;
    jobTitle: boolean;
    experienceLevel: boolean;
  };
  
  // Champs bonus (optionnels mais recommandés)
  bonus: {
    description: boolean;
    website: boolean;
    portfolio: boolean;
    linkedin: boolean;
  };
}

export interface ProfileCompletionResult {
  // Pourcentage basé sur les champs essentiels uniquement
  essentialPercentage: number;
  
  // Pourcentage bonus (champs optionnels)
  bonusPercentage: number;
  
  // Pourcentage global (essentiel + bonus)
  overallPercentage: number;
  
  // Statut de complétion
  isComplete: boolean;
  
  // Prochaines étapes prioritaires
  nextSteps: string[];
  
  // Champs manquants
  missingEssential: string[];
  missingBonus: string[];
}

export function useProfileCompletionV2() {
  const { user: authUser } = useAuth();
  const updateUser = useUpdateUser();
  
  // Calculer la complétion basée sur authUser uniquement
  const completion = useMemo((): ProfileCompletionResult => {
    if (!authUser || !('id_user' in authUser)) {
      return {
        essentialPercentage: 0,
        bonusPercentage: 0,
        overallPercentage: 0,
        isComplete: false,
        nextSteps: ['Connectez-vous pour compléter votre profil'],
        missingEssential: [],
        missingBonus: []
      };
    }
    
    // Vérifier les champs essentiels
    const essential = {
      firstName: Boolean(authUser.firstname?.trim()),
      lastName: Boolean(authUser.lastname?.trim()),
      email: Boolean(authUser.email?.trim()),
      phone: Boolean(authUser.phone?.trim()),
      bio: Boolean(authUser.bio_pro?.trim()),
      location: Boolean(authUser.city?.trim() || authUser.country?.trim()),
      profilePicture: Boolean(authUser.profile_picture?.trim()),
      skills: Boolean(authUser.skills && Array.isArray(authUser.skills) && authUser.skills.length > 0),
      jobTitle: Boolean(authUser.job_title?.trim()),
      experienceLevel: Boolean(authUser.experience_level?.trim())
    };
    
    // Vérifier les champs bonus
    const bonus = {
      description: Boolean(authUser.description?.trim()),
      website: Boolean(authUser.website?.trim()),
      portfolio: Boolean(authUser.portfolio_link?.trim()),
      linkedin: Boolean(authUser.linkedin_link?.trim())
    };
    
    // Calculer les pourcentages
    const essentialCount = Object.values(essential).filter(Boolean).length;
    const bonusCount = Object.values(bonus).filter(Boolean).length;
    
    const essentialPercentage = Math.round((essentialCount / 10) * 100);
    const bonusPercentage = Math.round((bonusCount / 4) * 100);
    const overallPercentage = Math.round(((essentialCount + bonusCount) / 14) * 100);
    
    // Déterminer les champs manquants
    const missingEssential = Object.entries(essential)
      .filter(([_, value]) => !value)
      .map(([key, _]) => key);
    
    const missingBonus = Object.entries(bonus)
      .filter(([_, value]) => !value)
      .map(([key, _]) => key);
    
    // Générer les prochaines étapes
    const nextSteps: string[] = [];
    
    if (!essential.firstName || !essential.lastName) {
      nextSteps.push('Ajoutez votre nom complet');
    }
    if (!essential.bio) {
      nextSteps.push('Rédigez votre biographie');
    }
    if (!essential.profilePicture) {
      nextSteps.push('Ajoutez une photo de profil');
    }
    if (!essential.skills) {
      nextSteps.push('Ajoutez vos compétences');
    }
    if (!essential.jobTitle) {
      nextSteps.push('Définissez votre titre de poste');
    }
    if (!essential.experienceLevel) {
      nextSteps.push('Sélectionnez votre niveau d\'expérience');
    }
    if (!essential.location) {
      nextSteps.push('Ajoutez votre localisation');
    }
    
    return {
      essentialPercentage,
      bonusPercentage,
      overallPercentage,
      isComplete: essentialPercentage === 100,
      nextSteps: nextSteps.slice(0, 3), // Limiter à 3 étapes
      missingEssential,
      missingBonus
    };
  }, [authUser]);
  
  // Fonction pour mettre à jour le profil
  const updateProfile = async (updates: Partial<{
    bio_pro?: string;
    description?: string;
    skills?: string[];
    job_title?: string;
    experience_level?: string;
    city?: string;
    country?: string;
    website?: string;
    portfolio_link?: string;
    linkedin_link?: string;
  }>) => {
    try {
      await updateUser.mutate(updates);
      console.log('✅ Profil mis à jour avec succès');
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour:', error);
      throw error;
    }
  };
  
  return {
    completion,
    updateProfile,
    isLoading: updateUser.loading,
    user: authUser
  };
}
