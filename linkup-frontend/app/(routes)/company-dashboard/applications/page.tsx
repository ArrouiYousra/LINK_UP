/**
 * Page de gestion des candidatures - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique des candidatures
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { useAuth } from "@/contexts/AuthContext";
import { useCompanyApplications, useUpdateApplicationStatusByCompany } from "@/hooks/use-api";
import CompanyHeader from "@/components/layout/company-header";
import { InterviewScheduler } from "@/components/ui/interview-scheduler";
import { Pagination } from "@/components/ui/pagination";
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Eye, 
  MessageCircle, 
  Calendar,
  User,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  XCircle,
  Clock3,
  Download,
  Mail,
  Phone,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  FileText,
  FileImage,
  X
} from "lucide-react";

export default function ApplicationsPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedJob, setSelectedJob] = useState("all");
  const [expandedApplication, setExpandedApplication] = useState<string | null>(null);
  const [schedulerOpen, setSchedulerOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDocuments, setShowDocuments] = useState<string | null>(null);
  const itemsPerPage = 5;

  // Gérer les paramètres d'URL pour le filtre
  useEffect(() => {
    const candidateId = searchParams.get('candidate');
    const jobId = searchParams.get('job');
    
    if (candidateId && jobId) {
      // Filtrer pour cette candidature spécifique
      setSelectedJob(jobId);
    }
  }, [searchParams]);

  // Récupérer les candidatures depuis l'API
  // Pour les entreprises, l'ID est dans le JWT 'sub' field
  const companyId = user && 'sub' in user ? user.sub : (user as any)?.id_company || 0;
  
  const { data: apiApplications, loading: applicationsLoading, error: applicationsError, refetch: refetchApplications } = useCompanyApplications(
    companyId,
    {
      status: selectedStatus === "all" ? undefined : selectedStatus,
      jobId: selectedJob === "all" ? undefined : parseInt(selectedJob)
    }
  );

  // Afficher automatiquement les documents si on vient du dashboard
  useEffect(() => {
    const candidateId = searchParams.get('candidate');
    const jobId = searchParams.get('job');
    
    if (candidateId && jobId && apiApplications && typeof apiApplications === 'object' && apiApplications !== null && 'data' in apiApplications) {
      const targetApplication = (apiApplications as any).data.find((app: any) => 
        app.id === `${candidateId}-${jobId}`
      );
      if (targetApplication) {
        setExpandedApplication(targetApplication.id);
      }
    }
  }, [apiApplications, searchParams]);

  // Hook pour mettre à jour le statut des candidatures (pour les entreprises)
  const { mutate: updateStatus, loading: isUpdatingStatus } = useUpdateApplicationStatusByCompany();

  // Rafraîchir les candidatures uniquement lors des actions utilisateur
  // (suppression du rechargement automatique pour améliorer l'UX)

  // Debug: Afficher les données reçues (à supprimer en production)
  if (process.env.NODE_ENV === 'development') {
    console.log('🔍 Debug candidatures:', {
      companyId,
      apiApplications,
      user,
      applicationsCount: (apiApplications as any)?.data?.length || 0
    });
    
    // Debug spécifique pour les documents
    if ((apiApplications as any)?.data?.length > 0) {
      console.log('📄 Debug documents:', (apiApplications as any).data.map((app: any) => ({
        candidateName: `${app.user_?.firstname} ${app.user_?.lastname}`,
        notes: app.notes,
        documents: app.application_documents,
        hasCoverLetterDoc: app.application_documents?.some((doc: any) => doc.document_type === 'cover_letter')
      })));
    }
  }

  // Transformer les données de l'API pour l'affichage
  const applications = ((apiApplications as any)?.data || []).map((app: any) => {
    // Extraire les documents
    const documents = app.application_documents || [];
    const cvDocument = documents.find((doc: any) => doc.document_type === 'cv');
    const coverLetterDocument = documents.find((doc: any) => doc.document_type === 'cover_letter');
    const portfolioDocument = documents.find((doc: any) => doc.document_type === 'portfolio');

    return {
      id: `${app.id_user}-${app.id_job_offer}`,
      candidateName: `${app.user_?.firstname || ''} ${app.user_?.lastname || ''}`.trim(),
      candidateTitle: app.user_?.job_title || app.user_?.bio_pro || 'Candidat',
      candidateEmail: app.user_?.email || '',
      candidatePhone: app.user_?.phone || '',
      jobTitle: app.job_offer?.title || 'Offre d\'emploi',
      appliedDate: new Date(app.application_date).toLocaleDateString('fr-FR'),
      status: app.status,
      experience: app.user_?.experience_level || 'Non spécifié',
      location: app.user_?.city || 'Non spécifié',
      matchScore: Math.floor(Math.random() * 30) + 70, // Score simulé pour l'instant
      avatar: `${app.user_?.firstname?.[0] || ''}${app.user_?.lastname?.[0] || ''}`.toUpperCase(),
      skills: Array.isArray(app.user_?.skills) ? app.user_.skills : (app.user_?.skills ? app.user_.skills.split(',').map((s: string) => s.trim()) : []),
      coverLetter: app.notes || (coverLetterDocument ? "Lettre de motivation disponible en document" : "Aucune lettre de motivation fournie"),
      coverLetterUrl: coverLetterDocument?.file_url || null,
      coverLetterFileName: coverLetterDocument?.file_name || null,
      cvUrl: cvDocument?.file_url || "#",
      cvFileName: cvDocument?.file_name || null,
      portfolioUrl: portfolioDocument?.file_url || app.user_?.portfolio_link || app.user_?.linkedin_link || "#",
      portfolioFileName: portfolioDocument?.file_name || null,
      hasDocuments: {
        cv: !!cvDocument,
        coverLetter: !!coverLetterDocument,
        portfolio: !!portfolioDocument
      }
    };
  });

  // Extraire les offres d'emploi uniques des candidatures
  const jobs = [
    { id: "all", title: "Toutes les offres" },
    ...Array.from(new Set(applications.map((app: any) => app.jobTitle)))
      .map((title, index) => ({ id: title, title })) // Utiliser le titre comme ID pour éviter les conflits
  ];

  const statusOptions = [
    { id: "all", label: "Tous les statuts", color: "bg-gray-100 text-gray-800" },
    { id: "pending", label: "En attente", color: "bg-yellow-100 text-yellow-800" },
    { id: "interview", label: "Entretien", color: "bg-blue-100 text-blue-800" },
    { id: "accepted", label: "Accepté", color: "bg-green-100 text-green-800" },
    { id: "rejected", label: "Refusé", color: "bg-red-100 text-red-800" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
      case "interview": return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
      case "accepted": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "rejected": return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending": return "En attente";
      case "interview": return "Entretien";
      case "accepted": return "Accepté";
      case "rejected": return "Refusé";
      default: return "Inconnu";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock3 className="h-4 w-4" />;
      case "interview": return <Calendar className="h-4 w-4" />;
      case "accepted": return <CheckCircle className="h-4 w-4" />;
      case "rejected": return <XCircle className="h-4 w-4" />;
      default: return <Clock3 className="h-4 w-4" />;
    }
  };

  const filteredApplications = applications.filter((app: any) => {
    const matchesSearch = app.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || app.status === selectedStatus;
    const matchesJob = selectedJob === "all" || app.jobTitle === selectedJob;
    
    return matchesSearch && matchesStatus && matchesJob;
  });

  // Logique de pagination
  const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedApplications = filteredApplications.slice(startIndex, endIndex);

  // Réinitialiser la page quand les filtres changent
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedStatus, selectedJob]);

  // Gestion du loading
  if (applicationsLoading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
          <CompanyHeader />
          <div className="pt-20 pb-16">
            <Container>
              <div className="py-8">
                <div className="flex items-center justify-center min-h-[400px]">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
                    <Typography variant="muted">Chargement des candidatures...</Typography>
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  // Gestion des erreurs
  if (applicationsError) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
          <CompanyHeader />
          <div className="pt-20 pb-16">
            <Container>
              <div className="py-8">
                <div className="flex items-center justify-center min-h-[400px]">
                  <div className="text-center">
                    <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                      <XCircle className="h-8 w-8 text-red-600" />
                    </div>
                    <Typography variant="h4" className="text-xl font-semibold mb-2">
                      Erreur de chargement
                    </Typography>
                    <Typography variant="muted" className="mb-6">
                      Impossible de charger les candidatures. Veuillez réessayer.
                    </Typography>
                    <Button onClick={() => refetchApplications()} variant="default">
                      Réessayer
                    </Button>
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const handleStatusChange = (applicationId: string, newStatus: string) => {
    const [userId, jobId] = applicationId.split('-');
    
    updateStatus({ 
      jobId: parseInt(jobId), 
      status: newStatus,
      additionalData: { id_user: parseInt(userId) }
    });
  };

  const handleScheduleInterview = (application: any) => {
    setSelectedApplication(application);
    setSchedulerOpen(true);
  };

  const handleRescheduleInterview = (application: any) => {
    // Même fonction que handleScheduleInterview, mais avec un message différent
    setSelectedApplication(application);
    setSchedulerOpen(true);
  };

  const handleInterviewScheduled = (interviewData: {
    date: string;
    time: string;
    type: string;
    location?: string;
    notes?: string;
  }) => {
    if (!selectedApplication) return;

    const [userId, jobId] = selectedApplication.id.split('-');
    
    // Combiner date et heure pour créer un timestamp ISO
    const interviewDateTime = new Date(`${interviewData.date}T${interviewData.time}`).toISOString();
    
    updateStatus({ 
      jobId: parseInt(jobId), 
      status: "interview",
      additionalData: { 
        id_user: parseInt(userId),
        interview_date: interviewDateTime,
        notes: interviewData.notes || `Entretien ${interviewData.type} programmé pour le ${interviewData.date} à ${interviewData.time}${interviewData.location ? ` - ${interviewData.location}` : ''}`
      }
    });

    setSchedulerOpen(false);
    setSelectedApplication(null);
    
    const isRescheduling = selectedApplication.status === "interview";
    
    toast({
      title: isRescheduling ? "Entretien reprogrammé" : "Entretien programmé",
      description: `${isRescheduling ? "Entretien reprogrammé" : "Entretien programmé"} avec ${selectedApplication.candidateName} pour le ${interviewData.date} à ${interviewData.time}`,
      duration: 3000,
    });
  };

  const handleContactCandidate = (candidateEmail: string) => {
    // Ouvrir le client email par défaut
    window.open(`mailto:${candidateEmail}?subject=Candidature - Suivi`, '_blank');
    
    toast({
      title: "Client email ouvert",
      description: `Prêt à envoyer un email à ${candidateEmail}`,
      duration: 2000,
    });
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
        <CompanyHeader />
        
        {/* Contenu principal avec padding pour le header fixe */}
        <div className="pt-20 pb-16">
        <Container>
            {/* Header de la page */}
          <div className="py-8">
            <div className="flex items-center gap-4 mb-6">
              <Link href="/company-dashboard">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour au dashboard
                </Button>
              </Link>
              <div>
                <Typography variant="h1" className="text-3xl font-bold text-foreground mb-2">
                  Gestion des candidatures
                </Typography>
                <Typography variant="muted" className="text-lg">
                    Gérez et suivez toutes les candidatures reçues
                </Typography>
                {!applicationsLoading && (
                  <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                    <span>
                      {filteredApplications.length} candidature{filteredApplications.length > 1 ? 's' : ''} 
                      {filteredApplications.length !== applications.length && ` (filtrée${filteredApplications.length > 1 ? 's' : ''} sur ${applications.length})`}
                    </span>
                    {totalPages > 1 && (
                      <span>• Page {currentPage} sur {totalPages}</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Rechercher</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Nom, poste..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Statut</label>
                    <select
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                    >
                      {statusOptions.map(option => (
                        <option key={option.id} value={option.id}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Offre d'emploi</label>
                    <select
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={selectedJob}
                      onChange={(e) => setSelectedJob(e.target.value)}
                    >
                      {jobs.map((job: any) => (
                        <option key={job.id} value={job.id}>
                          {job.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Actions</label>
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => refetchApplications()}
                        disabled={applicationsLoading}
                      >
                        <Clock className="h-4 w-4 mr-2" />
                        {applicationsLoading ? 'Actualisation...' : 'Actualiser'}
                      </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Exporter
                    </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Applications List */}
          <div className="space-y-4 mb-8">
            {paginatedApplications.map((application: any, index: number) => (
              <motion.div
                key={application.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {application.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <Typography variant="h4" className="font-semibold text-foreground">
                            {application.candidateName}
                          </Typography>
                          <Typography variant="muted" className="text-sm">
                            {application.candidateTitle} • {application.experience} • {application.location}
                          </Typography>
                          <Typography variant="muted" className="text-xs">
                            Candidature pour {application.jobTitle} • {application.appliedDate}
                          </Typography>
                          
                          {/* Informations de contact directement visibles */}
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Mail className="h-3 w-3 flex-shrink-0" />
                              <span className="truncate max-w-[150px]">{application.candidateEmail}</span>
                            </div>
                            {application.candidatePhone && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Phone className="h-3 w-3 flex-shrink-0" />
                                <span className="truncate">{application.candidatePhone}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-1">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm font-medium text-foreground">
                              {application.matchScore}% match
                            </span>
                          </div>
                          <Badge className={getStatusColor(application.status)}>
                            {getStatusIcon(application.status)}
                            <span className="ml-1">{getStatusLabel(application.status)}</span>
                          </Badge>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setExpandedApplication(
                              expandedApplication === application.id ? null : application.id
                            )}
                            className="min-w-[100px]"
                          >
                            {expandedApplication === application.id ? (
                              <>
                                <ChevronDown className="h-4 w-4 mr-1" />
                                Réduire
                              </>
                            ) : (
                              <>
                                <ChevronRight className="h-4 w-4 mr-1" />
                                Voir détails
                              </>
                            )}
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setExpandedApplication(application.id)}
                            className="min-w-[100px]"
                            disabled={!application.hasDocuments.cv && !application.coverLetter}
                          >
                            <FileText className="h-4 w-4 mr-1" />
                            Voir le CV
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleContactCandidate(application.candidateEmail)}
                            className="min-w-[100px]"
                          >
                            <Mail className="h-4 w-4 mr-1" />
                            Contacter
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedApplication === application.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 pt-6 border-t border-border"
                      >
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                          {/* Candidate Info */}
                          <div className="space-y-4">
                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Informations du candidat
                              </Typography>
                              <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                  <Mail className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{application.candidateEmail}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{application.candidatePhone || 'Non renseigné'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <MapPin className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{application.location}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <User className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{application.experience}</span>
                                </div>
                              </div>
                            </div>

                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Compétences
                              </Typography>
                              <div className="flex flex-wrap gap-2">
                                {application.skills.length > 0 ? (
                                  application.skills.map((skill: any, skillIndex: number) => (
                                  <Badge key={skillIndex} variant="secondary">
                                    {skill}
                                  </Badge>
                                  ))
                                ) : (
                                  <span className="text-sm text-muted-foreground">Aucune compétence renseignée</span>
                                )}
                              </div>
                              </div>
                            </div>

                          {/* Lettre de motivation */}
                          <div className="space-y-4">
                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Lettre de motivation
                              </Typography>
                              <div className="bg-muted/30 p-4 rounded-lg border border-border">
                                <div className="space-y-3">
                                  {/* Texte de la lettre de motivation */}
                                  <div>
                                    <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                                {application.coverLetter}
                              </p>
                                  </div>
                                  
                                  {/* Bouton de téléchargement si document disponible */}
                                  {application.hasDocuments.coverLetter && (
                                    <div className="pt-2 border-t border-border">
                                      <Button 
                                        variant="outline" 
                                        size="sm"
                                        onClick={() => window.open(application.coverLetterUrl, '_blank')}
                                        className="w-full"
                                      >
                                        <Download className="h-4 w-4 mr-2" />
                                        Télécharger la lettre de motivation
                                        {application.coverLetterFileName && ` (${application.coverLetterFileName})`}
                                      </Button>
                                    </div>
                                  )}
                                  
                                  {/* Indicateur si seulement du texte est disponible */}
                                  {!application.hasDocuments.coverLetter && application.coverLetter !== "Aucune lettre de motivation fournie" && (
                                    <div className="pt-2 border-t border-border">
                                      <p className="text-xs text-muted-foreground italic">
                                        📝 Lettre de motivation en texte uniquement
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="space-y-4">
                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Documents & Contact
                              </Typography>
                              <div className="space-y-2">
                                <Button 
                                  variant="outline" 
                                  className="w-full justify-start"
                                  onClick={() => window.open(application.cvUrl, '_blank')}
                                  disabled={!application.hasDocuments.cv}
                                >
                                  <Download className="h-4 w-4 mr-2" />
                                  {application.hasDocuments.cv ? 
                                    `Télécharger le CV${application.cvFileName ? ` (${application.cvFileName})` : ''}` : 
                                    'CV non disponible'
                                  }
                                </Button>
                                <Button 
                                  variant="outline" 
                                  className="w-full justify-start"
                                  onClick={() => window.open(application.portfolioUrl, '_blank')}
                                  disabled={!application.hasDocuments.portfolio && application.portfolioUrl === "#"}
                                >
                                  <ExternalLink className="h-4 w-4 mr-2" />
                                  {application.hasDocuments.portfolio ? 
                                    `Voir le portfolio${application.portfolioFileName ? ` (${application.portfolioFileName})` : ''}` : 
                                    (application.portfolioUrl !== "#" ? 'Voir le portfolio' : 'Portfolio non disponible')
                                  }
                                </Button>
                                <Button 
                                  variant="outline" 
                                  className="w-full justify-start"
                                  onClick={() => handleContactCandidate(application.candidateEmail)}
                                >
                                  <Mail className="h-4 w-4 mr-2" />
                                  Contacter le candidat
                                </Button>
                              </div>
                              
                              {/* Indicateur de documents disponibles */}
                              <div className="mt-3 pt-3 border-t border-border">
                                <Typography variant="muted" className="text-xs mb-2">
                                  Documents disponibles :
                                </Typography>
                                <div className="flex flex-wrap gap-1">
                                  {application.hasDocuments.cv && (
                                    <Badge variant="secondary" className="text-xs">
                                      <Download className="h-3 w-3 mr-1" />
                                      CV
                                    </Badge>
                                  )}
                                  {application.hasDocuments.coverLetter && (
                                    <Badge variant="secondary" className="text-xs">
                                      <Download className="h-3 w-3 mr-1" />
                                      Lettre
                                    </Badge>
                                  )}
                                  {application.hasDocuments.portfolio && (
                                    <Badge variant="secondary" className="text-xs">
                                      <ExternalLink className="h-3 w-3 mr-1" />
                                      Portfolio
                                    </Badge>
                                  )}
                                  {!application.hasDocuments.cv && !application.hasDocuments.coverLetter && !application.hasDocuments.portfolio && (
                                    <Badge variant="outline" className="text-xs">
                                      Aucun document
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Décision
                              </Typography>
                              
                              {/* Indication de l'état actuel */}
                              <div className="mb-4 p-3 rounded-lg bg-muted/30 border border-border">
                                <div className="flex items-center gap-2 mb-2">
                                  {getStatusIcon(application.status)}
                                  <span className="text-sm font-medium text-foreground">
                                    Statut actuel : {getStatusLabel(application.status)}
                                  </span>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {application.status === "pending" && "Toutes les actions sont possibles"}
                                  {application.status === "interview" && "Entretien programmé - Peut encore accepter ou refuser"}
                                  {application.status === "accepted" && "Candidat accepté - Aucune autre action possible"}
                                  {application.status === "rejected" && "Candidat refusé - Aucune autre action possible"}
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Button 
                                  size="sm" 
                                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                                  onClick={() => handleStatusChange(application.id, "accepted")}
                                  disabled={application.status === "accepted" || application.status === "rejected" || isUpdatingStatus}
                                >
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Accepter
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                                  onClick={() => application.status === "interview" ? handleRescheduleInterview(application) : handleScheduleInterview(application)}
                                  disabled={application.status === "accepted" || application.status === "rejected" || isUpdatingStatus}
                                >
                                  <Calendar className="h-4 w-4 mr-2" />
                                  {application.status === "interview" ? "Reprogrammer entretien" : "Programmer entretien"}
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                                  onClick={() => handleStatusChange(application.id, "rejected")}
                                  disabled={application.status === "accepted" || application.status === "rejected" || isUpdatingStatus}
                                >
                                  <XCircle className="h-4 w-4 mr-2" />
                                  Refuser
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="w-full"
                                  onClick={() => handleStatusChange(application.id, "pending")}
                                  disabled={application.status === "pending" || application.status === "accepted" || application.status === "rejected" || isUpdatingStatus}
                                >
                                  <Clock3 className="h-4 w-4 mr-2" />
                                  Remettre en attente
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {filteredApplications.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={filteredApplications.length}
              itemsPerPage={itemsPerPage}
              startIndex={startIndex}
              endIndex={endIndex}
            />
          )}

          {/* Empty State */}
          {filteredApplications.length === 0 && !applicationsLoading && (
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-8 w-8 text-muted-foreground" />
                </div>
                <Typography variant="h3" className="text-foreground mb-2">
                  {applications.length === 0 ? "Aucune candidature reçue" : "Aucune candidature trouvée"}
                </Typography>
                <Typography variant="muted" className="mb-6">
                  {applications.length === 0 
                    ? "Vous n'avez pas encore reçu de candidatures. Créez des offres d'emploi pour attirer des candidats."
                    : "Aucune candidature ne correspond à vos critères de recherche"
                  }
                </Typography>
                {applications.length === 0 ? (
                  <div className="flex gap-3 justify-center">
                    <Button asChild>
                      <Link href="/company-dashboard/jobs">
                        Créer une offre d'emploi
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/company-dashboard">
                        Retour au dashboard
                      </Link>
                    </Button>
                  </div>
                ) : (
                <Button 
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedStatus("all");
                    setSelectedJob("all");
                  }}
                >
                  Effacer les filtres
                </Button>
                )}
              </CardContent>
            </Card>
          )}
        </Container>
        </div>
        
        {/* Interview Scheduler Modal */}
        {selectedApplication && (
          <InterviewScheduler
            isOpen={schedulerOpen}
            onClose={() => {
              setSchedulerOpen(false);
              setSelectedApplication(null);
            }}
            onSchedule={handleInterviewScheduled}
            candidateName={selectedApplication.candidateName}
            jobTitle={selectedApplication.jobTitle}
            loading={isUpdatingStatus}
            isRescheduling={selectedApplication.status === "interview"}
          />
        )}
        
        <Toaster />
      </div>
    </ProtectedRoute>
  );
}