/**
 * Hook personnalisé pour la gestion des données d'emplois
 * Centralise la logique de récupération et de transformation des données
 */

import { useMemo } from 'react';
import { useJobs } from './use-api';

export interface CompanyStats {
  name: string;
  jobs: number;
  rating: number;
}

export interface JobsDataState {
  jobs: any[];
  loading: boolean;
  error: string | null;
  topCompanies: CompanyStats[];
}

export interface JobsDataActions {
  retry: () => void;
}

export function useJobsData(filters: {
  search?: string;
  location?: string;
  contract_type?: string;
}) {
  // Récupération des données depuis l'API
  const { data: jobsData, loading, error, refetch } = useJobs(filters);
  
  // Utiliser les données de l'API
  const jobs = jobsData?.items || [];

  // Calculer les statistiques des entreprises
  const topCompanies = useMemo((): CompanyStats[] => {
    const companyStats = jobs.reduce((acc, job) => {
      if (!acc[job.company]) {
        // Utiliser un hash déterministe basé sur le nom de l'entreprise
        const hash = job.company.split('').reduce((a, b) => {
          a = ((a << 5) - a) + b.charCodeAt(0);
          return a & a;
        }, 0);
        const rating = 4.5 + (Math.abs(hash) % 50) / 100; // Rating entre 4.5 et 5.0
        acc[job.company] = { name: job.company, jobs: 0, rating };
      }
      acc[job.company].jobs++;
      return acc;
    }, {} as Record<string, CompanyStats>);

    return Object.values(companyStats)
      .sort((a, b) => b.jobs - a.jobs)
      .slice(0, 3);
  }, [jobs]);

  // Action de retry
  const retry = () => {
    refetch();
  };

  // État complet
  const state: JobsDataState = {
    jobs,
    loading,
    error,
    topCompanies
  };

  // Actions
  const actions: JobsDataActions = {
    retry
  };

  return {
    state,
    actions
  };
}
