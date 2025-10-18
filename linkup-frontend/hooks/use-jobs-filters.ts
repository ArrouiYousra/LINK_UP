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
  filteredLocations: string[];
  jobTypes: string[];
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

  // Données pour les options
  const locations = useMemo(() => [
    "Toutes les localisations",
    "Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes", 
    "Strasbourg", "Montpellier", "Bordeaux", "Lille", "Rennes",
    "Reims", "Saint-Étienne", "Le Havre", "Toulon", "Grenoble",
    "Dijon", "Angers", "Nîmes", "Villeurbanne", "Saint-Denis",
    "Le Mans", "Aix-en-Provence", "Clermont-Ferrand", "Brest",
    "Tours", "Limoges", "Amiens", "Annecy", "Perpignan",
    "Boulogne-Billancourt", "Orléans", "Mulhouse", "Rouen",
    "Caen", "Nancy", "Saint-Denis", "Argenteuil", "Montreuil",
    "Île-de-France", "Auvergne-Rhône-Alpes", "Provence-Alpes-Côte d'Azur",
    "Occitanie", "Nouvelle-Aquitaine", "Hauts-de-France",
    "Grand Est", "Bretagne", "Normandie", "Centre-Val de Loire",
    "Bourgogne-Franche-Comté", "Pays de la Loire", "Corse",
    "Remote", "Télétravail", "Hybride", "Bureau", "Nomade"
  ], []);

  const jobTypes = useMemo(() => [
    "Tous les types", "CDI", "CDD", "Freelance", "Stage", 
    "Contrat pro", "Alternance", "Intérim", "Consultant", "Mission"
  ], []);

  // Filtrage des localisations
  const filteredLocations = useMemo(() => {
    if (!locationSearch) return locations;
    
    const lowerQuery = locationSearch.toLowerCase();
    const results = locations.map(location => {
      const lowerLocation = location.toLowerCase();
      
      if (lowerLocation === lowerQuery) {
        return { location, priority: 1 };
      }
      if (lowerLocation.startsWith(lowerQuery)) {
        return { location, priority: 2 };
      }
      if (lowerLocation.includes(lowerQuery)) {
        return { location, priority: 3 };
      }
      return null;
    }).filter(Boolean);
    
    return results
      .sort((a, b) => {
        if (a!.priority !== b!.priority) {
          return a!.priority - b!.priority;
        }
        return a!.location.localeCompare(b!.location);
      })
      .map(item => item!.location);
  }, [locations, locationSearch]);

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

  // Filtres pour l'API (conversion camelCase vers snake_case pour l'API)
  const apiFilters = useMemo(() => ({
    search: debouncedSearchTerm,
    location: debouncedLocation,
    contract_type: selectedType, // Conversion vers snake_case pour l'API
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
    showAdvancedFilters,
    filteredLocations,
    jobTypes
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
