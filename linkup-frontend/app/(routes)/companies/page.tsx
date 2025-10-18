
/**
 * Page Entreprises - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de l'affichage des entreprises
 * - Open/Closed : Extensible via props et composition
 */

"use client";

import React, { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { useCompanies } from "@/hooks/use-api";
import { Company as ApiCompanyType } from "@/types/api";
import { CompanySkeletonList } from "@/components/companies/company-skeleton";
import { CompanyCard } from "@/components/companies/company-card";
import { CompanyFilters } from "@/components/companies/company-filters";
import { CompanyModal } from "@/components/companies/company-modal";
import { useCompaniesFilters } from "@/hooks/use-companies-filters";
import { useCompaniesInteractions } from "@/hooks/use-companies-interactions";
import { useCompaniesPagination } from "@/hooks/use-companies-pagination";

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
import { 
  Building2,
  TrendingUp,
  Briefcase
} from "lucide-react";

// Interface pour une entreprise (format frontend)
// Interface Company supprimée - utilise le type centralisé de @/types/api

function CompaniesContent() {
  const [showStats, setShowStats] = useState(false);
  
  // Hooks personnalisés pour la logique métier
  const { state: filtersState, actions: filtersActions, apiFilters } = useCompaniesFilters();
  const { state: interactionsState, actions: interactionsActions } = useCompaniesInteractions();
  const { companies, loading, error, pagination, actions: paginationActions, refetch } = useCompaniesPagination(12, apiFilters);

  // Mémoriser les statistiques pour éviter les recalculs
  const stats = useMemo(() => {
    const totalCompanies = pagination.totalItems;
    const recruitingCompanies = companies.filter(c => c.jobsAvailable > 0).length;
    const totalOffers = companies.reduce((sum, c) => sum + c.jobsAvailable, 0);

    return {
      totalCompanies,
      recruitingCompanies,
      totalOffers
    };
  }, [companies, pagination.totalItems]);

  // Mémoriser le handler pour basculer les statistiques
  const toggleStats = useCallback(() => {
    setShowStats(prev => !prev);
  }, []);





  return (
    <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/5 to-secondary/5 py-12">
        <Container>
          <div className="text-center mb-8">
            <Typography variant="h1" className="mb-4">
              Entreprises
            </Typography>
            <Typography variant="lead" className="text-muted-foreground max-w-2xl mx-auto">
              Découvrez les entreprises qui recrutent et connectez-vous avec les meilleures opportunités professionnelles.
            </Typography>
          </div>

          {/* Actions */}
          <div className="flex justify-center">
            <Button 
              variant="outline" 
              size="sm"
                    onClick={toggleStats}
            >
              {showStats ? 'Masquer' : 'Afficher'} les stats
            </Button>
          </div>
        </Container>
      </section>

      <Container className="py-8">
        {/* Statistiques dynamiques */}
        {showStats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="muted" className="text-sm mb-1">Total entreprises</Typography>
                    <Typography variant="h3" className="text-2xl font-bold">{stats.totalCompanies}</Typography>
                  </div>
                  <Building2 className="h-8 w-8 text-cyan-600" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="muted" className="text-sm mb-1">Recrutent actuellement</Typography>
                    <Typography variant="h3" className="text-2xl font-bold">
                      {stats.recruitingCompanies}
                    </Typography>
                  </div>
                  <TrendingUp className="h-8 w-8 text-teal-600" />
                </div>
              </CardContent>
            </Card>
            
            
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="muted" className="text-sm mb-1">Offres disponibles</Typography>
                    <Typography variant="h3" className="text-2xl font-bold">
                      {stats.totalOffers}
                    </Typography>
                  </div>
                  <Briefcase className="h-8 w-8 text-teal-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filtres et recherche */}
        <CompanyFilters
          searchTerm={filtersState.searchTerm}
          selectedFilter={filtersState.selectedFilter}
          selectedLocation={filtersState.selectedLocation}
          onSearchChange={filtersActions.setSearchTerm}
          onFilterChange={filtersActions.setSelectedFilter}
          onLocationChange={filtersActions.setSelectedLocation}
          onClearSearch={filtersActions.clearAllFilters}
        />

        {/* États de chargement et d'erreur */}
        {loading && (
          <div className="space-y-6">
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-600 mx-auto mb-3"></div>
                <Typography variant="h4" className="text-lg font-semibold mb-1">
                  Chargement des entreprises...
                        </Typography>
                        <Typography variant="muted" className="text-sm">
                  Veuillez patienter pendant que nous récupérons les données.
                  </Typography>
                </CardContent>
              </Card>
            <CompanySkeletonList count={6} />
        </div>
        )}

        {error && !loading && (
          <Card className="backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-8 text-center">
              <X className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <Typography variant="h4" className="text-xl font-semibold mb-2 text-red-600">
                {error.includes('network') || error.includes('fetch') 
                  ? 'Problème de connexion' 
                  : 'Erreur de chargement'}
              </Typography>
              <Typography variant="muted" className="mb-4">
                {error.includes('network') || error.includes('fetch')
                  ? 'Impossible de se connecter au serveur. Vérifiez votre connexion internet.'
                  : error.includes('404')
                  ? 'Aucune entreprise trouvée avec ces critères.'
                  : error.includes('500')
                  ? 'Une erreur est survenue sur le serveur. Veuillez réessayer plus tard.'
                  : error}
              </Typography>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={() => window.location.reload()} 
                  variant="outline"
                >
                  Réessayer
                </Button>
                {(error.includes('network') || error.includes('fetch')) && (
                  <Button
                    onClick={() => window.location.href = '/'} 
                    variant="default"
                  >
                    Retour à l'accueil
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Liste des entreprises */}
        {!loading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {companies.length === 0 ? (
              <div className="col-span-full">
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <Typography variant="h4" className="text-xl font-semibold mb-2">
                      Aucune entreprise trouvée
                    </Typography>
                    <Typography variant="muted">
                      Ajustez vos filtres ou essayez une autre recherche.
                    </Typography>
                  </CardContent>
                </Card>
              </div>
            ) : (
              companies.map((company, index) => (
                <CompanyCard
                  key={company.id}
                  company={company}
                  index={index}
                  isFollowed={interactionsState.followedCompanies.has(company.id)}
                  onToggleFollow={interactionsActions.toggleFollow}
                  onViewDetails={interactionsActions.showCompanyDetails}
                  onContact={interactionsActions.showContactForm}
                  onShare={interactionsActions.shareCompany}
                  onViewOffers={interactionsActions.viewOffers}
                />
              ))
            )}
        </div>
      )}

      </Container>

      {/* Modal unifié pour détails et contact */}
      <CompanyModal
        isOpen={interactionsState.showCompanyModal || interactionsState.showContactModal}
        company={interactionsState.selectedCompany}
        isFollowed={interactionsState.selectedCompany ? interactionsState.followedCompanies.has(interactionsState.selectedCompany.id) : false}
        isSubmittingContact={interactionsState.isSubmittingContact}
        contactForm={interactionsState.contactForm}
        onClose={interactionsActions.closeModal}
        onToggleFollow={interactionsActions.toggleFollow}
        onContactSubmit={interactionsActions.submitContactForm}
        onContactFormChange={interactionsActions.updateContactForm}
        onViewOffers={interactionsActions.viewOffers}
      />
    </div>
  );
}

export default function CompaniesPage() {
  return (
    <ProtectedRoute>
      <CompaniesContent />
      <Toaster />
    </ProtectedRoute>
  );
}
