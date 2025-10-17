/**
 * Hooks personnalisés pour l'API
 * Gestion des états de chargement, erreurs et données
 */

import { useState, useEffect, useCallback } from 'react';
import { apiClient, ApiResponse } from '@/lib/api-client';
import { useToast } from './use-toast';
import { useAuth } from '@/contexts/AuthContext';

// Hook générique pour les requêtes API
export function useApi<T>(
  apiCall: () => Promise<ApiResponse<T>>,
  dependencies: any[] = [],
  autoFetch: boolean = true
) {
  // S'assurer que dependencies est toujours un tableau
  const deps = Array.isArray(dependencies) ? dependencies : [];
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiCall();
      
      if (response.success) {
        setData(response.data || null);
      } else {
        const errorMsg = response.error || 'Une erreur est survenue';
        setError(errorMsg);
        
        // Ne pas afficher de toast pour les erreurs d'authentification
        if (!errorMsg.includes('Token manquant') && !errorMsg.includes('401')) {
          toast({
            title: 'Erreur',
            description: errorMsg,
            variant: 'destructive',
          });
        }
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue';
      setError(errorMessage);
      
      // Ne pas afficher de toast pour les erreurs d'authentification
      if (!errorMessage.includes('Token manquant') && !errorMessage.includes('401')) {
        toast({
          title: 'Erreur',
          description: errorMessage,
          variant: 'destructive',
        });
      }
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [fetchData, autoFetch]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}

// Hook pour les mutations (POST, PUT, DELETE)
export function useMutation<T, P = any>(
  mutationFn: (params: P) => Promise<ApiResponse<T>>,
  options?: {
    onSuccess?: (data: T) => void;
    onError?: (error: string) => void;
    showToast?: boolean;
  }
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const mutate = useCallback(async (params: P) => {
    setLoading(true);
    setError(null);

    try {
      const response = await mutationFn(params);
      
      if (response.success) {
        if (options?.onSuccess) {
          options.onSuccess(response.data!);
        }
        if (options?.showToast !== false) {
          toast({
            title: 'Succès',
            description: response.message || 'Opération réussie',
            variant: 'default',
          });
        }
        return response.data;
      } else {
        const errorMessage = response.error || 'Une erreur est survenue';
        setError(errorMessage);
        if (options?.onError) {
          options.onError(errorMessage);
        }
        if (options?.showToast !== false) {
          toast({
            title: 'Erreur',
            description: errorMessage,
            variant: 'destructive',
          });
        }
        throw new Error(errorMessage);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue';
      setError(errorMessage);
      if (options?.onError) {
        options.onError(errorMessage);
      }
      if (options?.showToast !== false) {
        toast({
          title: 'Erreur',
          description: errorMessage,
          variant: 'destructive',
        });
      }
      throw err;
    } finally {
      setLoading(false);
    }
  }, [mutationFn, options, toast]);

  return {
    mutate,
    loading,
    error,
  };
}

// Note: useAuth est maintenant géré par AuthContext.tsx
// Ce hook a été supprimé pour éviter la duplication

// Hook pour les emplois
export function useJobs(filters?: {
  page?: number;
  limit?: number;
  search?: string;
  location?: string;
  industry?: string;
  contract_type?: string;
}) {
  return useApi(
    () => apiClient.getJobs(filters),
    [filters?.page, filters?.limit, filters?.search, filters?.location, filters?.industry, filters?.contract_type]
  );
}

export function useJob(id: number) {
  return useApi(
    () => apiClient.getJob(id),
    [id],
    !!id
  );
}

export function useCreateJob() {
  return useMutation(
    (jobData: any) => apiClient.createJob(jobData),
    {
      showToast: true,
    }
  );
}

export function useUpdateJob() {
  return useMutation(
    ({ id, jobData }: { id: number; jobData: any }) => apiClient.updateJob(id, jobData),
    {
      showToast: true,
    }
  );
}

export function useDeleteJob() {
  return useMutation(
    (id: number) => apiClient.deleteJob(id),
    {
      showToast: true,
    }
  );
}

// Hook pour les candidatures
export function useMyApplications() {
  const { isAuthenticated } = useAuth();
  return useApi(
    () => apiClient.getMyApplications(),
    [],
    isAuthenticated // Ne faire l'appel que si l'utilisateur est authentifié
  );
}

export function useApplyToJob() {
  return useMutation(
    (jobId: number) => apiClient.applyToJob(jobId),
    {
      showToast: true,
    }
  );
}

export function useUpdateApplicationStatus() {
  return useMutation(
    ({ jobId, status }: { jobId: number; status: string }) => 
      apiClient.updateApplicationStatus(jobId, status),
    {
      showToast: true,
    }
  );
}

// Hook pour les entreprises
export function useCompanies(filters?: {
  page?: number;
  limit?: number;
  search?: string;
  industry?: string;
  city?: string;
}) {
  return useApi(
    () => apiClient.getCompanies(filters),
    [filters?.page, filters?.limit, filters?.search, filters?.industry, filters?.city]
  );
}

export function useCompany(id: number) {
  return useApi(
    () => apiClient.getCompany(id),
    [id],
    !!id
  );
}

// Hook pour les messages
export function useConversations() {
  const { isAuthenticated } = useAuth();
  return useApi(
    () => apiClient.getConversations(),
    [],
    isAuthenticated // Ne faire l'appel que si l'utilisateur est authentifié
  );
}

export function useMessagesWithUser(userId: number) {
  return useApi(
    () => apiClient.getMessagesWithUser(userId),
    [userId],
    !!userId
  );
}

export function useSendMessage() {
  return useMutation(
    (messageData: { id_receiver: number; content: string }) => 
      apiClient.sendMessage(messageData),
    {
      showToast: false, // Pas de toast pour les messages
    }
  );
}

// Hook pour les emplois sauvegardés
export function useSavedJobs() {
  const { isAuthenticated } = useAuth();
  return useApi(
    () => apiClient.getSavedJobs(),
    [],
    isAuthenticated // Ne faire l'appel que si l'utilisateur est authentifié
  );
}

export function useSaveJob() {
  return useMutation(
    (jobId: number) => apiClient.saveJob(jobId),
    {
      showToast: true,
    }
  );
}

export function useUnsaveJob() {
  return useMutation(
    (jobId: number) => apiClient.unsaveJob(jobId),
    {
      showToast: true,
    }
  );
}

// Hook pour les fichiers utilisateur
export function useMyFiles() {
  const { isAuthenticated } = useAuth();
  return useApi(
    () => apiClient.getMyFiles(),
    [],
    isAuthenticated // Ne faire l'appel que si l'utilisateur est authentifié
  );
}

// Hook pour les statistiques globales
export function useGlobalStats() {
  return useApi(
    () => apiClient.request('/stats/global'),
    []
  );
}

// Hook pour les statistiques de résumé
export function useStatsSummary() {
  return useApi(
    () => apiClient.request('/stats/summary'),
    []
  );
}

// Hook pour les tendances de l'utilisateur connecté
export function useUserTrends() {
  const { isAuthenticated } = useAuth();
  return useApi(
    () => apiClient.request('/users/me/stats/trends'),
    [],
    isAuthenticated
  );
}

// Hook pour les statistiques détaillées de l'utilisateur connecté
export function useUserDetailedStats() {
  const { isAuthenticated } = useAuth();
  return useApi(
    () => apiClient.request('/users/me/stats/detailed'),
    [],
    isAuthenticated
  );
}


export function useUploadFile() {
  return useMutation(
    ({ file, fileType }: { file: File; fileType: 'pdf' | 'photo' }) => 
      apiClient.uploadFile(file, fileType),
    {
      showToast: true,
    }
  );
}

// MODIFICATION FRONTEND: Hook pour mettre à jour le profil utilisateur
export function useUpdateUser() {
  return useMutation(
    (userData: {
      firstname?: string;
      lastname?: string;
      phone?: string;
      bio_pro?: string;      // ← NOUVEAU: Bio professionnelle
      website?: string;      // ← NOUVEAU: Site web personnel
      city?: string;         // ← NOUVEAU: Ville
      country?: string;      // ← NOUVEAU: Pays
      description?: string;
      skills?: string[];
      job_title?: string;
      experience_level?: string;
      availability?: boolean;
      portfolio_link?: string;
      linkedin_link?: string;
    }) => apiClient.updateUser(userData),
    {
      showToast: true,
    }
  );
}

// MODIFICATION FRONTEND: Hook pour récupérer les offres avec scores de matching
export function useMatchingJobs(options?: {
  limit?: number;
  minScore?: number;
  industry?: string;
  location?: string;
}) {
  return useApi(
    () => apiClient.request('/matching/jobs', {
      method: 'GET',
      params: options
    }),
    [options?.limit, options?.minScore, options?.industry, options?.location]
  );
}

// MODIFICATION FRONTEND: Hook pour calculer le score de matching d'une offre spécifique
export function useJobMatchingScore(jobId: number) {
  return useApi(
    () => apiClient.request(`/matching/jobs/${jobId}/score`, {
      method: 'GET'
    }),
    [jobId],
    !!jobId
  );
}

// MODIFICATION FRONTEND: Hook pour récupérer les insights de matching
export function useMatchingInsights(userId?: number) {
  return useApi(
    () => apiClient.request(`/matching/insights/${userId}`, {
      method: 'GET'
    }),
    [userId],
    !!userId
  );
}

export function useDeleteFile() {
  return useMutation(
    (fileId: number) => apiClient.deleteFile(fileId),
    {
      showToast: true,
    }
  );
}

// MODIFICATION FRONTEND: Hook pour supprimer la photo de profil
export function useDeleteProfilePicture() {
  return useMutation(
    () => apiClient.deleteProfilePicture(),
    {
      showToast: true,
    }
  );
}

// Hook pour récupérer la photo de profil de l'utilisateur connecté
export function useProfilePicture() {
  const { isAuthenticated } = useAuth();
  return useApi(
    () => apiClient.request('/user-files/profile-picture'),
    [],
    isAuthenticated
  );
}

