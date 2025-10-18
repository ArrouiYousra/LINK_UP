/**
 * Composant Header pour la page Jobs
 * Gère la section de recherche et les filtres principaux
 */

import React from 'react';
import { Container } from '@/components/layout/container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Typography } from '@/components/ui/typography';
import { 
  Search, 
  MapPin, 
  Filter,
  X
} from 'lucide-react';
import { JobsFiltersState, JobsFiltersActions } from '@/types/jobs';

interface JobsHeaderProps {
  filters: JobsFiltersState;
  actions: JobsFiltersActions;
  locations: string[];
  jobTypes: string[];
  filteredLocations: string[];
}

export const JobsHeader: React.FC<JobsHeaderProps> = ({
  filters,
  actions,
  locations,
  jobTypes,
  filteredLocations
}) => {
  return (
    <section className="bg-gradient-to-r from-primary/5 to-secondary/5 py-12">
      <Container>
        <div className="text-center mb-8">
          <Typography variant="h1" className="mb-4">
            Trouvez votre emploi idéal
          </Typography>
          <Typography variant="lead" className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez des milliers d'opportunités professionnelles 
            et connectez-vous avec les meilleures entreprises.
          </Typography>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                {/* Recherche */}
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Rechercher un emploi, une entreprise..."
                      value={filters.searchTerm}
                      onChange={(e) => actions.setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Localisation */}
                <div className="relative location-dropdown-container">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder={filters.selectedLocation || "Où ? (ex: Paris, Remote)"}
                      value={filters.locationSearch}
                      onChange={(e) => actions.handleLocationSearch(e.target.value)}
                      onFocus={() => actions.setShowLocationDropdown(true)}
                      className="pl-10 pr-10"
                    />
                    {filters.selectedLocation && (
                      <button 
                        onClick={() => {
                          actions.setLocationSearch("");
                          actions.setSelectedLocation("");
                          actions.setShowLocationDropdown(false);
                        }}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        title="Effacer la localisation"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  
                  {filters.showLocationDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto animate-slide-in-bottom">
                      <div className="p-2">
                        <div className="text-xs font-medium text-muted-foreground px-2 py-1 mb-1">
                          Villes populaires
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          {["Paris", "Lyon", "Marseille", "Toulouse", "Remote", "Télétravail"].map((city) => (
                            <button
                              key={city}
                              onClick={() => actions.handleLocationSelect(city)}
                              className={`px-3 py-2 text-sm rounded-md text-left transition-colors ${
                                filters.selectedLocation === city 
                                  ? "bg-primary text-primary-foreground" 
                                  : "hover:bg-muted"
                              }`}
                            >
                              {city}
                            </button>
                          ))}
                        </div>
                      </div>

                      {filters.locationSearch && (
                        <div className="p-2 border-t">
                          <div className="text-xs font-medium text-muted-foreground px-2 py-1 mb-1">
                            Résultats pour "{filters.locationSearch}"
                          </div>
                          {filteredLocations
                            .filter(location => 
                              location.toLowerCase().includes(filters.locationSearch.toLowerCase()) &&
                              !["Toutes les localisations", "Paris", "Lyon", "Marseille", "Toulouse", "Remote", "Télétravail"].includes(location)
                            )
                            .slice(0, 8)
                            .map((location) => (
                              <button
                                key={location}
                                onClick={() => actions.handleLocationSelect(location)}
                                className={`w-full px-3 py-2 text-sm rounded-md text-left transition-colors ${
                                  filters.selectedLocation === location 
                                    ? "bg-primary text-primary-foreground" 
                                    : "hover:bg-muted"
                                }`}
                              >
                                {location}
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Type de contrat */}
                <div>
                  <Button
                    variant="outline"
                    onClick={() => actions.setShowAdvancedFilters(true)}
                    className="w-full justify-between"
                  >
                    <span>{filters.selectedType || "Type de contrat"}</span>
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
};
