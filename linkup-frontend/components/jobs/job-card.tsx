/**
 * Composant JobCard optimisé avec React.memo
 * Évite les re-renders inutiles et améliore les performances
 */

import React, { memo, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';
import { 
  Building, 
  Heart, 
  Bookmark, 
  Share2, 
  Clock, 
  MapPin, 
  DollarSign, 
  Users, 
  Star, 
  Briefcase, 
  Plus, 
  Check 
} from 'lucide-react';

interface Job {
  id: number;
  title: string;
  company: string;
  companyId: number;
  location: string;
  type: string;
  remote: boolean;
  salary?: { min: number; max: number; currency: string };
  postedAt: string;
  description: string;
  requirements?: string[];
  benefits?: string[];
  companyLogo?: string;
}

interface JobCardProps {
  job: Job;
  isFavorite: boolean;
  isSaved: boolean;
  isFollowingCompany: boolean;
  onToggleFavorite: (jobId: number) => void;
  onToggleBookmark: (jobId: number) => void;
  onShareJob: (job: Job) => void;
  onViewJobDetails: (jobId: number) => void;
  onToggleFollowCompany: (companyId: number) => void;
}

export const JobCard = memo<JobCardProps>(({
  job,
  isFavorite,
  isSaved,
  isFollowingCompany,
  onToggleFavorite,
  onToggleBookmark,
  onShareJob,
  onViewJobDetails,
  onToggleFollowCompany,
}) => {
  const handleToggleFavorite = useCallback(() => {
    onToggleFavorite(job.id);
  }, [job.id, onToggleFavorite]);

  const handleToggleBookmark = useCallback(() => {
    onToggleBookmark(job.id);
  }, [job.id, onToggleBookmark]);

  const handleShareJob = useCallback(() => {
    onShareJob(job);
  }, [job, onShareJob]);

  const handleViewJobDetails = useCallback(() => {
    onViewJobDetails(job.id);
  }, [job.id, onViewJobDetails]);

  const handleToggleFollowCompany = useCallback(() => {
    onToggleFollowCompany(job.companyId);
  }, [job.companyId, onToggleFollowCompany]);

  return (
    <Card className="backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
              <Building className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <CardTitle className="text-lg">{job.title}</CardTitle>
              </div>
              <CardDescription className="text-base">
                {job.company} • {job.location}
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline"
              size="sm"
              onClick={handleToggleFavorite}
              className={isFavorite ? "text-destructive border-destructive" : ""}
            >
              <Heart className={`h-4 w-4 mr-2 ${isFavorite ? "fill-current" : ""}`} />
              {isFavorite ? 'Favori' : 'Favoris'}
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={handleToggleBookmark}
              className={isSaved ? "text-primary border-primary" : ""}
            >
              <Bookmark className={`h-4 w-4 mr-2 ${isSaved ? "fill-current" : ""}`} />
              {isSaved ? 'Sauvé' : 'Sauvegarder'}
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={handleShareJob}
            >
              <Share2 className="h-4 w-4 mr-2" />
              Partager
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-muted-foreground line-clamp-2">
            {job.description}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {(job.requirements || []).slice(0, 3).map((req, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded"
              >
                {req}
              </span>
            ))}
            {(job.requirements || []).length > 3 && (
              <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded">
                +{(job.requirements || []).length - 3} autres
              </span>
            )}
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{job.type}</span>
              </div>
              {job.remote && (
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>Remote</span>
                </div>
              )}
              {job.salary && (
                <div className="flex items-center space-x-1">
                  <DollarSign className="h-4 w-4" />
                  <span>
                    {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()} {job.salary.currency}
                  </span>
                </div>
              )}
            </div>
            <span>{job.postedAt}</span>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>50-200 employés</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span>4.5</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={handleViewJobDetails}
                className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white"
              >
                <Briefcase className="h-4 w-4 mr-2" />
                Voir l'offre
              </Button>
              <Button 
                onClick={handleToggleFollowCompany}
                variant={isFollowingCompany ? "default" : "outline"}
                size="sm"
              >
                {isFollowingCompany ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Suivi
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Suivre
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

JobCard.displayName = 'JobCard';
