/**
 * Composant Sidebar pour la page Jobs
 * Affiche les entreprises populaires et autres informations contextuelles
 */

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Typography } from '@/components/ui/typography';
import { Button } from '@/components/ui/button';
import { 
  Building, 
  Star, 
  RefreshCw
} from 'lucide-react';
import { CompanyStats, JobsDataState, JobsDataActions } from '@/types/jobs';

interface JobsSidebarProps {
  data: JobsDataState;
  actions: JobsDataActions;
}

export const JobsSidebar: React.FC<JobsSidebarProps> = ({ data, actions }) => {
  const { jobs, loading, error, topCompanies } = data;

  const renderCompanies = () => {
    // État de chargement
    if (loading) {
      return (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/20">
              <div className="space-y-2">
                <div className="h-4 bg-muted animate-pulse rounded w-24"></div>
                <div className="h-3 bg-muted animate-pulse rounded w-16"></div>
              </div>
              <div className="flex items-center space-x-1">
                <div className="h-3 w-3 bg-muted animate-pulse rounded"></div>
                <div className="h-3 bg-muted animate-pulse rounded w-8"></div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // État d'erreur
    if (error) {
      return (
        <div className="text-center py-4">
          <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-2">
            <Building className="h-6 w-6 text-red-600" />
          </div>
          <Typography variant="muted" className="text-sm text-red-600">
            Impossible de charger les entreprises
          </Typography>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={actions.retry}
            className="mt-2"
          >
            <RefreshCw className="h-3 w-3 mr-1" />
            Réessayer
          </Button>
        </div>
      );
    }

    // État vide - aucune entreprise
    if (topCompanies.length === 0) {
      return (
        <div className="text-center py-4">
          <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
            <Building className="h-6 w-6 text-blue-600" />
          </div>
          <Typography variant="muted" className="text-sm text-blue-600">
            Aucune entreprise trouvée
          </Typography>
          <Typography variant="muted" className="text-xs mt-1">
            Les entreprises apparaîtront ici une fois que des offres seront disponibles
          </Typography>
        </div>
      );
    }

    // Rendu des entreprises
    return topCompanies.map((company, index) => (
      <div key={index} className="flex items-center justify-between">
        <div>
          <Typography variant="small" className="font-medium">
            {company.name}
          </Typography>
          <Typography variant="muted" className="text-xs">
            {company.jobs} {company.jobs === 1 ? 'offre' : 'offres'}
          </Typography>
        </div>
        <div className="flex items-center space-x-1">
          <Star className="h-3 w-3 fill-primary text-primary" />
          <span className="text-xs">{company.rating.toFixed(1)}</span>
        </div>
      </div>
    ));
  };

  return (
    <div className="space-y-6 order-1 lg:order-2">
      {/* Entreprises à la une */}
      <Card className="backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Entreprises à la une</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {renderCompanies()}
        </CardContent>
      </Card>

      {/* Section des statistiques (optionnelle) */}
      {!loading && !error && jobs.length > 0 && (
        <Card className="backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Statistiques</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <Typography variant="muted" className="text-sm">
                Total des offres
              </Typography>
              <Typography variant="small" className="font-medium">
                {jobs.length}
              </Typography>
            </div>
            <div className="flex items-center justify-between">
              <Typography variant="muted" className="text-sm">
                Entreprises actives
              </Typography>
              <Typography variant="small" className="font-medium">
                {topCompanies.length}
              </Typography>
            </div>
            <div className="flex items-center justify-between">
              <Typography variant="muted" className="text-sm">
                Note moyenne
              </Typography>
              <Typography variant="small" className="font-medium">
                {topCompanies.length > 0 
                  ? (topCompanies.reduce((acc, company) => acc + company.rating, 0) / topCompanies.length).toFixed(1)
                  : 'N/A'
                }
              </Typography>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
