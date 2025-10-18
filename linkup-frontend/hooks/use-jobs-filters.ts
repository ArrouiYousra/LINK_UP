/**
 * Hook personnalisé pour la gestion des filtres d'emplois
 * Centralise toute la logique de filtrage et de recherche
 */

import { useState, useMemo, useCallback } from 'react';
import { useDebounce } from './use-debounce';

export interface JobsFilters {
  search: string;
  location: string;
  contractType: string;
  company: string | null;
}

export interface JobsFiltersState {
  searchTerm: string;
  selectedLocation: string;
  selectedType: string;
  companyFilter: string | null;
  locationSearch: string;
  showLocationDropdown: boolean;
  showAdvancedFilters: boolean;
}

export interface JobsFiltersActions {
  setSearchTerm: (term: string) => void;
  setSelectedLocation: (location: string) => void;
  setSelectedType: (type: string) => void;
  setCompanyFilter: (company: string | null) => void;
  setLocationSearch: (search: string) => void;
  setShowLocationDropdown: (show: boolean) => void;
  setShowAdvancedFilters: (show: boolean) => void;
  clearAllFilters: () => void;
  handleLocationSelect: (location: string) => void;
  handleLocationSearch: (value: string) => void;
}

export function useJobsFilters() {
  // États des filtres
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [companyFilter, setCompanyFilter] = useState<string | null>(null);
  const [locationSearch, setLocationSearch] = useState("");
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Debounce pour optimiser les performances
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  const debouncedLocation = useDebounce(selectedLocation, 300);

  // Actions des filtres
  const clearAllFilters = useCallback(() => {
    setSearchTerm("");
    setSelectedLocation("");
    setSelectedType("");
    setCompanyFilter(null);
    setLocationSearch("");
    setShowLocationDropdown(false);
  }, []);

  const handleLocationSelect = useCallback((location: string) => {
    setSelectedLocation(location);
    setLocationSearch(location);
    setShowLocationDropdown(false);
  }, []);

  const handleLocationSearch = useCallback((value: string) => {
    setLocationSearch(value);
    setShowLocationDropdown(true);
    if (value === "") {
      setSelectedLocation("");
    }
  }, []);

  // Filtres pour l'API
  const apiFilters = useMemo((): JobsFilters => ({
    search: debouncedSearchTerm,
    location: debouncedLocation,
    contractType: selectedType,
    company: companyFilter
  }), [debouncedSearchTerm, debouncedLocation, selectedType, companyFilter]);

  // État complet
  const state: JobsFiltersState = {
    searchTerm,
    selectedLocation,
    selectedType,
    companyFilter,
    locationSearch,
    showLocationDropdown,
    showAdvancedFilters
  };

  // Actions
  const actions: JobsFiltersActions = {
    setSearchTerm,
    setSelectedLocation,
    setSelectedType,
    setCompanyFilter,
    setLocationSearch,
    setShowLocationDropdown,
    setShowAdvancedFilters,
    clearAllFilters,
    handleLocationSelect,
    handleLocationSearch
  };

  return {
    state,
    actions,
    apiFilters,
    debouncedSearchTerm,
    debouncedLocation
  };
}
