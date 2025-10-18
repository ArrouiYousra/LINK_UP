/**
 * Hook personnalisé pour les emplois avec cache
 * Combine useJobs avec le système de cache
 */

import { useState, useEffect, useCallback } from 'react';
import { useApiCache } from './use-api-cache';
import { apiClient } from '@/lib/api-client';

interface JobsWithCacheOptions {
  search?: string;
  location?: string;
  contract_type?: string;
  page?: number;
  limit?: number;
  cacheTtl?: number; // TTL du cache en millisecondes
}

export function useJobsWithCache(options: JobsWithCacheOptions = {}) {
  const {
    search,
    location,
    contract_type,
    page = 1,
    limit = 10,
    cacheTtl = 5 * 60 * 1000 // 5 minutes
  } = options;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cache = useApiCache({ ttl: cacheTtl });

  // Générer la clé de cache
  const cacheKey = cache.generateKey('/jobs', {
    search,
    location,
    contract_type,
    page,
    limit
  });

  // Fonction pour récupérer les données
  const fetchJobs = useCallback(async (useCache = true) => {
    // Vérifier le cache d'abord
    if (useCache) {
      const cachedData = cache.get(cacheKey);
      if (cachedData) {
        setData(cachedData);
        setError(null);
        return;
      }
    }

    // Récupérer depuis l'API
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.getJobs({
        search,
        location,
        contract_type,
        page,
        limit
      });

      if (response.success && response.data) {
        setData(response.data);
        // Mettre en cache
        cache.set(cacheKey, response.data);
      } else {
        setError(response.error || 'Erreur lors de la récupération des emplois');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [search, location, contract_type, page, limit, cache, cacheKey]);

  // Charger les données au montage et quand les paramètres changent
  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Fonction pour forcer le refresh (ignorer le cache)
  const refetch = useCallback(() => {
    fetchJobs(false);
  }, [fetchJobs]);

  // Fonction pour invalider le cache
  const invalidateCache = useCallback(() => {
    cache.remove(cacheKey);
  }, [cache, cacheKey]);

  // Fonction pour vider tout le cache
  const clearCache = useCallback(() => {
    cache.clear();
  }, [cache]);

  return {
    data,
    loading,
    error,
    refetch,
    invalidateCache,
    clearCache,
    cacheStats: cache.stats,
    cacheSize: cache.size
  };
}
