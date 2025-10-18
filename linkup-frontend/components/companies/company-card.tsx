import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';
import { Badge } from '@/components/ui/badge';
import {
  MapPin,
  Users,
  Calendar,
  Eye,
  MessageCircle,
  Share2,
  Briefcase,
  Plus,
  Check,
} from 'lucide-react';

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

interface CompanyCardProps {
  company: Company;
  index: number;
  isFollowed: boolean;
  onToggleFollow: (companyId: number) => void;
  onViewDetails: (company: Company) => void;
  onContact: (company: Company) => void;
  onShare: (company: Company) => void;
  onViewOffers: (company: Company) => void;
}

export const CompanyCard = React.memo<CompanyCardProps>(({
  company,
  index,
  isFollowed,
  onToggleFollow,
  onViewDetails,
  onContact,
  onShare,
  onViewOffers,
}) => {
  // Mémoriser les handlers pour éviter les re-renders
  const handleToggleFollow = useCallback(() => {
    onToggleFollow(company.id);
  }, [company.id, onToggleFollow]);

  const handleViewDetails = useCallback(() => {
    onViewDetails(company);
  }, [company, onViewDetails]);

  const handleContact = useCallback(() => {
    onContact(company);
  }, [company, onContact]);

  const handleShare = useCallback(() => {
    onShare(company);
  }, [company, onShare]);

  const handleViewOffers = useCallback(() => {
    onViewOffers(company);
  }, [company, onViewOffers]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
        <CardContent className="p-6">
          {/* Header de la carte */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <img
                src={company.logo}
                alt={company.name}
                className="h-12 w-12 rounded-lg object-cover"
              />
              <div>
                <Typography variant="h4" className="font-semibold">
                  {company.name}
                </Typography>
                <Typography variant="muted" className="text-sm">
                  {company.industry}
                </Typography>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="outline" className="text-xs">
                {company.jobsAvailable} offres
              </Badge>
            </div>
          </div>
          
          {/* Informations de base */}
          <div className="space-y-3 mb-4">
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 mr-2" />
              {company.location}
            </div>
            
            <div className="flex items-center text-sm text-muted-foreground">
              <Users className="h-4 w-4 mr-2" />
              {company.size}
            </div>
            
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 mr-2" />
              Fondée en {company.founded}
            </div>
          </div>
          
          {/* Description */}
          <Typography variant="muted" className="text-sm mb-4 line-clamp-2">
            {company.description}
          </Typography>
          
          {/* Avantages */}
          {company.benefits.length > 0 && (
            <div className="mb-4">
              <Typography variant="muted" className="text-sm mb-2">Avantages</Typography>
              <div className="flex flex-wrap gap-1">
                {company.benefits.slice(0, 3).map((benefit, benefitIndex) => (
                  <Badge key={benefitIndex} variant="outline" className="text-xs">
                    {benefit}
                  </Badge>
                ))}
                {company.benefits.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{company.benefits.length - 3} autres
                  </Badge>
                )}
              </div>
            </div>
          )}
          
          {/* Actions */}
          <div className="pt-4 border-t border-border">
            <div className="space-y-3">
              
              {/* Actions principales */}
              <div className="flex gap-2">
                <Button 
                  onClick={handleViewOffers}
                  className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white"
                  size="sm"
                >
                  <Briefcase className="h-4 w-4 mr-2" />
                  {company.jobsAvailable > 1 ? 'Voir les offres' : 'Voir l\'offre'}
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  size="sm"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
              
              {/* Actions secondaires */}
              <div className="flex gap-2">
                <Button 
                  onClick={handleToggleFollow}
                  variant={isFollowed ? "default" : "outline"}
                  size="sm"
                  className="flex-1"
                >
                  {isFollowed ? (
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
                
                <Button 
                  onClick={handleContact}
                  variant="outline"
                  size="sm"
                >
                  <MessageCircle className="h-4 w-4" />
                </Button>
                
                <Button 
                  onClick={handleShare}
                  variant="outline"
                  size="sm"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

CompanyCard.displayName = 'CompanyCard';
