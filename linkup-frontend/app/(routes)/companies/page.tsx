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
import { BackButton } from "@/components/ui/back-button";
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

  // Données simulées des entreprises
  const companies = [
    {
      id: 1,
      name: "TechCorp",
      industry: "Technologie",
      location: "Paris, France",
      size: "500-1000 employés",
      description: "Leader en solutions technologiques innovantes",
      rating: 4.8,
      jobsAvailable: 23,
      founded: "2015",
      website: "techcorp.com",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      benefits: ["Télétravail", "Formation", "Équité"],
      lastActive: "Il y a 2 heures"
    },
    {
      id: 2,
      name: "StartupX",
      industry: "Fintech",
      location: "Lyon, France",
      size: "50-200 employés",
      description: "Révolutionner les services financiers avec l'IA",
      rating: 4.9,
      jobsAvailable: 2,
      founded: "2020",
      website: "startupx.fr",
      logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      benefits: ["Stock options", "Flexibilité", "Innovation"],
      lastActive: "Il y a 1 jour"
    },
    {
      id: 3,
      name: "DesignStudio",
      industry: "Design",
      location: "Remote",
      size: "20-50 employés",
      description: "Studio de design créatif et innovant",
      rating: 4.7,
      jobsAvailable: 1,
      founded: "2018",
      website: "designstudio.com",
      logo: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      benefits: ["Remote", "Créativité", "Autonomie"],
      lastActive: "Il y a 30 min"
    },
    {
      id: 4,
      name: "DataCorp",
      industry: "Data & Analytics",
      location: "Marseille, France",
      size: "200-500 employés",
      description: "Expert en analyse de données et intelligence artificielle",
      rating: 4.6,
      jobsAvailable: 1,
      founded: "2012",
      website: "datacorp.fr",
      logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      benefits: ["R&D", "Formation", "Projets innovants"],
      lastActive: "Il y a 3 heures"
    },
    {
      id: 5,
      name: "CloudTech",
      industry: "Cloud Computing",
      location: "Toulouse, France",
      size: "100-300 employés",
      description: "Solutions cloud sécurisées pour entreprises",
      rating: 4.8,
      jobsAvailable: 1,
      founded: "2016",
      website: "cloudtech.com",
      logo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      benefits: ["Sécurité", "Évolution", "Technologies"],
      lastActive: "Il y a 1 heure"
    }
  ];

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
      alert(`Message envoyé à ${selectedCompany?.name} !`);
      handleCloseModal();
    } else {
      alert("Veuillez remplir tous les champs");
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
        alert('Lien copié dans le presse-papiers !');
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert('Lien copié dans le presse-papiers !');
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30">
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200/40 dark:border-slate-800/40">
        <Container className="py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <BackButton fallbackPath="/dashboard" />
              <div>
                <Typography variant="h1" className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
                  Entreprises
                </Typography>
                <Typography variant="muted" className="mt-1">
                  Découvrez les entreprises qui recrutent
                </Typography>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowStats(!showStats)}
              >
                {showStats ? 'Masquer' : 'Afficher'} les stats
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        {/* Statistiques dynamiques */}
        {showStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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
            
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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
            
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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
            
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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
        <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg mb-8">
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
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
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
                  className="px-3 py-2 border border-slate-300 rounded-md bg-white dark:bg-slate-800 dark:border-slate-600"
                >
                  {filters.map(filter => (
                    <option key={filter.id} value={filter.id}>{filter.label}</option>
                  ))}
                </select>
                
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-3 py-2 border border-slate-300 rounded-md bg-white dark:bg-slate-800 dark:border-slate-600"
                >
                  {locations.map(location => (
                    <option key={location.id} value={location.id}>{location.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Liste des entreprises */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCompanies.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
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
                    <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                      <MapPin className="h-4 w-4 mr-2" />
                      {company.location}
                    </div>
                    
                    <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                      <Users className="h-4 w-4 mr-2" />
                      {company.size}
                    </div>
                    
                    <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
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
                  
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="space-y-3">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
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
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <Building2 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <Typography variant="h3" className="mb-2">Aucune entreprise trouvée</Typography>
              <Typography variant="muted">
                Essayez de modifier vos critères de recherche
              </Typography>
            </CardContent>
          </Card>
        )}
      </Container>

      {/* Modal de détails de l'entreprise */}
      {showCompanyModal && selectedCompany && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              {/* Header du modal */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center">
                    <img 
                      src={selectedCompany.logo} 
                      alt={`${selectedCompany.name} logo`}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {selectedCompany.name}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300">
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
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                    À propos
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedCompany.description}
                  </p>
                </div>

                {/* Informations détaillées */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <MapPin className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        Localisation
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {selectedCompany.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <Users className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        Taille
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {selectedCompany.size}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <Briefcase className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        Offres disponibles
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {selectedCompany.jobsAvailable} postes
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <Star className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        Note
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {selectedCompany.rating}/5
                      </p>
                    </div>
                  </div>
                </div>

                {/* Avantages */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                    Avantages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCompany.benefits.map((benefit: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-sm"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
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
            className="bg-white dark:bg-slate-800 rounded-2xl max-w-md w-full"
          >
            <div className="p-6">
              {/* Header du modal */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Contacter {selectedCompany.name}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">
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
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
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
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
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
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Votre message..."
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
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
    </ProtectedRoute>
  );
}
