import { useState, useCallback, useMemo } from 'react';
import { useDebounce } from './use-debounce';

export interface CompaniesFiltersState {
  searchTerm: string;
  selectedFilter: string;
  selectedLocation: string;
}

export interface CompaniesFiltersActions {
  setSearchTerm: (term: string) => void;
  setSelectedFilter: (filter: string) => void;
  setSelectedLocation: (location: string) => void;
  clearAllFilters: () => void;
}

export interface CompaniesFilters {
  search: string;
  industry: string;
  city: string;
}

export function useCompaniesFilters() {
  // États des filtres
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  // Debounce pour optimiser les performances
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Actions des filtres
  const clearAllFilters = useCallback(() => {
    setSearchTerm("");
    setSelectedFilter("all");
    setSelectedLocation("all");
  }, []);

  // Filtres pour l'API
  const apiFilters = useMemo((): CompaniesFilters => ({
    search: debouncedSearchTerm,
    industry: selectedFilter !== "all" ? selectedFilter : "",
    city: selectedLocation !== "all" ? selectedLocation : ""
  }), [debouncedSearchTerm, selectedFilter, selectedLocation]);

  // État complet
  const state: CompaniesFiltersState = {
    searchTerm,
    selectedFilter,
    selectedLocation
  };

  // Actions
  const actions: CompaniesFiltersActions = {
    setSearchTerm,
    setSelectedFilter,
    setSelectedLocation,
    clearAllFilters
  };

  return {
    state,
    actions,
    apiFilters
  };
}
