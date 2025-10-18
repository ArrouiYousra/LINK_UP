import { useState, useCallback, useMemo } from 'react';
import { useCompanies } from './use-api';

// Interface frontend pour les entreprises (format transformé)
interface Company {
  id: number;
  name: string;
  industry: string;
  location: string;
  size: string;
  description: string;
  rating: number;
  jobsAvailable: number;
  founded: string;
  website: string;
  logo: string;
  benefits: string[];
}

// Interface pour les données API brutes
interface ApiCompany {
  Id_company?: number;
  id_company?: number;
  name: string;
  industry?: string;
  city?: string;
  country?: string;
  employees_number?: string;
  description: string;
  created_at: string;
  website?: string;
  jobsAvailable?: number; // Nombre d'offres actives calculé par le backend
  founded?: string; // Année de création calculée par le backend
  location?: string; // Localisation calculée par le backend
  benefits?: string[]; // Avantages agrégés depuis les offres d'emploi
}

export interface CompaniesPaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
}

export interface CompaniesPaginationActions {
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  goToPage: (page: number) => void;
}

export interface CompaniesPaginationResult {
  companies: Company[];
  loading: boolean;
  error: string | null;
  pagination: CompaniesPaginationState;
  actions: CompaniesPaginationActions;
  refetch: () => void;
}

export function useCompaniesPagination(
  initialItemsPerPage: number = 12,
  filters?: {
    search?: string;
    industry?: string;
    city?: string;
  }
): CompaniesPaginationResult {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);

  // Fonction pour transformer les données de l'API en format Company
  const transformApiCompany = useCallback((apiCompany: ApiCompany): Company => {
    return {
      id: apiCompany.Id_company || apiCompany.id_company || 0,
      name: apiCompany.name || "Nom non disponible",
      industry: apiCompany.industry || "Secteur non spécifié",
      location: apiCompany.location || "Localisation non disponible",
      size: apiCompany.employees_number || "Taille non spécifiée",
      description: apiCompany.description || "Description non disponible",
      rating: 4.5, // Valeur par défaut (système de notation supprimé)
      jobsAvailable: apiCompany.jobsAvailable || 0, // Utilise les données du backend
      founded: apiCompany.founded || "Année non disponible",
      website: apiCompany.website || "",
      logo: "https://via.placeholder.com/150/6c757d/ffffff?text=" + (apiCompany.name?.charAt(0) || "?"),
      benefits: apiCompany.benefits || [] // Utilise les avantages du backend
    };
  }, []);

  // Récupérer les entreprises depuis l'API avec pagination et filtres
  const { data: apiCompanies, loading, error, refetch } = useCompanies({
    page: currentPage,
    limit: itemsPerPage,
    search: filters?.search,
    industry: filters?.industry,
    city: filters?.city
  });

  // Transformer les données
  const companies = useMemo(() => {
    if (!apiCompanies?.data) return [];
    return apiCompanies.data.map(transformApiCompany);
  }, [apiCompanies?.data, transformApiCompany]);

  // Calculer la pagination
  const pagination = useMemo((): CompaniesPaginationState => {
    const totalItems = apiCompanies?.total || 0;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    return {
      currentPage,
      itemsPerPage,
      totalItems,
      totalPages
    };
  }, [apiCompanies?.total, currentPage, itemsPerPage]);

  // Actions de pagination
  const actions: CompaniesPaginationActions = {
    setCurrentPage: useCallback((page: number) => {
      setCurrentPage(Math.max(1, Math.min(page, pagination.totalPages)));
    }, [pagination.totalPages]),

    setItemsPerPage: useCallback((items: number) => {
      setItemsPerPage(items);
      setCurrentPage(1); // Reset à la première page
    }, []),

    nextPage: useCallback(() => {
      if (currentPage < pagination.totalPages) {
        setCurrentPage(currentPage + 1);
      }
    }, [currentPage, pagination.totalPages]),

    prevPage: useCallback(() => {
      if (currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    }, [currentPage]),

    goToPage: useCallback((page: number) => {
      setCurrentPage(Math.max(1, Math.min(page, pagination.totalPages)));
    }, [pagination.totalPages])
  };

  return {
    companies,
    loading,
    error,
    pagination,
    actions,
    refetch
  };
}
