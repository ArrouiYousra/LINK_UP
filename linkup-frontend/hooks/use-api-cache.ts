/**
 * Hook personnalisé pour le cache API
 * Gère la mise en cache des réponses API côté client
 */

import { useState, useEffect, useCallback, useRef } from 'react';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

interface CacheOptions {
  ttl?: number; // Time to live en millisecondes
  maxSize?: number; // Taille maximale du cache
}

export function useApiCache<T>(options: CacheOptions = {}) {
  const {
    ttl = 5 * 60 * 1000, // 5 minutes par défaut
    maxSize = 100 // 100 entrées max
  } = options;

  const cacheRef = useRef<Map<string, CacheEntry<T>>>(new Map());
  const [cacheStats, setCacheStats] = useState({
    hits: 0,
    misses: 0,
    size: 0
  });

  // Nettoyer le cache expiré
  const cleanExpiredEntries = useCallback(() => {
    const now = Date.now();
    const cache = cacheRef.current;
    
    for (const [key, entry] of cache.entries()) {
      if (now > entry.expiresAt) {
        cache.delete(key);
      }
    }
  }, []);

  // Nettoyer le cache si trop volumineux
  const cleanOldEntries = useCallback(() => {
    const cache = cacheRef.current;
    
    if (cache.size > maxSize) {
      // Supprimer les entrées les plus anciennes
      const entries = Array.from(cache.entries());
      entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
      
      const toDelete = entries.slice(0, cache.size - maxSize);
      toDelete.forEach(([key]) => cache.delete(key));
    }
  }, [maxSize]);

  // Obtenir une entrée du cache
  const get = useCallback((key: string): T | null => {
    cleanExpiredEntries();
    
    const entry = cacheRef.current.get(key);
    if (entry) {
      setCacheStats(prev => ({
        ...prev,
        hits: prev.hits + 1,
        size: cacheRef.current.size
      }));
      return entry.data;
    }
    
    setCacheStats(prev => ({
      ...prev,
      misses: prev.misses + 1,
      size: cacheRef.current.size
    }));
    return null;
  }, [cleanExpiredEntries]);

  // Mettre une entrée en cache
  const set = useCallback((key: string, data: T): void => {
    const now = Date.now();
    const entry: CacheEntry<T> = {
      data,
      timestamp: now,
      expiresAt: now + ttl
    };
    
    cacheRef.current.set(key, entry);
    cleanOldEntries();
    
    setCacheStats(prev => ({
      ...prev,
      size: cacheRef.current.size
    }));
  }, [ttl, cleanOldEntries]);

  // Supprimer une entrée du cache
  const remove = useCallback((key: string): void => {
    cacheRef.current.delete(key);
    setCacheStats(prev => ({
      ...prev,
      size: cacheRef.current.size
    }));
  }, []);

  // Vider le cache
  const clear = useCallback((): void => {
    cacheRef.current.clear();
    setCacheStats({
      hits: 0,
      misses: 0,
      size: 0
    });
  }, []);

  // Générer une clé de cache à partir des paramètres
  const generateKey = useCallback((endpoint: string, params?: Record<string, any>): string => {
    const sortedParams = params ? Object.keys(params)
      .sort()
      .reduce((result, key) => {
        result[key] = params[key];
        return result;
      }, {} as Record<string, any>) : {};
    
    return `${endpoint}:${JSON.stringify(sortedParams)}`;
  }, []);

  // Nettoyage automatique toutes les minutes
  useEffect(() => {
    const interval = setInterval(cleanExpiredEntries, 60000);
    return () => clearInterval(interval);
  }, [cleanExpiredEntries]);

  return {
    get,
    set,
    remove,
    clear,
    generateKey,
    stats: cacheStats,
    size: cacheRef.current.size
  };
}
