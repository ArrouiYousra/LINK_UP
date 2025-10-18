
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
import { 
  Search,
  Filter,
  MapPin,
  Briefcase,
  Calendar,
  Clock,
  TrendingUp,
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
  CircleHelp,
  TrendingDown,
  Archive,
  FileText,
  Download,
  Eye
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import { useMyApplications } from "@/hooks/use-api";

// Interface pour une candidature
interface Application {
  id: string;
  jobTitle: string;
  company: string;
  companyLogo: string;
  location: string;
  status: "pending" | "interview" | "accepted" | "rejected" | "withdrawn";
  isArchived: boolean;
  salaryRange: string;
  documents: {
    cv: {
      name: string;
      url: string;
      uploadedAt: string;
    } | null;
    coverLetter: {
      name: string;
      url: string;
      uploadedAt: string;
    } | null;
    portfolio: {
      name: string;
      url: string;
      uploadedAt: string;
    } | null;
  };
  contractType: string;
  appliedDate: string;
  interviewDate?: string;
  notes?: string;
  isBookmarked: boolean;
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
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [showRecentFirst, setShowRecentFirst] = useState(true);
  const [expandedApplication, setExpandedApplication] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [applicationsPerPage] = useState(5);
  const [showArchived, setShowArchived] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    onConfirm: () => void;
    variant: "default" | "warning" | "danger" | "success" | "info";
    confirmText?: string;
    cancelText?: string;
  }>({
    isOpen: false,
    title: "",
    description: "",
    onConfirm: () => {},
    variant: "default",
  });

  // Récupérer les candidatures depuis l'API
  const { data: apiApplications, loading: applicationsLoading, error: applicationsError } = useMyApplications();

  // Debug: Afficher la structure des données
  console.log('🔍 apiApplications:', apiApplications);
  console.log('🔍 apiApplications?.data:', apiApplications?.data);

  // Fonction pour transformer les données de l'API en format Application
  const transformApiApplication = (apiApp: any): Application => {
    const jobOffer = apiApp.job_offer;
    const company = jobOffer?.company;
    
    return {
      id: apiApp.id_apply?.toString() || apiApp.id?.toString(),
      jobTitle: jobOffer?.title || "Titre non disponible",
      company: company?.name || "Entreprise non disponible",
      companyLogo: company?.logo || "https://via.placeholder.com/40/6c757d/ffffff?text=?",
      location: jobOffer?.location || "Localisation non disponible",
      status: apiApp.status || "pending",
      isArchived: apiApp.is_archived || false,
      salaryRange: jobOffer?.salary_min && jobOffer?.salary_max 
        ? `${jobOffer.salary_min}-${jobOffer.salary_max}k€`
        : "Salaire non spécifié",
      documents: {
        cv: null, // TODO: Récupérer depuis application_documents
        coverLetter: null, // TODO: Récupérer depuis application_documents
        portfolio: null // TODO: Récupérer depuis application_documents
      },
      contractType: jobOffer?.contract_type || "Type non spécifié",
      appliedDate: apiApp.application_date 
        ? new Date(apiApp.application_date).toLocaleDateString('fr-FR')
        : "Date non disponible",
      interviewDate: apiApp.interview_date 
        ? new Date(apiApp.interview_date).toLocaleDateString('fr-FR')
        : undefined,
      notes: apiApp.notes || undefined,
      isBookmarked: false, // TODO: Implémenter le système de favoris
      recruiterName: company?.recruiter_name || undefined,
      recruiterEmail: company?.recruiter_email || undefined,
      jobDescription: jobOffer?.description || "Description non disponible",
      requirements: jobOffer?.requirements ? JSON.parse(jobOffer.requirements) : [],
      benefits: jobOffer?.benefits ? JSON.parse(jobOffer.benefits) : [],
      experience: jobOffer?.experience || "Non spécifié",
      education: jobOffer?.education || "Non spécifié",
      remote: jobOffer?.remote || false,
      urgency: jobOffer?.urgency || "low"
    };
  };

  // Utiliser les données de l'API
  const applications: Application[] = apiApplications?.data 
    ? apiApplications.data.map(transformApiApplication)
    : [];

  // Filtres disponibles
  const filters = [
    { id: "all", label: "Toutes", count: applications.filter(a => a.isArchived === showArchived).length },
    { id: "pending", label: "En cours", count: applications.filter(a => a.status === "pending" && a.isArchived === showArchived).length },
    { id: "interview", label: "Entretiens", count: applications.filter(a => a.status === "interview" && a.isArchived === showArchived).length },
    { id: "accepted", label: "Acceptées", count: applications.filter(a => a.status === "accepted" && a.isArchived === showArchived).length },
    { id: "rejected", label: "Refusées", count: applications.filter(a => a.status === "rejected" && a.isArchived === showArchived).length },
    { id: "bookmarked", label: "Favoris", count: applications.filter(a => a.isBookmarked && a.isArchived === showArchived).length }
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
      case "withdrawn":
        return "Retirée";
      default:
        return "Inconnu";
    }
  };

  const getStatusColor = (status: Application["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "interview":
        return "bg-blue-100 text-blue-800";
      case "accepted":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "withdrawn":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getUrgencyColor = (urgency: Application["urgency"]) => {
    switch (urgency) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Fonction utilitaire pour convertir DD-MM-YYYY en Date
  const parseDate = (dateString: string): Date => {
    const [day, month, year] = dateString.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  // Filtrage et tri des candidatures
  const filteredApplications = applications
    .filter(application => {
      const matchesArchive = application.isArchived === showArchived;
      
      const matchesSearch = 
        application.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        application.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = 
        selectedFilter === "all" ||
        (selectedFilter === "bookmarked" && application.isBookmarked) ||
        application.status === selectedFilter;
      
      return matchesArchive && matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (showRecentFirst) {
        // Les plus récents en premier
        return parseDate(b.appliedDate).getTime() - parseDate(a.appliedDate).getTime();
      } else {
        // Les plus anciens en premier
        return parseDate(a.appliedDate).getTime() - parseDate(b.appliedDate).getTime();
      }
    });

  // Pagination
  const totalPages = Math.ceil(filteredApplications.length / applicationsPerPage);
  const startIndex = (currentPage - 1) * applicationsPerPage;
  const endIndex = startIndex + applicationsPerPage;
  const paginatedApplications = filteredApplications.slice(startIndex, endIndex);

  // Helper pour ouvrir les modales de confirmation
  const openConfirmationModal = (
    title: string,
    description: string,
    onConfirm: () => void,
    variant: "default" | "warning" | "danger" | "success" | "info" = "default",
    confirmText?: string,
    cancelText?: string
  ) => {
    setConfirmationModal({
      isOpen: true,
      title,
      description,
      onConfirm,
      variant,
      confirmText,
      cancelText,
    });
  };

  const closeConfirmationModal = () => {
    setConfirmationModal(prev => ({ ...prev, isOpen: false }));
  };

  // Actions
  const toggleBookmark = (applicationId: string) => {
    const application = applications.find(a => a.id === applicationId);
    const isBookmarked = application?.isBookmarked;
    
    // TODO: Implémenter l'API call pour toggle bookmark
    // API: PUT /api/applications/:id/bookmark
    // Pour l'instant, on affiche juste un message
    toast({
      title: isBookmarked ? "Candidature retirée des favoris" : "Candidature ajoutée aux favoris",
      description: isBookmarked 
        ? `"${application?.jobTitle}" chez ${application?.company} a été retirée de vos favoris.`
        : `"${application?.jobTitle}" chez ${application?.company} a été ajoutée à vos favoris.`,
      variant: "default",
      duration: 3000,
    });
  };

  const withdrawApplication = (applicationId: string) => {
    const application = applications.find(a => a.id === applicationId);
    
    openConfirmationModal(
      "Retirer ma candidature",
      `Êtes-vous sûr de vouloir retirer votre candidature pour "${application?.jobTitle}" chez ${application?.company} ?\n\nCette action ne peut pas être annulée.`,
      () => {
        // TODO: Implémenter l'API call pour retirer la candidature
        // API: PUT /api/applications/:id/withdraw
        // await api.withdrawApplication(applicationId);
        
        // Pour l'instant, on affiche juste un message
        toast({
          title: "Candidature retirée",
          description: `Votre candidature pour "${application?.jobTitle}" chez ${application?.company} a été retirée avec succès.`,
          variant: "default",
          duration: 4000,
        });
      },
      "warning",
      "Retirer",
      "Annuler"
    );
  };


  const viewInterviewDetails = (applicationId: string) => {
    const application = applications.find(a => a.id === applicationId);
    if (application?.interviewDate) {
      // TODO: Implémenter l'API call pour récupérer les détails de l'entretien
      // API: GET /api/applications/:id/interview-details
      // const details = await api.getInterviewDetails(applicationId);
      
      toast({
        title: "Détails de l'entretien",
        description: `Entretien programmé le ${application.interviewDate} pour "${application.jobTitle}" chez ${application.company}. Préparez-vous bien et bonne chance !`,
        variant: "default",
        duration: 5000,
      });
    }
  };

  const requestFeedback = (applicationId: string) => {
    const application = applications.find(a => a.id === applicationId);
    
    openConfirmationModal(
      "Demander un retour",
      `Voulez-vous demander un retour détaillé pour votre candidature "${application?.jobTitle}" chez ${application?.company} ?\n\nUn email sera envoyé au recruteur pour obtenir des informations sur votre candidature.`,
      () => {
        // TODO: Implémenter l'API call pour demander un retour
        // API: POST /api/applications/:id/feedback-request
        // await api.requestFeedback(applicationId);
        
        toast({
          title: "Demande de retour envoyée",
          description: `Votre demande de retour détaillé a été envoyée à ${application?.company} pour votre candidature "${application?.jobTitle}". Vous recevrez une réponse dans les plus brefs délais.`,
          variant: "default",
          duration: 4000,
        });
      },
      "info",
      "Envoyer la demande",
      "Annuler"
    );
  };

  const toggleArchive = (applicationId: string) => {
    const application = applications.find(a => a.id === applicationId);
    const action = application?.isArchived ? "désarchiver" : "archiver";
    const actionPast = application?.isArchived ? "désarchivée" : "archivée";
    
    openConfirmationModal(
      application?.isArchived ? "Désarchiver la candidature" : "Archiver la candidature",
      `Êtes-vous sûr de vouloir ${action} votre candidature pour "${application?.jobTitle}" chez ${application?.company} ?\n\n${application?.isArchived ? "Elle redeviendra visible dans vos candidatures actives." : "Elle sera déplacée vers vos candidatures archivées."}`,
      () => {
        // TODO: Implémenter l'API call pour archiver/désarchiver
        // API: PUT /api/applications/:id/archive
        // await api.toggleArchive(applicationId);
        
        // Pour l'instant, on affiche juste un message
        toast({
          title: application?.isArchived ? "Candidature désarchivée" : "Candidature archivée",
          description: `Votre candidature pour "${application?.jobTitle}" chez ${application?.company} a été ${actionPast} avec succès.`,
          variant: "default",
          duration: 3000,
        });
      },
      "default",
      application?.isArchived ? "Désarchiver" : "Archiver",
      "Annuler"
    );
  };


  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
        {/* Header */}
        <section className="bg-gradient-to-r from-primary/5 to-secondary/5 py-12">
          <Container>
            <div className="text-center mb-8">
              <Typography variant="h1" className="mb-4">
                Mes Candidatures
              </Typography>
              <Typography variant="lead" className="text-muted-foreground max-w-2xl mx-auto">
                Suivez l'état de vos candidatures et gérez vos opportunités professionnelles en un seul endroit.
              </Typography>
            </div>

          </Container>
        </section>

        <Container className="py-8">


          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar - Filtres et recherche */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-1"
            >
              <Card className="backdrop-blur-sm border-0 shadow-lg mb-6">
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
                            : "hover:bg-muted"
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
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {filter.count}
                          </Badge>
                        )}
                      </Button>
                    ))}
                  </div>

                  {/* Tri simple */}
                  <div className="space-y-2 mb-4">
                    <Button
                      variant={showRecentFirst ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShowRecentFirst(!showRecentFirst)}
                      className="w-full"
                    >
                      {showRecentFirst ? <TrendingUp className="h-4 w-4 mr-2" /> : <TrendingDown className="h-4 w-4 mr-2" />}
                      {showRecentFirst ? "Les plus récents" : "Les plus anciens"}
                    </Button>
                  </div>

                  {/* Toggle archivées */}
                  <div className="space-y-2">
                    <Button
                      variant={showArchived ? "default" : "outline"}
                      size="sm"
                      onClick={() => {
                        setShowArchived(!showArchived);
                        setCurrentPage(1); // Reset à la première page
                      }}
                      className="w-full"
                    >
                      <Archive className="h-4 w-4 mr-2" />
                      {showArchived ? "Candidatures actives" : "Candidatures archivées"}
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
              {/* État de chargement */}
              {applicationsLoading && (
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
                    <Typography variant="h4" className="text-xl font-semibold mb-2">
                      Chargement de vos candidatures...
                    </Typography>
                    <Typography variant="muted">
                      Veuillez patienter pendant que nous récupérons vos données.
                    </Typography>
                  </CardContent>
                </Card>
              )}

              {/* État d'erreur */}
              {applicationsError && !applicationsLoading && (
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <CircleX className="h-12 w-12 text-red-500 mx-auto mb-4" />
                    <Typography variant="h4" className="text-xl font-semibold mb-2 text-red-600">
                      Erreur de chargement
                    </Typography>
                    <Typography variant="muted" className="mb-4">
                      {applicationsError}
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

              {/* Liste des candidatures ou message vide */}
              {!applicationsLoading && !applicationsError && paginatedApplications.length === 0 ? (
                <Card className="backdrop-blur-sm border-0 shadow-lg">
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
                  {paginatedApplications.map((application) => (
                    <Card
                      key={application.id}
                      className="backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <CardContent className="p-6">
                        {/* Header de la candidature */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <img
                              src={application.companyLogo}
                              alt={application.company}
                              className="h-12 w-12 rounded-lg object-cover border border-border"
                            />
                            <div>
                              <Typography variant="h4" className="text-lg font-bold text-foreground">
                                {application.jobTitle}
                              </Typography>
                              <Typography variant="muted" className="text-sm text-muted-foreground">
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
                              <Badge className="bg-red-100 text-red-800">
                                <Zap className="h-3 w-3 mr-1" />
                                Urgent
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Informations de base */}
                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-2 text-cyan-500" />
                            <span>{application.contractType}</span>
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-2 text-cyan-500" />
                            <span>{application.salaryRange}</span>
                          </div>
                        </div>

                        {/* Date de postulation */}
                        <div className="flex items-center text-sm text-muted-foreground mb-4">
                          <Calendar className="h-4 w-4 mr-2 text-cyan-500" />
                          <span>Postulé le {application.appliedDate}</span>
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
                            {application.status === "pending" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => withdrawApplication(application.id)}
                                className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                              >
                                <CircleX className="h-4 w-4 mr-2" />
                                Retirer ma candidature
                              </Button>
                            )}
                            {application.status === "interview" && application.interviewDate && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => viewInterviewDetails(application.id)}
                                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                              >
                                <CalendarCheck className="h-4 w-4 mr-2" />
                                Entretien programmé le {application.interviewDate}
                              </Button>
                            )}
                            {application.status === "rejected" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => requestFeedback(application.id)}
                                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                              >
                                <FileText className="h-4 w-4 mr-2" />
                                Demander un retour
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => toggleArchive(application.id)}
                              className="text-gray-600 hover:text-gray-700 hover:bg-gray-50"
                            >
                              <Archive className="h-4 w-4 mr-2" />
                              {application.isArchived ? "Désarchiver" : "Archiver"}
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
                            className="mt-4 pt-4 border-t border-border"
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
                                  </div>
                                </div>
                              )}

                              {/* Documents joints */}
                              <div className="md:col-span-2">
                                <Typography variant="h5" className="text-sm font-semibold mb-2">
                                  Documents envoyés
                                </Typography>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                  {/* CV */}
                                  {application.documents.cv && (
                                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border">
                                      <div className="flex items-center space-x-2">
                                        <FileText className="h-4 w-4 text-cyan-500" />
                                        <div>
                                          <p className="text-sm font-medium text-foreground">CV</p>
                                          <p className="text-xs text-muted-foreground">
                                            {application.documents.cv.name}
                                          </p>
                                          <p className="text-xs text-muted-foreground">
                                            Envoyé le {application.documents.cv.uploadedAt}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="flex space-x-1">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => window.open(application.documents.cv!.url, '_blank')}
                                          className="h-8 w-8 p-0"
                                        >
                                          <Eye className="h-3 w-3" />
                                        </Button>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => {
                                            const link = document.createElement('a');
                                            link.href = application.documents.cv!.url;
                                            link.download = application.documents.cv!.name;
                                            link.click();
                                          }}
                                          className="h-8 w-8 p-0"
                                        >
                                          <Download className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>
                                  )}

                                  {/* Lettre de motivation */}
                                  {application.documents.coverLetter && (
                                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border">
                                      <div className="flex items-center space-x-2">
                                        <FileText className="h-4 w-4 text-cyan-500" />
                                        <div>
                                          <p className="text-sm font-medium text-foreground">Lettre de motivation</p>
                                          <p className="text-xs text-muted-foreground">
                                            {application.documents.coverLetter.name}
                                          </p>
                                          <p className="text-xs text-muted-foreground">
                                            Envoyée le {application.documents.coverLetter.uploadedAt}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="flex space-x-1">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => window.open(application.documents.coverLetter!.url, '_blank')}
                                          className="h-8 w-8 p-0"
                                        >
                                          <Eye className="h-3 w-3" />
                                        </Button>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => {
                                            const link = document.createElement('a');
                                            link.href = application.documents.coverLetter!.url;
                                            link.download = application.documents.coverLetter!.name;
                                            link.click();
                                          }}
                                          className="h-8 w-8 p-0"
                                        >
                                          <Download className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>
                                  )}

                                  {/* Portfolio */}
                                  {application.documents.portfolio && (
                                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border">
                                      <div className="flex items-center space-x-2">
                                        <FileText className="h-4 w-4 text-cyan-500" />
                                        <div>
                                          <p className="text-sm font-medium text-foreground">Portfolio</p>
                                          <p className="text-xs text-muted-foreground">
                                            {application.documents.portfolio.name}
                                          </p>
                                          <p className="text-xs text-muted-foreground">
                                            Envoyé le {application.documents.portfolio.uploadedAt}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="flex space-x-1">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => window.open(application.documents.portfolio!.url, '_blank')}
                                          className="h-8 w-8 p-0"
                                        >
                                          <Eye className="h-3 w-3" />
                                        </Button>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => {
                                            const link = document.createElement('a');
                                            link.href = application.documents.portfolio!.url;
                                            link.download = application.documents.portfolio!.name;
                                            link.click();
                                          }}
                                          className="h-8 w-8 p-0"
                                        >
                                          <Download className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center gap-2"
                  >
                    <ChevronDown className="h-4 w-4 rotate-90" />
                    Précédent
                  </Button>
                  
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      
                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(pageNum)}
                          className="w-10 h-10"
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </div>
                  
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-2"
                  >
                    Suivant
                    <ChevronDown className="h-4 w-4 -rotate-90" />
                  </Button>
                </div>
              )}

              {/* Info pagination */}
              {filteredApplications.length > 0 && (
                <div className="text-center text-sm text-muted-foreground mt-4">
                  Affichage de {startIndex + 1} à {Math.min(endIndex, filteredApplications.length)} sur {filteredApplications.length} candidatures
                </div>
              )}
            </motion.div>
          </div>
        </Container>
        <Toaster />
        
        {/* Modal de confirmation */}
        <ConfirmationModal
          isOpen={confirmationModal.isOpen}
          onClose={closeConfirmationModal}
          onConfirm={confirmationModal.onConfirm}
          title={confirmationModal.title}
          description={confirmationModal.description}
          variant={confirmationModal.variant}
          confirmText={confirmationModal.confirmText}
          cancelText={confirmationModal.cancelText}
        />
      </div>
    </ProtectedRoute>
  );
}

export default function MyApplicationsPage() {
  return <MyApplicationsContent />;
}