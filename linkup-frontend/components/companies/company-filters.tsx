import React, { useCallback, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/use-debounce';
import { Search, X } from 'lucide-react';

interface FilterOption {
  id: string;
  label: string;
}

interface CompanyFiltersProps {
  searchTerm: string;
  selectedFilter: string;
  selectedLocation: string;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onClearSearch: () => void;
}

const FILTER_OPTIONS: FilterOption[] = [
  { id: "all", label: "Toutes les entreprises" },
  { id: "tech", label: "Technologie" },
  { id: "fintech", label: "Fintech" },
  { id: "design", label: "Design" },
  { id: "data", label: "Data & Analytics" },
  { id: "cloud", label: "Cloud Computing" }
];

const LOCATION_OPTIONS: FilterOption[] = [
  { id: "all", label: "Toutes les villes" },
  { id: "paris", label: "Paris" },
  { id: "lyon", label: "Lyon" },
  { id: "marseille", label: "Marseille" },
  { id: "toulouse", label: "Toulouse" },
  { id: "remote", label: "Remote" }
];

export const CompanyFilters = React.memo<CompanyFiltersProps>(({
  searchTerm,
  selectedFilter,
  selectedLocation,
  onSearchChange,
  onFilterChange,
  onLocationChange,
  onClearSearch,
}) => {
  // Debounce pour optimiser les performances
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Mémoriser les handlers pour éviter les re-renders
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value);
  }, [onSearchChange]);

  const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange(e.target.value);
  }, [onFilterChange]);

  const handleLocationChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    onLocationChange(e.target.value);
  }, [onLocationChange]);

  const handleClearSearch = useCallback(() => {
    onClearSearch();
  }, [onClearSearch]);

  // Mémoriser les options pour éviter les re-renders
  const filterOptions = useMemo(() => FILTER_OPTIONS, []);
  const locationOptions = useMemo(() => LOCATION_OPTIONS, []);

  return (
    <Card className="backdrop-blur-sm border-0 shadow-lg mb-8">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Recherche */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Rechercher par nom, secteur ou description..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="pl-10 pr-10"
              />
              {searchTerm && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Effacer la recherche"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
          
          {/* Filtres */}
          <div className="flex gap-4">
            <select
              value={selectedFilter}
              onChange={handleFilterChange}
              className="px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              aria-label="Filtrer par secteur"
            >
              {filterOptions.map(filter => (
                <option key={filter.id} value={filter.id}>
                  {filter.label}
                </option>
              ))}
            </select>
            
            <select
              value={selectedLocation}
              onChange={handleLocationChange}
              className="px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              aria-label="Filtrer par localisation"
            >
              {locationOptions.map(location => (
                <option key={location.id} value={location.id}>
                  {location.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

CompanyFilters.displayName = 'CompanyFilters';
