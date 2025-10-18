
/**
 * Page Entreprises - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de l'affichage des entreprises
 * - Open/Closed : Extensible via props et composition
 */

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { useCompanies } from "@/hooks/use-api";
import { 
  Search,
  Filter,
  MapPin,
  Users,
  Star,
  Eye,
  MessageCircle,
  Building2,
  TrendingUp,
  Award,
  Globe,
  Briefcase,
  Calendar,
  Plus,
  Check,
  X,
  Send,
  Share2,
  Mail,
  ExternalLink
} from "lucide-react";

// Interface pour une entreprise (format frontend)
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
  lastActive: string;
}

function CompaniesContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [followedCompanies, setFollowedCompanies] = useState<Set<number>>(new Set());
  const [selectedCompany, setSelectedCompany] = useState<any>(null);
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [showStats, setShowStats] = useState(false);
  const { toast } = useToast();

  // Récupérer les entreprises depuis l'API
  const { data: apiCompanies, loading: companiesLoading, error: companiesError } = useCompanies({
    search: searchTerm || undefined,
    industry: selectedFilter !== "all" ? selectedFilter : undefined,
    city: selectedLocation !== "all" ? selectedLocation : undefined,
  });

  // Debug: Afficher la structure des données
  console.log('🔍 apiCompanies:', apiCompanies);
  console.log('🔍 apiCompanies?.data:', apiCompanies?.data);

  // Fonction pour transformer les données de l'API en format Company
  const transformApiCompany = (apiCompany: any): Company => {
    return {
      id: apiCompany.Id_company || apiCompany.id_company,
      name: apiCompany.name || "Nom non disponible",
      industry: apiCompany.industry || "Secteur non spécifié",
      location: apiCompany.city && apiCompany.country 
        ? `${apiCompany.city}, ${apiCompany.country}`
        : "Localisation non disponible",
      size: apiCompany.employees_number || "Taille non spécifiée",
      description: apiCompany.description || "Description non disponible",
      rating: 4.5, // TODO: Implémenter le système de notation
      jobsAvailable: 0, // TODO: Récupérer le nombre d'offres actives
      founded: apiCompany.created_at 
        ? new Date(apiCompany.created_at).getFullYear().toString()
        : "Année non disponible",
      website: apiCompany.website || "",
      logo: "https://via.placeholder.com/150/6c757d/ffffff?text=" + (apiCompany.name?.charAt(0) || "?"),
      benefits: [], // TODO: Récupérer les avantages depuis les offres d'emploi
      lastActive: "Récemment" // TODO: Calculer la dernière activité
    };
  };

  // Utiliser les données de l'API
  const companies: Company[] = apiCompanies?.data 
    ? apiCompanies.data.map(transformApiCompany)
    : [];


  const filters = [
    { id: "all", label: "Toutes les entreprises" },
    { id: "tech", label: "Technologie" },
    { id: "fintech", label: "Fintech" },
    { id: "design", label: "Design" },
    { id: "data", label: "Data & Analytics" },
    { id: "cloud", label: "Cloud Computing" }
  ];

  const locations = [
    { id: "all", label: "Toutes les villes" },
    { id: "paris", label: "Paris" },
    { id: "lyon", label: "Lyon" },
    { id: "marseille", label: "Marseille" },
    { id: "toulouse", label: "Toulouse" },
    { id: "remote", label: "Remote" }
  ];

  // Fonctions pour gérer les interactions
  const handleFollowCompany = (companyId: number) => {
    setFollowedCompanies(prev => {
      const newSet = new Set(prev);
      if (newSet.has(companyId)) {
        newSet.delete(companyId);
      } else {
        newSet.add(companyId);
      }
      return newSet;
    });
  };

  const handleViewCompanyDetails = (company: any) => {
    setSelectedCompany(company);
    setShowCompanyModal(true);
  };

  const handleContactCompany = (company: any) => {
    setSelectedCompany(company);
    setShowContactModal(true);
  };

  const handleCloseModal = () => {
    setShowCompanyModal(false);
    setShowContactModal(false);
    setSelectedCompany(null);
    setContactForm({ name: "", email: "", message: "" });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      toast({
        title: "Message envoyé",
        description: `Votre message a été envoyé à ${selectedCompany?.name}`,
        variant: "default",
        duration: 3000,
      });
      handleCloseModal();
    } else {
      toast({
        title: "Champs requis",
        description: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive",
        duration: 4000,
      });
    }
  };

  const handleShareCompany = (company: any) => {
    const shareUrl = `${window.location.origin}/companies/${company.id}`;
    const shareText = `Découvrez ${company.name} sur LinkUp - ${company.industry}`;
    
    if (navigator.share) {
      navigator.share({
        title: `${company.name} - LinkUp`,
        text: shareText,
        url: shareUrl
      }).catch(() => {
        navigator.clipboard.writeText(shareUrl);
        toast({
          title: "Lien copié",
          description: "Le lien de l'entreprise a été copié dans le presse-papiers",
          variant: "default",
          duration: 3000,
        });
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Lien copié",
        description: "Le lien de l'entreprise a été copié dans le presse-papiers",
        variant: "default",
        duration: 3000,
      });
    }
  };

  const handleViewOffers = (company: any) => {
    window.location.href = `/jobs?company=${company.id}`;
  };

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === "all" || 
                         company.industry.toLowerCase().includes(selectedFilter.toLowerCase());
    
    const matchesLocation = selectedLocation === "all" || 
                           company.location.toLowerCase().includes(selectedLocation.toLowerCase());
    
    return matchesSearch && matchesFilter && matchesLocation;
  });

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
              onClick={() => setShowStats(!showStats)}
            >
              {showStats ? 'Masquer' : 'Afficher'} les stats
            </Button>
          </div>
        </Container>
      </section>

      <Container className="py-8">
        {/* Statistiques dynamiques */}
        {showStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="muted" className="text-sm mb-1">Total entreprises</Typography>
                    <Typography variant="h3" className="text-2xl font-bold">{companies.length}</Typography>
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
                      {companies.filter(c => c.jobsAvailable > 0).length}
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
                    <Typography variant="muted" className="text-sm mb-1">Bien notées</Typography>
                    <Typography variant="h3" className="text-2xl font-bold">
                      {companies.filter(c => c.rating >= 4.5).length}
                    </Typography>
                  </div>
                  <Award className="h-8 w-8 text-cyan-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="muted" className="text-sm mb-1">Offres disponibles</Typography>
                    <Typography variant="h3" className="text-2xl font-bold">
                      {companies.reduce((sum, c) => sum + c.jobsAvailable, 0)}
                    </Typography>
                  </div>
                  <Briefcase className="h-8 w-8 text-teal-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filtres et recherche */}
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
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-10"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="px-3 py-2 border border-input rounded-md bg-background"
                >
                  {filters.map(filter => (
                    <option key={filter.id} value={filter.id}>{filter.label}</option>
                  ))}
                </select>
                
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-3 py-2 border border-input rounded-md bg-background"
                >
                  {locations.map(location => (
                    <option key={location.id} value={location.id}>{location.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* États de chargement et d'erreur */}
        {companiesLoading && (
          <Card className="backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
              <Typography variant="h4" className="text-xl font-semibold mb-2">
                Chargement des entreprises...
              </Typography>
              <Typography variant="muted">
                Veuillez patienter pendant que nous récupérons les données.
              </Typography>
            </CardContent>
          </Card>
        )}

        {companiesError && !companiesLoading && (
          <Card className="backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-8 text-center">
              <X className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <Typography variant="h4" className="text-xl font-semibold mb-2 text-red-600">
                Erreur de chargement
              </Typography>
              <Typography variant="muted" className="mb-4">
                {companiesError}
              </Typography>
              <Button 
                onClick={() => window.location.reload()} 
                variant="outline"
              >
                Réessayer
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Liste des entreprises */}
        {!companiesLoading && !companiesError && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCompanies.length === 0 ? (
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
              filteredCompanies.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6">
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
                      <div className="flex items-center space-x-1 mb-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{company.rating}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {company.jobsAvailable} offres
                      </Badge>
                    </div>
                  </div>
                  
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
                  
                  <Typography variant="muted" className="text-sm mb-4">
                    {company.description}
                  </Typography>
                  
                  <div className="mb-4">
                    <Typography variant="muted" className="text-sm mb-2">Avantages</Typography>
                    <div className="flex flex-wrap gap-1">
                      {company.benefits.map((benefit, benefitIndex) => (
                        <Badge key={benefitIndex} variant="outline" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-border">
                    <div className="space-y-3">
                      <div className="text-sm text-muted-foreground">
                        Dernière activité: {company.lastActive}
                      </div>
                      
                      {/* Actions principales */}
                      <div className="flex gap-2">
                        <Button 
                          onClick={() => handleViewOffers(company)}
                          className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white"
                          size="sm"
                        >
                          <Briefcase className="h-4 w-4 mr-2" />
                          {company.jobsAvailable > 1 ? 'Voir les offres' : 'Voir l\'offre'}
                        </Button>
                        <Button 
                          onClick={() => handleViewCompanyDetails(company)}
                          variant="outline"
                          size="sm"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {/* Actions secondaires */}
                      <div className="flex gap-2">
                        <Button 
                          onClick={() => handleFollowCompany(company.id)}
                          variant={followedCompanies.has(company.id) ? "default" : "outline"}
                          size="sm"
                          className="flex-1"
                        >
                          {followedCompanies.has(company.id) ? (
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
                          onClick={() => handleContactCompany(company)}
                          variant="outline"
                          size="sm"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </Button>
                        
                        <Button 
                          onClick={() => handleShareCompany(company)}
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
              ))
            )}
          </div>
        )}

      </Container>

      {/* Modal de détails de l'entreprise */}
      {showCompanyModal && selectedCompany && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-background/95 backdrop-blur-sm rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="p-6">
              {/* Header du modal */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center">
                    <img 
                      src={selectedCompany.logo} 
                      alt={`${selectedCompany.name} logo`}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      {selectedCompany.name}
                    </h2>
                    <p className="text-muted-foreground">
                      {selectedCompany.industry}
                    </p>
                  </div>
                </div>
                <Button
                  onClick={handleCloseModal}
                  variant="ghost"
                  size="sm"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Contenu du modal */}
              <div className="space-y-6">
                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    À propos
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedCompany.description}
                  </p>
                </div>

                {/* Informations détaillées */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Localisation
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {selectedCompany.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <Users className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Taille
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {selectedCompany.size}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <Briefcase className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Offres disponibles
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {selectedCompany.jobsAvailable} postes
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <Star className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Note
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {selectedCompany.rating}/5
                      </p>
                    </div>
                  </div>
                </div>

                {/* Avantages */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Avantages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCompany.benefits.map((benefit: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button
                    onClick={() => handleViewOffers(selectedCompany)}
                    className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white"
                  >
                    <Briefcase className="w-4 h-4 mr-2" />
                    {selectedCompany.jobsAvailable > 1 ? 'Voir les offres' : 'Voir l\'offre'}
                  </Button>
                  <Button
                    onClick={() => handleFollowCompany(selectedCompany.id)}
                    variant={followedCompanies.has(selectedCompany.id) ? "default" : "outline"}
                  >
                    {followedCompanies.has(selectedCompany.id) ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Suivi
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        Suivre
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() => handleContactCompany(selectedCompany)}
                    variant="outline"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Contacter
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Modal de contact */}
      {showContactModal && selectedCompany && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-background/95 backdrop-blur-sm rounded-2xl max-w-md w-full shadow-2xl"
          >
            <div className="p-6">
              {/* Header du modal */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-foreground">
                    Contacter {selectedCompany.name}
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    Envoyez un message à cette entreprise
                  </p>
                </div>
                <Button
                  onClick={handleCloseModal}
                  variant="ghost"
                  size="sm"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Formulaire de contact */}
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Votre nom
                  </label>
                  <Input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Votre nom complet"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Votre email
                  </label>
                  <Input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="votre@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Votre message..."
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    rows={4}
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    onClick={handleCloseModal}
                    variant="outline"
                    className="flex-1"
                  >
                    Annuler
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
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
