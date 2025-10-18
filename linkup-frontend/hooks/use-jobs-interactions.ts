/**
 * Hook personnalisé pour les interactions avec les emplois
 * Gère les favoris, sauvegardes, partage et suivi d'entreprises
 */

import { useState, useEffect, useCallback } from 'react';
import { useToast } from './use-toast';

export interface JobInteractionsState {
  favoriteJobs: Set<number>;
  savedJobs: Set<number>;
  followedCompanies: Set<number>;
}

export interface JobInteractionsActions {
  toggleFavorite: (jobId: number) => void;
  toggleBookmark: (jobId: number) => void;
  toggleFollowCompany: (companyId: number) => void;
  shareJob: (job: any) => Promise<void>;
  isFavorite: (jobId: number) => boolean;
  isSaved: (jobId: number) => boolean;
  isFollowingCompany: (companyId: number) => boolean;
}

export function useJobsInteractions() {
  const { toast } = useToast();
  
  // États des interactions
  const [favoriteJobs, setFavoriteJobs] = useState<Set<number>>(new Set());
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set());
  const [followedCompanies, setFollowedCompanies] = useState<Set<number>>(new Set());

  // Charger les données depuis localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    try {
      const savedFavorites = localStorage.getItem('favoriteJobs');
      const savedBookmarks = localStorage.getItem('savedJobs');
      const savedFollowed = localStorage.getItem('followedCompanies');
      
      if (savedFavorites) {
        setFavoriteJobs(new Set(JSON.parse(savedFavorites)));
      }
      if (savedBookmarks) {
        setSavedJobs(new Set(JSON.parse(savedBookmarks)));
      }
      if (savedFollowed) {
        setFollowedCompanies(new Set(JSON.parse(savedFollowed)));
      }
    } catch (error) {
      console.error('Erreur lors du chargement des données localStorage:', error);
    }
  }, []);

  // Sauvegarder les favoris
  const saveFavorites = useCallback((favorites: Set<number>) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('favoriteJobs', JSON.stringify([...favorites]));
    }
  }, []);

  // Sauvegarder les sauvegardes
  const saveBookmarks = useCallback((bookmarks: Set<number>) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('savedJobs', JSON.stringify([...bookmarks]));
    }
  }, []);

  // Sauvegarder les entreprises suivies
  const saveFollowedCompanies = useCallback((companies: Set<number>) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('followedCompanies', JSON.stringify([...companies]));
    }
  }, []);

  // Toggle favori
  const toggleFavorite = useCallback((jobId: number) => {
    const newFavorites = new Set(favoriteJobs);
    if (newFavorites.has(jobId)) {
      newFavorites.delete(jobId);
      toast({
        title: "Favori supprimé",
        description: "Cette offre a été retirée de vos favoris",
        variant: "default"
      });
    } else {
      newFavorites.add(jobId);
      toast({
        title: "Ajouté aux favoris",
        description: "Cette offre a été ajoutée à vos favoris",
        variant: "default"
      });
    }
    setFavoriteJobs(newFavorites);
    saveFavorites(newFavorites);
  }, [favoriteJobs, toast, saveFavorites]);

  // Toggle sauvegarde
  const toggleBookmark = useCallback((jobId: number) => {
    const newBookmarks = new Set(savedJobs);
    if (newBookmarks.has(jobId)) {
      newBookmarks.delete(jobId);
      toast({
        title: "Sauvegarde supprimée",
        description: "Cette offre a été retirée de vos sauvegardes",
        variant: "default"
      });
    } else {
      newBookmarks.add(jobId);
      toast({
        title: "Offre sauvegardée",
        description: "Cette offre a été sauvegardée pour plus tard",
        variant: "default"
      });
    }
    setSavedJobs(newBookmarks);
    saveBookmarks(newBookmarks);
  }, [savedJobs, toast, saveBookmarks]);

  // Toggle suivi d'entreprise
  const toggleFollowCompany = useCallback((companyId: number) => {
    const newFollowedCompanies = new Set(followedCompanies);
    if (newFollowedCompanies.has(companyId)) {
      newFollowedCompanies.delete(companyId);
      toast({
        title: "Entreprise non suivie",
        description: "Vous ne recevrez plus de notifications de cette entreprise",
        variant: "default"
      });
    } else {
      newFollowedCompanies.add(companyId);
      toast({
        title: "Entreprise suivie",
        description: "Vous recevrez des notifications des nouvelles offres de cette entreprise",
        variant: "default"
      });
    }
    setFollowedCompanies(newFollowedCompanies);
    saveFollowedCompanies(newFollowedCompanies);
  }, [followedCompanies, toast, saveFollowedCompanies]);

  // Partager un emploi
  const shareJob = useCallback(async (job: any) => {
    const shareData = {
      title: `${job.title} chez ${job.company}`,
      text: `Découvrez cette offre d'emploi : ${job.title} chez ${job.company} - ${job.location}`,
      url: window.location.href
    };

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        toast({
          title: "Offre partagée",
          description: "L'offre a été partagée avec succès",
          variant: "default"
        });
      } else {
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
        toast({
          title: "Lien copié",
          description: "Le lien de l'offre a été copié dans le presse-papiers",
          variant: "default"
        });
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de partager cette offre",
        variant: "destructive"
      });
    }
  }, [toast]);

  // Vérificateurs d'état
  const isFavorite = useCallback((jobId: number) => favoriteJobs.has(jobId), [favoriteJobs]);
  const isSaved = useCallback((jobId: number) => savedJobs.has(jobId), [savedJobs]);
  const isFollowingCompany = useCallback((companyId: number) => followedCompanies.has(companyId), [followedCompanies]);

  // État complet
  const state: JobInteractionsState = {
    favoriteJobs,
    savedJobs,
    followedCompanies
  };

  // Actions
  const actions: JobInteractionsActions = {
    toggleFavorite,
    toggleBookmark,
    toggleFollowCompany,
    shareJob,
    isFavorite,
    isSaved,
    isFollowingCompany
  };

  return {
    state,
    actions
  };
}
