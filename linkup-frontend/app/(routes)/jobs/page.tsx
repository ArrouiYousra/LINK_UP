/**
 * Page Jobs - Version Refactorisée
 * 
 * 🏗️ ARCHITECTURE :
 * - Séparation en composants plus petits
 * - Hooks personnalisés pour la logique métier
 * - Types TypeScript stricts
 * - Code modulaire et testable
 * 
 * 🎯 PRINCIPES SOLID :
 * - Single Responsibility : Chaque composant a une responsabilité unique
 * - Open/Closed : Extensible sans modification
 * - Liskov Substitution : Composants interchangeables
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Dependency Inversion : Dépendances injectées
 */

"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { JobsHeader } from "@/components/jobs/jobs-header";
import { JobsList } from "@/components/jobs/jobs-list";
import { JobsSidebar } from "@/components/jobs/jobs-sidebar";
import { NetworkErrorState, ServerErrorState } from "@/components/jobs/error-states";
import { useJobsFilters } from "@/hooks/use-jobs-filters";
import { useJobsInteractions } from "@/hooks/use-jobs-interactions";
import { useJobsPagination } from "@/hooks/use-jobs-pagination";
import { PaginationControls } from "@/components/jobs/pagination-controls";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { Settings } from "lucide-react";

export default function JobsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Hooks personnalisés pour la logique métier
  const { state: filtersState, actions: filtersActions, apiFilters } = useJobsFilters();
  const { state: interactionsState, actions: interactionsActions } = useJobsInteractions();
  
  // Hook de pagination avec cache
  const {
    jobs,
    loading,
    error,
    refetch,
    pagination,
    actions: paginationActions
  } = useJobsPagination({
    filters: apiFilters,
    initialItemsPerPage: 10
  });

  // Lire le paramètre company de l'URL
  useEffect(() => {
    const companyParam = searchParams.get('company');
    if (companyParam) {
      filtersActions.setCompanyFilter(companyParam);
    }
  }, [searchParams, filtersActions]);

  // Gestion du clic en dehors du dropdown de localisation
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.location-dropdown-container')) {
        filtersActions.setShowLocationDropdown(false);
      }
    };

    if (filtersState.showLocationDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [filtersState.showLocationDropdown, filtersActions]);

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
    if (!filtersState.locationSearch) return locations;
    
    const lowerQuery = filtersState.locationSearch.toLowerCase();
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
  }, [locations, filtersState.locationSearch]);

  // Actions
  const handleViewJobDetails = (jobId: number) => {
    router.push(`/jobs/${jobId}`);
  };

  const handleClearFilters = () => {
    filtersActions.clearAllFilters();
  };

  const handleNewSearch = () => {
    filtersActions.setSearchTerm("");
  };

  const handleRetry = () => {
    refetch();
  };

  const handleGoHome = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
      
      {/* États de chargement et d'erreur globaux */}
      {loading && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-background p-8 rounded-lg shadow-lg max-w-md mx-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
            <Typography variant="h4" className="text-xl font-semibold mb-2 text-center">
              Chargement des emplois...
          </Typography>
            <Typography variant="muted" className="text-center">
              Veuillez patienter pendant que nous récupérons les offres d'emploi.
            </Typography>
          </div>
                    </div>
      )}

      {error && (
        <>
          {error.includes('network') || error.includes('fetch') ? (
            <NetworkErrorState 
              error={error}
              onRetry={handleRetry}
              onGoHome={handleGoHome}
            />
          ) : (
            <ServerErrorState 
              error={error}
              onRetry={handleRetry}
            />
          )}
        </>
      )}

      {/* Header avec recherche et filtres */}
      <JobsHeader
        filters={filtersState}
        actions={filtersActions}
        locations={locations}
        jobTypes={jobTypes}
        filteredLocations={filteredLocations}
      />

      {/* Contenu principal */}
      <section className="py-12">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Typography variant="h2">
                {pagination.totalItems} offres d'emploi trouvées
              </Typography>
              {filtersState.companyFilter && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    Filtré par entreprise:
                  </span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {jobs.find(job => job.companyId.toString() === filtersState.companyFilter)?.company}
                  </span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      filtersActions.setCompanyFilter(null);
                      const url = new URL(window.location.href);
                      url.searchParams.delete('company');
                      window.history.replaceState({}, '', url.toString());
                    }}
                    className="text-xs"
                  >
                    ✕ Voir toutes les offres
                  </Button>
                </div>
              )}
            </div>
            <Button 
              variant="outline"
              onClick={() => filtersActions.setShowAdvancedFilters(true)}
            >
              <Settings className="h-4 w-4 mr-2" />
              Filtres avancés
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Liste des emplois */}
            <div className="lg:col-span-2 space-y-6 order-2 lg:order-1">
              <JobsList
                jobs={jobs}
                loading={loading}
                error={error}
                interactions={interactionsState}
                actions={interactionsActions}
                onViewJobDetails={handleViewJobDetails}
                onClearFilters={handleClearFilters}
                onNewSearch={handleNewSearch}
              />
              
              {/* Contrôles de pagination */}
              {pagination.totalPages > 1 && (
                <div className="mt-8">
                  <PaginationControls
                    pagination={pagination}
                    actions={paginationActions}
                  />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <JobsSidebar
              data={{ jobs, loading, error, topCompanies: [] }}
              actions={{ retry: refetch }}
            />
          </div>
        </Container>
      </section>
    </div>
  );
}