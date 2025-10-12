/**
 * Hook pour gérer la logique de complétion du profil
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la logique de profil
 * - Open/Closed : Extensible via nouvelles propriétés
 * - Interface Segregation : Retourne seulement ce qui est nécessaire
 */

import { useState, useEffect } from 'react';

export interface ProfileData {
  // Informations de base
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  location?: string;
  bio?: string;
  title?: string;
  
  // Photos
  profile_picture?: string;
  banner_picture?: string;
  
  // Compétences
  skills?: string[];
  
  // Expérience
  experience?: Array<{
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description?: string;
  }>;
  
  // Éducation
  education?: Array<{
    school: string;
    degree: string;
    field: string;
    startDate: string;
    endDate?: string;
    current: boolean;
  }>;
  
  // Liens
  website?: string;
  linkedin?: string;
  github?: string;
  
  // Disponibilité
  availability?: boolean;
}

export interface ProfileCompletion {
  percentage: number;
  completedFields: string[];
  missingFields: string[];
  isComplete: boolean;
  nextSteps: string[];
}

export function useProfileCompletion() {
  const [profileData, setProfileData] = useState<ProfileData>({});
  const [completion, setCompletion] = useState<ProfileCompletion>({
    percentage: 0,
    completedFields: [],
    missingFields: [],
    isComplete: false,
    nextSteps: []
  });

  // Charger les données du profil depuis localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        // Récupérer les données utilisateur de base (inscription)
        const savedUser = localStorage.getItem('user');
        const savedProfile = localStorage.getItem('userProfile');
        const savedSkills = localStorage.getItem('userSkills');
        const profileCompleted = localStorage.getItem('profileCompleted') === 'true';
        
        let initialProfile: ProfileData = {};
        
        // Charger les données utilisateur de base si disponibles
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          initialProfile = {
            firstName: userData.first_name,
            lastName: userData.last_name,
            email: userData.email,
          };
        }
        
        // Charger le profil étendu si disponible
        if (savedProfile) {
          const parsedProfile = JSON.parse(savedProfile);
          initialProfile = { ...initialProfile, ...parsedProfile };
        }
        
        // Charger les compétences si disponibles
        if (savedSkills) {
          const skills = JSON.parse(savedSkills);
          initialProfile.skills = skills;
        }
        
        setProfileData(initialProfile);
        
        // Marquer comme complété si c'est le cas
        if (profileCompleted) {
          setProfileData(prev => ({ ...prev, isCompleted: true }));
        }
      } catch (error) {
        console.error('Erreur lors du chargement du profil:', error);
      }
    }
  }, []);

  // Calculer le pourcentage de complétion
  const calculateCompletion = (data: ProfileData): ProfileCompletion => {
    const requiredFields = [
      'firstName', 'lastName', 'email', 'phone', 'location', 'bio', 'title',
      'profile_picture', 'skills', 'experience', 'education'
    ];
    
    const optionalFields = [
      'banner_picture', 'website', 'linkedin', 'github', 'availability'
    ];
    
    const allFields = [...requiredFields, ...optionalFields];
    const completedFields: string[] = [];
    const missingFields: string[] = [];
    const nextSteps: string[] = [];
    
    // Vérifier les champs requis
    requiredFields.forEach(field => {
      const value = data[field as keyof ProfileData];
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          if (value.length > 0) {
            completedFields.push(field);
          } else {
            missingFields.push(field);
          }
        } else {
          completedFields.push(field);
        }
      } else {
        missingFields.push(field);
      }
    });
    
    // Vérifier les champs optionnels
    optionalFields.forEach(field => {
      const value = data[field as keyof ProfileData];
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          if (value.length > 0) {
            completedFields.push(field);
          }
        } else {
          completedFields.push(field);
        }
      }
    });
    
    // Calculer le pourcentage (seulement les champs requis)
    const percentage = Math.round((completedFields.filter(f => requiredFields.includes(f)).length / requiredFields.length) * 100);
    
    // Déterminer les prochaines étapes
    if (missingFields.includes('firstName') || missingFields.includes('lastName')) {
      nextSteps.push('Ajoutez votre nom complet');
    }
    if (missingFields.includes('title')) {
      nextSteps.push('Définissez votre titre professionnel');
    }
    if (missingFields.includes('bio')) {
      nextSteps.push('Rédigez votre biographie');
    }
    if (missingFields.includes('profile_picture')) {
      nextSteps.push('Ajoutez une photo de profil');
    }
    if (missingFields.includes('skills')) {
      nextSteps.push('Ajoutez vos compétences');
    }
    if (missingFields.includes('experience')) {
      nextSteps.push('Ajoutez votre expérience professionnelle');
    }
    if (missingFields.includes('education')) {
      nextSteps.push('Ajoutez votre formation');
    }
    
    return {
      percentage,
      completedFields,
      missingFields: missingFields.filter(f => requiredFields.includes(f)),
      isComplete: percentage === 100,
      nextSteps: nextSteps.slice(0, 3) // Limiter à 3 prochaines étapes
    };
  };

  // Mettre à jour le profil
  const updateProfile = (newData: Partial<ProfileData>) => {
    const updatedData = { ...profileData, ...newData };
    setProfileData(updatedData);
    
    // Sauvegarder dans localStorage
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('userProfile', JSON.stringify(updatedData));
        
        // Marquer comme complété si 100%
        const newCompletion = calculateCompletion(updatedData);
        if (newCompletion.isComplete) {
          localStorage.setItem('profileCompleted', 'true');
        }
      } catch (error) {
        console.error('Erreur lors de la sauvegarde du profil:', error);
      }
    }
  };

  // Recalculer la complétion quand les données changent
  useEffect(() => {
    const newCompletion = calculateCompletion(profileData);
    setCompletion(newCompletion);
  }, [profileData]);

  return {
    profileData,
    completion,
    updateProfile,
    isProfileComplete: completion.isComplete,
    profileCompletionPercentage: completion.percentage,
    nextSteps: completion.nextSteps,
    missingRequiredFields: completion.missingFields
  };
}
