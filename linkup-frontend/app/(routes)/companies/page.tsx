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
  Calendar
} from "lucide-react";

function CompaniesContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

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
      jobsAvailable: 12,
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
      jobsAvailable: 8,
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
      jobsAvailable: 15,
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
      jobsAvailable: 18,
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
              <Button variant="outline" size="sm">
                <Building2 className="h-4 w-4 mr-2" />
                Rejoindre
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                <MessageCircle className="h-4 w-4 mr-2" />
                Contacter
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <Typography variant="muted" className="text-sm mb-1">Total entreprises</Typography>
                  <Typography variant="h3" className="text-2xl font-bold">2,847</Typography>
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
                  <Typography variant="h3" className="text-2xl font-bold">1,234</Typography>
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
                  <Typography variant="h3" className="text-2xl font-bold">1,892</Typography>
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
                  <Typography variant="h3" className="text-2xl font-bold">5,678</Typography>
                </div>
                <Briefcase className="h-8 w-8 text-teal-500" />
              </div>
            </CardContent>
          </Card>
        </div>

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
                    className="pl-10"
                  />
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
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        Dernière activité: {company.lastActive}
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageCircle className="h-4 w-4" />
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
