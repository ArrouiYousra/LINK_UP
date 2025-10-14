/**
 * Page de gestion des candidatures - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique des candidatures
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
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
  ChevronRight
} from "lucide-react";

export default function ApplicationsPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedJob, setSelectedJob] = useState("all");
  const [expandedApplication, setExpandedApplication] = useState<string | null>(null);

  // Données simulées des candidatures
  const applications = [
    {
      id: "app-1",
      candidateName: "Marie Dubois",
      candidateTitle: "Développeuse Frontend",
      candidateEmail: "marie.dubois@email.com",
      candidatePhone: "+33 6 12 34 56 78",
      jobTitle: "Développeur React Senior",
      appliedDate: "15-01-2024",
      status: "pending",
      experience: "5 ans",
      location: "Paris",
      matchScore: 92,
      avatar: "MD",
      skills: ["React", "TypeScript", "Node.js", "GraphQL"],
      coverLetter: "Passionnée par le développement frontend, je souhaite rejoindre votre équipe pour contribuer à des projets innovants...",
      cvUrl: "/cv/marie-dubois.pdf",
      portfolioUrl: "https://mariedubois.dev"
    },
    {
      id: "app-2", 
      candidateName: "Thomas Martin",
      candidateTitle: "Product Manager",
      candidateEmail: "thomas.martin@email.com",
      candidatePhone: "+33 6 23 45 67 89",
      jobTitle: "Product Manager Senior",
      appliedDate: "14-01-2024",
      status: "interview",
      experience: "7 ans",
      location: "Lyon",
      matchScore: 88,
      avatar: "TM",
      skills: ["Product Strategy", "Agile", "Analytics", "User Research"],
      coverLetter: "Avec 7 ans d'expérience en product management, je suis enthousiaste à l'idée de rejoindre votre entreprise...",
      cvUrl: "/cv/thomas-martin.pdf",
      portfolioUrl: "https://thomasmartin.com"
    },
    {
      id: "app-3",
      candidateName: "Sarah Chen",
      candidateTitle: "UX Designer",
      candidateEmail: "sarah.chen@email.com",
      candidatePhone: "+33 6 34 56 78 90",
      jobTitle: "UX/UI Designer",
      appliedDate: "13-01-2024", 
      status: "accepted",
      experience: "4 ans",
      location: "Marseille",
      matchScore: 95,
      avatar: "SC",
      skills: ["Figma", "Sketch", "Prototyping", "User Testing"],
      coverLetter: "Designer UX passionnée, je souhaite apporter ma créativité et mon expertise à votre équipe...",
      cvUrl: "/cv/sarah-chen.pdf",
      portfolioUrl: "https://sarahchen.design"
    },
    {
      id: "app-4",
      candidateName: "Alexandre Moreau",
      candidateTitle: "Développeur Full Stack",
      candidateEmail: "alexandre.moreau@email.com",
      candidatePhone: "+33 6 45 67 89 01",
      jobTitle: "Développeur React Senior",
      appliedDate: "12-01-2024",
      status: "rejected",
      experience: "6 ans",
      location: "Toulouse",
      matchScore: 75,
      avatar: "AM",
      skills: ["React", "Python", "Django", "PostgreSQL"],
      coverLetter: "Développeur full stack avec une forte expérience backend, je suis intéressé par ce poste...",
      cvUrl: "/cv/alexandre-moreau.pdf",
      portfolioUrl: "https://alexandremoreau.dev"
    }
  ];

  const jobs = [
    { id: "all", title: "Toutes les offres" },
    { id: "job-1", title: "Développeur React Senior" },
    { id: "job-2", title: "Product Manager Senior" },
    { id: "job-3", title: "UX/UI Designer" }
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

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || app.status === selectedStatus;
    const matchesJob = selectedJob === "all" || app.jobTitle === jobs.find(j => j.id === selectedJob)?.title;
    
    return matchesSearch && matchesStatus && matchesJob;
  });

  const handleStatusChange = (applicationId: string, newStatus: string) => {
    toast({
      title: "Statut mis à jour",
      description: `Le statut de la candidature a été changé en "${getStatusLabel(newStatus)}"`,
      duration: 2000,
    });
    // TODO: Implémenter la logique de mise à jour du statut
  };

  const handleContactCandidate = (candidateEmail: string) => {
    toast({
      title: "Contact initié",
      description: `Email envoyé à ${candidateEmail}`,
      duration: 2000,
    });
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
        <Container>
          {/* Header */}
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
                  Gérez et suivez toutes vos candidatures
                </Typography>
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
                      {jobs.map(job => (
                        <option key={job.id} value={job.id}>
                          {job.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Actions</label>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Exporter
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Applications List */}
          <div className="space-y-4">
            {filteredApplications.map((application, index) => (
              <motion.div
                key={application.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {application.avatar}
                        </div>
                        <div>
                          <Typography variant="h4" className="font-semibold text-foreground">
                            {application.candidateName}
                          </Typography>
                          <Typography variant="muted" className="text-sm">
                            {application.candidateTitle} • {application.experience} • {application.location}
                          </Typography>
                          <Typography variant="muted" className="text-xs">
                            Candidature pour {application.jobTitle} • {application.appliedDate}
                          </Typography>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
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
                        
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setExpandedApplication(
                              expandedApplication === application.id ? null : application.id
                            )}
                          >
                            {expandedApplication === application.id ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MessageCircle className="h-4 w-4" />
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
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Candidate Info */}
                          <div className="space-y-4">
                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Informations du candidat
                              </Typography>
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <Mail className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{application.candidateEmail}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{application.candidatePhone}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <MapPin className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{application.location}</span>
                                </div>
                              </div>
                            </div>

                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Compétences
                              </Typography>
                              <div className="flex flex-wrap gap-2">
                                {application.skills.map((skill, skillIndex) => (
                                  <Badge key={skillIndex} variant="secondary">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Lettre de motivation
                              </Typography>
                              <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-lg">
                                {application.coverLetter}
                              </p>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="space-y-4">
                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Actions
                              </Typography>
                              <div className="space-y-2">
                                <Button 
                                  variant="outline" 
                                  className="w-full justify-start"
                                  onClick={() => window.open(application.cvUrl, '_blank')}
                                >
                                  <Download className="h-4 w-4 mr-2" />
                                  Télécharger le CV
                                </Button>
                                <Button 
                                  variant="outline" 
                                  className="w-full justify-start"
                                  onClick={() => window.open(application.portfolioUrl, '_blank')}
                                >
                                  <ExternalLink className="h-4 w-4 mr-2" />
                                  Voir le portfolio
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
                            </div>

                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-3">
                                Changer le statut
                              </Typography>
                              <div className="grid grid-cols-2 gap-2">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => handleStatusChange(application.id, "interview")}
                                  disabled={application.status === "interview"}
                                >
                                  Entretien
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => handleStatusChange(application.id, "accepted")}
                                  disabled={application.status === "accepted"}
                                >
                                  Accepter
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => handleStatusChange(application.id, "rejected")}
                                  disabled={application.status === "rejected"}
                                >
                                  Refuser
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => handleStatusChange(application.id, "pending")}
                                  disabled={application.status === "pending"}
                                >
                                  En attente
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

          {/* Empty State */}
          {filteredApplications.length === 0 && (
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-8 w-8 text-muted-foreground" />
                </div>
                <Typography variant="h3" className="text-foreground mb-2">
                  Aucune candidature trouvée
                </Typography>
                <Typography variant="muted" className="mb-6">
                  Aucune candidature ne correspond à vos critères de recherche
                </Typography>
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
              </CardContent>
            </Card>
          )}
        </Container>
        <Toaster />
      </div>
    </ProtectedRoute>
  );
}
