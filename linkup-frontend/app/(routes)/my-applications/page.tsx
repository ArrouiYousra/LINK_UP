/**
 * Page Mes Candidatures - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique des candidatures de l'utilisateur
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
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
  FileText,
  TrendingUp,
  Plus,
  Trash2,
  Mail,
  Bookmark,
  BookmarkCheck,
  Zap,
  DollarSign,
  User,
  ChevronDown,
  ChevronUp,
  CalendarCheck,
  CircleCheck,
  CircleX,
  CirclePause,
  CircleHelp,
  BarChart3,
  TrendingDown
} from "lucide-react";
import { cn } from "@/lib/utils";

// Interface pour une candidature
interface Application {
  id: string;
  jobTitle: string;
  company: string;
  companyLogo: string;
  location: string;
  status: "pending" | "interview" | "accepted" | "rejected" | "waiting" | "withdrawn";
  salaryRange: string;
  contractType: string;
  appliedDate: string;
  interviewDate?: string;
  notes?: string;
  isBookmarked: boolean;
  lastUpdate: string;
  recruiterName?: string;
  recruiterEmail?: string;
  jobDescription: string;
  requirements: string[];
  benefits: string[];
  experience: string;
  education: string;
  remote: boolean;
  urgency: "low" | "medium" | "high";
}

function MyApplicationsContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [expandedApplication, setExpandedApplication] = useState<string | null>(null);
  const [showStats, setShowStats] = useState(true);

  // Données simulées des candidatures
  const applications: Application[] = [
    {
      id: "app-1",
      jobTitle: "Développeur Frontend React",
      company: "TechCorp",
      companyLogo: "https://via.placeholder.com/40/007bff/ffffff?text=TC",
      location: "Paris, France",
      status: "pending",
      salaryRange: "45-65k€",
      contractType: "CDI",
      appliedDate: "2024-01-15",
      lastUpdate: "2024-01-16",
      isBookmarked: true,
      recruiterName: "Marie Dubois",
      recruiterEmail: "marie.dubois@techcorp.com",
      jobDescription: "Nous recherchons un développeur Frontend React passionné pour rejoindre notre équipe dynamique.",
      requirements: ["React", "TypeScript", "CSS", "Git"],
      benefits: ["Télétravail", "Mutuelle", "Tickets restaurant"],
      experience: "3-5 ans",
      education: "Bac+3 minimum",
      remote: true,
      urgency: "medium"
    },
    {
      id: "app-2",
      jobTitle: "Product Manager",
      company: "StartupX",
      companyLogo: "https://via.placeholder.com/40/28a745/ffffff?text=SX",
      location: "Lyon, France",
      status: "interview",
      salaryRange: "55-75k€",
      contractType: "CDI",
      appliedDate: "2024-01-10",
      interviewDate: "2024-01-25",
      lastUpdate: "2024-01-20",
      isBookmarked: false,
      recruiterName: "Jean Martin",
      recruiterEmail: "jean.martin@startupx.com",
      jobDescription: "Gérer le développement de nos produits innovants dans le secteur fintech.",
      requirements: ["Product Management", "Agile", "Analytics", "Communication"],
      benefits: ["Équipe jeune", "Formations", "Stock options"],
      experience: "5-7 ans",
      education: "Bac+5",
      remote: false,
      urgency: "high"
    },
    {
      id: "app-3",
      jobTitle: "UX Designer",
      company: "DesignStudio",
      companyLogo: "https://via.placeholder.com/40/ffc107/ffffff?text=DS",
      location: "Remote",
      status: "rejected",
      salaryRange: "40-60k€",
      contractType: "Freelance",
      appliedDate: "2024-01-05",
      lastUpdate: "2024-01-18",
      isBookmarked: false,
      recruiterName: "Sophie Chen",
      recruiterEmail: "sophie.chen@designstudio.com",
      jobDescription: "Créer des expériences utilisateur exceptionnelles pour nos clients.",
      requirements: ["Figma", "Adobe Creative Suite", "Prototyping", "User Research"],
      benefits: ["Télétravail total", "Matériel fourni", "Workshops créatifs"],
      experience: "2-4 ans",
      education: "Design ou équivalent",
      remote: true,
      urgency: "low"
    },
    {
      id: "app-4",
      jobTitle: "Data Scientist",
      company: "DataCorp",
      companyLogo: "https://via.placeholder.com/40/17a2b8/ffffff?text=DC",
      location: "Nantes, France",
      status: "accepted",
      salaryRange: "60-80k€",
      contractType: "CDI",
      appliedDate: "2024-01-01",
      lastUpdate: "2024-01-22",
      isBookmarked: true,
      recruiterName: "Pierre Leroy",
      recruiterEmail: "pierre.leroy@datacorp.com",
      jobDescription: "Analyser des données complexes pour optimiser nos processus métier.",
      requirements: ["Python", "Machine Learning", "SQL", "Statistics"],
      benefits: ["Mutuelle premium", "Salle de sport", "Cantine bio"],
      experience: "4-6 ans",
      education: "Master en Data Science",
      remote: false,
      urgency: "medium"
    },
    {
      id: "app-5",
      jobTitle: "DevOps Engineer",
      company: "CloudTech",
      companyLogo: "https://via.placeholder.com/40/6f42c1/ffffff?text=CT",
      location: "Bordeaux, France",
      status: "waiting",
      salaryRange: "50-70k€",
      contractType: "CDI",
      appliedDate: "2024-01-12",
      lastUpdate: "2024-01-19",
      isBookmarked: false,
      recruiterName: "Alexandre Moreau",
      recruiterEmail: "alexandre.moreau@cloudtech.com",
      jobDescription: "Maintenir et optimiser notre infrastructure cloud.",
      requirements: ["AWS", "Docker", "Kubernetes", "Terraform"],
      benefits: ["Transports verts", "Bonus écologiques", "Projets à impact"],
      experience: "3-5 ans",
      education: "Bac+3 minimum",
      remote: true,
      urgency: "low"
    },
    {
      id: "app-6",
      jobTitle: "Ingénieur Logiciel",
      company: "Innovate Solutions",
      companyLogo: "https://via.placeholder.com/40/fd7e14/ffffff?text=IS",
      location: "Lille, France",
      status: "pending",
      salaryRange: "40-60k€",
      contractType: "CDI",
      appliedDate: "2024-01-18",
      lastUpdate: "2024-01-19",
      isBookmarked: true,
      recruiterName: "Camille Rousseau",
      recruiterEmail: "camille.rousseau@innovate.com",
      jobDescription: "Développer des solutions logicielles innovantes pour nos clients.",
      requirements: ["Java", "Spring", "Microservices", "PostgreSQL"],
      benefits: ["Formation continue", "Équipe internationale", "Projets variés"],
      experience: "2-4 ans",
      education: "Bac+3 minimum",
      remote: false,
      urgency: "medium"
    }
  ];

  // Filtres disponibles
  const filters = [
    { id: "all", label: "Toutes", count: applications.length },
    { id: "pending", label: "En cours", count: applications.filter(a => a.status === "pending").length },
    { id: "interview", label: "Entretiens", count: applications.filter(a => a.status === "interview").length },
    { id: "accepted", label: "Acceptées", count: applications.filter(a => a.status === "accepted").length },
    { id: "rejected", label: "Refusées", count: applications.filter(a => a.status === "rejected").length },
    { id: "waiting", label: "En attente", count: applications.filter(a => a.status === "waiting").length },
    { id: "bookmarked", label: "Favoris", count: applications.filter(a => a.isBookmarked).length }
  ];

  // Fonctions utilitaires
  const getStatusIcon = (status: Application["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "interview":
        return <CalendarCheck className="h-4 w-4 text-blue-500" />;
      case "accepted":
        return <CircleCheck className="h-4 w-4 text-green-500" />;
      case "rejected":
        return <CircleX className="h-4 w-4 text-red-500" />;
      case "waiting":
        return <CirclePause className="h-4 w-4 text-gray-500" />;
      case "withdrawn":
        return <CircleHelp className="h-4 w-4 text-gray-500" />;
      default:
        return <CircleHelp className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusLabel = (status: Application["status"]) => {
    switch (status) {
      case "pending":
        return "En cours";
      case "interview":
        return "Entretien programmé";
      case "accepted":
        return "Acceptée";
      case "rejected":
        return "Refusée";
      case "waiting":
        return "En attente";
      case "withdrawn":
        return "Retirée";
      default:
        return "Inconnu";
    }
  };

  const getStatusColor = (status: Application["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "interview":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "accepted":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "waiting":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
      case "withdrawn":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getUrgencyColor = (urgency: Application["urgency"]) => {
    switch (urgency) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  // Filtrage et tri des candidatures
  const filteredApplications = applications
    .filter(application => {
      const matchesSearch = 
        application.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        application.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = 
        selectedFilter === "all" ||
        (selectedFilter === "bookmarked" && application.isBookmarked) ||
        application.status === selectedFilter;
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case "date":
          comparison = new Date(a.appliedDate).getTime() - new Date(b.appliedDate).getTime();
          break;
        case "company":
          comparison = a.company.localeCompare(b.company);
          break;
        case "status":
          comparison = a.status.localeCompare(b.status);
          break;
        default:
          comparison = 0;
      }
      
      return sortOrder === "asc" ? comparison : -comparison;
    });

  // Statistiques
  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === "pending").length,
    interviews: applications.filter(a => a.status === "interview").length,
    accepted: applications.filter(a => a.status === "accepted").length,
    rejected: applications.filter(a => a.status === "rejected").length,
    bookmarked: applications.filter(a => a.isBookmarked).length
  };

  // Actions
  const toggleBookmark = (applicationId: string) => {
    // TODO: Implémenter l'API call pour toggle bookmark
    // API: PUT /api/applications/:id/bookmark
    const application = applications.find(a => a.id === applicationId);
    if (application) {
      // Simulation de la mise à jour locale
      application.isBookmarked = !application.isBookmarked;
      // Ici on ferait l'appel API réel
      // await api.toggleBookmark(applicationId);
    }
  };

  const deleteApplication = (applicationId: string) => {
    const application = applications.find(a => a.id === applicationId);
    if (confirm(`Êtes-vous sûr de vouloir supprimer votre candidature pour "${application?.jobTitle}" chez ${application?.company} ?`)) {
      // TODO: Implémenter l'API call pour supprimer
      // API: DELETE /api/applications/:id
      // await api.deleteApplication(applicationId);
      
      // Simulation de la suppression locale
      const index = applications.findIndex(a => a.id === applicationId);
      if (index > -1) {
        applications.splice(index, 1);
        // Ici on ferait un re-render ou une mise à jour d'état
      }
    }
  };

  const contactRecruiter = (application: Application) => {
    if (application.recruiterEmail) {
      const subject = `Candidature pour ${application.jobTitle}`;
      const body = `Bonjour ${application.recruiterName || 'Madame/Monsieur'},

Je vous contacte concernant ma candidature pour le poste de ${application.jobTitle} chez ${application.company}.

Cordialement,
[Votre nom]`;
      
      window.open(`mailto:${application.recruiterEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
    } else {
      // TODO: Implémenter un toast ou notification pour remplacer alert
      console.warn('Email du recruteur non disponible');
    }
  };

  const createNewApplication = () => {
    // TODO: Implémenter un modal ou redirection vers une page de création
    // Pour l'instant, on peut rediriger vers une page de création ou ouvrir un modal
    // window.location.href = '/applications/create';
    // ou
    // setShowCreateModal(true);
    
    // Simulation temporaire - à remplacer par une vraie interface
    const newApplication = {
      id: `app-${Date.now()}`,
      jobTitle: 'Nouveau Poste',
      company: 'Nouvelle Entreprise',
      companyLogo: 'https://via.placeholder.com/40/007bff/ffffff?text=NE',
      location: 'Paris, France',
      status: 'pending' as const,
      salaryRange: 'À définir',
      contractType: 'CDI',
      appliedDate: new Date().toISOString().split('T')[0],
      lastUpdate: new Date().toISOString().split('T')[0],
      isBookmarked: false,
      jobDescription: 'Description du poste à compléter',
      requirements: ['Compétences à définir'],
      benefits: ['Avantages à définir'],
      experience: 'À définir',
      education: 'À définir',
      remote: false,
      urgency: 'medium' as const
    };
    
    // Ajouter à la liste (simulation)
    applications.unshift(newApplication);
    // TODO: Implémenter la mise à jour d'état React pour re-render
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container className="py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <BackButton fallbackPath="/dashboard" />
              <Typography variant="h2" className="text-2xl font-bold text-slate-900 dark:text-white">
                Mes Candidatures
              </Typography>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowStats(!showStats)}
              >
                {showStats ? <ChevronUp className="h-4 w-4 mr-2" /> : <ChevronDown className="h-4 w-4 mr-2" />}
                {showStats ? 'Masquer' : 'Afficher'} les stats
              </Button>
              <Button 
                className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700"
                onClick={createNewApplication}
              >
                <Plus className="h-4 w-4 mr-2" />
                Nouvelle Candidature
              </Button>
            </div>
          </div>

          {/* Statistiques */}
          {showStats && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-cyan-600" />
                    Aperçu de mes candidatures
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-cyan-600 mb-1">{stats.total}</div>
                      <Typography variant="muted" className="text-xs">Total</Typography>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-600 mb-1">{stats.pending}</div>
                      <Typography variant="muted" className="text-xs">En cours</Typography>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">{stats.interviews}</div>
                      <Typography variant="muted" className="text-xs">Entretiens</Typography>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">{stats.accepted}</div>
                      <Typography variant="muted" className="text-xs">Acceptées</Typography>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600 mb-1">{stats.rejected}</div>
                      <Typography variant="muted" className="text-xs">Refusées</Typography>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">{stats.bookmarked}</div>
                      <Typography variant="muted" className="text-xs">Favoris</Typography>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar - Filtres et recherche */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-1"
            >
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Filter className="h-5 w-5 mr-2 text-cyan-600" />
                    Filtres
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Recherche */}
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Rechercher..."
                      className="pl-9"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  {/* Filtres de statut */}
                  <div className="space-y-2 mb-4">
                    {filters.map((filter) => (
                      <Button
                        key={filter.id}
                        variant={selectedFilter === filter.id ? "default" : "ghost"}
                        className={cn(
                          "w-full justify-start",
                          selectedFilter === filter.id
                            ? "bg-cyan-500 text-white hover:bg-cyan-600"
                            : "hover:bg-slate-100 dark:hover:bg-slate-700"
                        )}
                        onClick={() => setSelectedFilter(filter.id)}
                      >
                        {filter.label}
                        {filter.count !== undefined && (
                          <Badge
                            variant="secondary"
                            className={cn(
                              "ml-auto",
                              selectedFilter === filter.id
                                ? "bg-white text-cyan-600"
                                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                            )}
                          >
                            {filter.count}
                          </Badge>
                        )}
                      </Button>
                    ))}
                  </div>

                  {/* Tri */}
                  <div className="space-y-2">
                    <Typography variant="h5" className="text-sm font-semibold mb-2">
                      Trier par
                    </Typography>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-sm"
                    >
                      <option value="date">Date de candidature</option>
                      <option value="company">Entreprise</option>
                      <option value="status">Statut</option>
                    </select>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                      className="w-full"
                    >
                      {sortOrder === "asc" ? <TrendingUp className="h-4 w-4 mr-2" /> : <TrendingDown className="h-4 w-4 mr-2" />}
                      {sortOrder === "asc" ? "Croissant" : "Décroissant"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contenu principal - Liste des candidatures */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-3"
            >
              {filteredApplications.length === 0 ? (
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <Typography variant="h4" className="text-xl font-semibold mb-2">
                      Aucune candidature trouvée
                    </Typography>
                    <Typography variant="muted">
                      Ajustez vos filtres ou commencez à postuler !
                    </Typography>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {filteredApplications.map((application) => (
                    <Card
                      key={application.id}
                      className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <CardContent className="p-6">
                        {/* Header de la candidature */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <img
                              src={application.companyLogo}
                              alt={application.company}
                              className="h-12 w-12 rounded-lg object-cover border border-slate-200 dark:border-slate-700"
                            />
                            <div>
                              <Typography variant="h4" className="text-lg font-bold text-slate-900 dark:text-white">
                                {application.jobTitle}
                              </Typography>
                              <Typography variant="muted" className="text-sm text-slate-600 dark:text-slate-300">
                                {application.company} • {application.location}
                              </Typography>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={cn("flex items-center gap-1", getStatusColor(application.status))}>
                              {getStatusIcon(application.status)}
                              {getStatusLabel(application.status)}
                            </Badge>
                            {application.urgency === "high" && (
                              <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                                <Zap className="h-3 w-3 mr-1" />
                                Urgent
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Informations de base */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-700 dark:text-slate-300 mb-4">
                          <div className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-2 text-cyan-500" />
                            <span>{application.contractType}</span>
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-2 text-cyan-500" />
                            <span>{application.salaryRange}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2 text-cyan-500" />
                            <span>Postulé le {application.appliedDate}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2 text-cyan-500" />
                            <span>Mis à jour {application.lastUpdate}</span>
                          </div>
                          {application.interviewDate && (
                            <div className="flex items-center col-span-2 md:col-span-4 text-blue-600 dark:text-blue-400 font-semibold">
                              <CalendarCheck className="h-4 w-4 mr-2" />
                              <span>Entretien programmé le {application.interviewDate}</span>
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setExpandedApplication(
                                expandedApplication === application.id ? null : application.id
                              )}
                            >
                              {expandedApplication === application.id ? (
                                <ChevronUp className="h-4 w-4 mr-2" />
                              ) : (
                                <ChevronDown className="h-4 w-4 mr-2" />
                              )}
                              {expandedApplication === application.id ? 'Masquer' : 'Détails'}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => toggleBookmark(application.id)}
                            >
                              {application.isBookmarked ? (
                                <BookmarkCheck className="h-4 w-4 mr-2 text-yellow-500" />
                              ) : (
                                <Bookmark className="h-4 w-4 mr-2" />
                              )}
                              {application.isBookmarked ? 'Favori' : 'Favoris'}
                            </Button>
                          </div>
                          <div className="flex items-center space-x-2">
                            {application.recruiterEmail && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => contactRecruiter(application)}
                              >
                                <Mail className="h-4 w-4 mr-2" />
                                Contacter
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deleteApplication(application.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Détails expandables */}
                        {expandedApplication === application.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {/* Description du poste */}
                              <div>
                                <Typography variant="h5" className="text-sm font-semibold mb-2">
                                  Description du poste
                                </Typography>
                                <Typography variant="muted" className="text-sm">
                                  {application.jobDescription}
                                </Typography>
                              </div>

                              {/* Compétences requises */}
                              <div>
                                <Typography variant="h5" className="text-sm font-semibold mb-2">
                                  Compétences requises
                                </Typography>
                                <div className="flex flex-wrap gap-2">
                                  {application.requirements.map((req, index) => (
                                    <Badge key={index} variant="secondary" className="text-xs">
                                      {req}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              {/* Avantages */}
                              <div>
                                <Typography variant="h5" className="text-sm font-semibold mb-2">
                                  Avantages
                                </Typography>
                                <div className="flex flex-wrap gap-2">
                                  {application.benefits.map((benefit, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {benefit}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              {/* Informations recruteur */}
                              {application.recruiterName && (
                                <div>
                                  <Typography variant="h5" className="text-sm font-semibold mb-2">
                                    Contact recruteur
                                  </Typography>
                                  <div className="space-y-1">
                                    <div className="flex items-center text-sm">
                                      <User className="h-4 w-4 mr-2 text-cyan-500" />
                                      <span>{application.recruiterName}</span>
                                    </div>
                                    {application.recruiterEmail && (
                                      <div className="flex items-center text-sm">
                                        <Mail className="h-4 w-4 mr-2 text-cyan-500" />
                                        <span>{application.recruiterEmail}</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </Container>
      </div>
    </ProtectedRoute>
  );
}

export default function MyApplicationsPage() {
  return <MyApplicationsContent />;
}