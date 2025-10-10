/**
 * Page Mes Candidatures - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique des candidatures de l'utilisateur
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
  Briefcase,
  Calendar,
  Clock,
  Eye,
  MessageCircle,
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  Users,
  Award,
  Star
} from "lucide-react";

function MyApplicationsContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Données simulées des candidatures
  const applications = [
    {
      id: 1,
      jobTitle: "Développeur Frontend React",
      company: "TechCorp",
      location: "Paris, France",
      appliedDate: "2024-01-15",
      status: "En cours",
      statusColor: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
      matchScore: 95,
      salary: "45-65k€",
      type: "CDI",
      description: "Développement d'interfaces utilisateur modernes avec React et TypeScript",
      lastUpdate: "Il y a 2 jours",
      interviewDate: "2024-01-25",
      companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 2,
      jobTitle: "Product Manager",
      company: "StartupX",
      location: "Lyon, France",
      appliedDate: "2024-01-12",
      status: "Entretien programmé",
      statusColor: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
      matchScore: 87,
      salary: "55-75k€",
      type: "CDI",
      description: "Gestion de produits digitaux et stratégie produit",
      lastUpdate: "Il y a 1 jour",
      interviewDate: "2024-01-22",
      companyLogo: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 3,
      jobTitle: "UX Designer",
      company: "DesignStudio",
      location: "Remote",
      appliedDate: "2024-01-10",
      status: "Refusée",
      statusColor: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
      matchScore: 78,
      salary: "400-600€/jour",
      type: "Freelance",
      description: "Conception d'expériences utilisateur pour applications mobiles",
      lastUpdate: "Il y a 3 jours",
      interviewDate: null,
      companyLogo: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 4,
      jobTitle: "Data Scientist",
      company: "DataCorp",
      location: "Marseille, France",
      appliedDate: "2024-01-08",
      status: "Acceptée",
      statusColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400",
      matchScore: 92,
      salary: "50-70k€",
      type: "CDI",
      description: "Analyse de données et machine learning",
      lastUpdate: "Il y a 5 jours",
      interviewDate: "2024-01-18",
      companyLogo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 5,
      jobTitle: "DevOps Engineer",
      company: "CloudTech",
      location: "Toulouse, France",
      appliedDate: "2024-01-05",
      status: "En attente",
      statusColor: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
      matchScore: 85,
      salary: "60-80k€",
      type: "CDI",
      description: "Infrastructure cloud et automatisation",
      lastUpdate: "Il y a 1 semaine",
      interviewDate: null,
      companyLogo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    }
  ];

  const filters = [
    { id: "all", label: "Toutes les candidatures" },
    { id: "en-cours", label: "En cours" },
    { id: "entretien", label: "Entretien programmé" },
    { id: "acceptee", label: "Acceptées" },
    { id: "refusee", label: "Refusées" },
    { id: "en-attente", label: "En attente" }
  ];

  const filteredApplications = applications.filter(application => {
    const matchesSearch = application.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         application.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === "all" || 
                         (selectedFilter === "en-cours" && application.status === "En cours") ||
                         (selectedFilter === "entretien" && application.status === "Entretien programmé") ||
                         (selectedFilter === "acceptee" && application.status === "Acceptée") ||
                         (selectedFilter === "refusee" && application.status === "Refusée") ||
                         (selectedFilter === "en-attente" && application.status === "En attente");
    
    return matchesSearch && matchesFilter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "En cours":
        return <Clock className="h-4 w-4" />;
      case "Entretien programmé":
        return <Calendar className="h-4 w-4" />;
      case "Acceptée":
        return <CheckCircle className="h-4 w-4" />;
      case "Refusée":
        return <XCircle className="h-4 w-4" />;
      case "En attente":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30">
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200/40 dark:border-slate-800/40">
        <Container className="py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <BackButton fallbackPath="/dashboard" />
              <div>
                <Typography variant="h1" className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
                  Mes candidatures
                </Typography>
                <Typography variant="muted" className="mt-1">
                  Suivez l'état de vos candidatures
                </Typography>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <FileText className="h-4 w-4 mr-2" />
                Exporter
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                <Briefcase className="h-4 w-4 mr-2" />
                Nouvelle candidature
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
                  <Typography variant="muted" className="text-sm mb-1">Total candidatures</Typography>
                  <Typography variant="h3" className="text-2xl font-bold">{applications.length}</Typography>
                </div>
                <FileText className="h-8 w-8 text-cyan-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <Typography variant="muted" className="text-sm mb-1">En cours</Typography>
                  <Typography variant="h3" className="text-2xl font-bold">
                    {applications.filter(app => app.status === "En cours").length}
                  </Typography>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <Typography variant="muted" className="text-sm mb-1">Entretiens</Typography>
                  <Typography variant="h3" className="text-2xl font-bold">
                    {applications.filter(app => app.status === "Entretien programmé").length}
                  </Typography>
                </div>
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <Typography variant="muted" className="text-sm mb-1">Acceptées</Typography>
                  <Typography variant="h3" className="text-2xl font-bold">
                    {applications.filter(app => app.status === "Acceptée").length}
                  </Typography>
                </div>
                <CheckCircle className="h-8 w-8 text-emerald-600" />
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
                    placeholder="Rechercher par poste, entreprise ou localisation..."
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
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Liste des candidatures */}
        <div className="space-y-6">
          {filteredApplications.map((application, index) => (
            <motion.div
              key={application.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <img
                        src={application.companyLogo}
                        alt={application.company}
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                      <div>
                        <Typography variant="h4" className="font-semibold mb-1">
                          {application.jobTitle}
                        </Typography>
                        <Typography variant="muted" className="text-sm">
                          {application.company} • {application.location}
                        </Typography>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`${application.statusColor} mb-2`}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(application.status)}
                          <span>{application.status}</span>
                        </div>
                      </Badge>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        Score: <span className="font-semibold text-cyan-600">{application.matchScore}%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                      <MapPin className="h-4 w-4 mr-2" />
                      {application.location}
                    </div>
                    
                    <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                      <Briefcase className="h-4 w-4 mr-2" />
                      {application.type} • {application.salary}
                    </div>
                    
                    <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                      <Calendar className="h-4 w-4 mr-2" />
                      Candidature du {new Date(application.appliedDate).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                  
                  <Typography variant="muted" className="mb-4">
                    {application.description}
                  </Typography>
                  
                  {application.interviewDate && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mb-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800 dark:text-blue-400">
                          Entretien programmé le {new Date(application.interviewDate).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Dernière mise à jour: {application.lastUpdate}
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Voir l'offre
                      </Button>
                      <Button variant="outline" size="sm">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Contacter
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredApplications.length === 0 && (
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <FileText className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <Typography variant="h3" className="mb-2">Aucune candidature trouvée</Typography>
              <Typography variant="muted" className="mb-4">
                Essayez de modifier vos critères de recherche ou commencez à postuler !
              </Typography>
              <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                <Briefcase className="h-4 w-4 mr-2" />
                Voir les offres d'emploi
              </Button>
            </CardContent>
          </Card>
        )}
      </Container>
    </div>
  );
}

export default function MyApplicationsPage() {
  return (
    <ProtectedRoute>
      <MyApplicationsContent />
    </ProtectedRoute>
  );
}
