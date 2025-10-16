/**
 * Dashboard Entreprise - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique du dashboard entreprise
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { 
  TrendingUp, 
  Users, 
  Briefcase, 
  Eye,
  MessageCircle,
  Bell,
  Calendar,
  MapPin,
  Clock,
  Star,
  ArrowRight,
  Plus,
  Filter,
  Search,
  Building2,
  DollarSign,
  Globe,
  Target,
  Award,
  Zap,
  CheckCircle,
  AlertCircle,
  UserPlus,
  FileText,
  BarChart3,
  PieChart,
  Activity,
  TrendingDown,
  UserCheck,
  UserX,
  Clock3,
  Mail,
  Phone,
  ExternalLink,
  Edit,
  Trash2,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Download,
  Upload,
  Share2,
  Heart,
  Bookmark
} from "lucide-react";

export default function CompanyDashboardPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");

  // Données simulées pour le dashboard entreprise
  const companyStats = {
    totalJobs: 12,
    activeJobs: 8,
    totalApplications: 156,
    newApplications: 23,
    interviewsScheduled: 8,
    hiredCandidates: 3,
    pendingReviews: 15,
    companyRating: 4.7,
    profileViews: 1247,
    responseRate: 89
  };

  const recentApplications = [
    {
      id: "app-1",
      candidateName: "Marie Dubois",
      candidateTitle: "Développeuse Frontend",
      jobTitle: "Développeur React Senior",
      appliedDate: "15-01-2024",
      status: "pending",
      experience: "5 ans",
      location: "Paris",
      matchScore: 92,
      avatar: "MD"
    },
    {
      id: "app-2", 
      candidateName: "Thomas Martin",
      candidateTitle: "Product Manager",
      jobTitle: "Product Manager Senior",
      appliedDate: "14-01-2024",
      status: "interview",
      experience: "7 ans",
      location: "Lyon",
      matchScore: 88,
      avatar: "TM"
    },
    {
      id: "app-3",
      candidateName: "Sarah Chen",
      candidateTitle: "UX Designer",
      jobTitle: "UX/UI Designer",
      appliedDate: "13-01-2024", 
      status: "accepted",
      experience: "4 ans",
      location: "Marseille",
      matchScore: 95,
      avatar: "SC"
    }
  ];

  const activeJobs = [
    {
      id: "job-1",
      title: "Développeur React Senior",
      department: "Engineering",
      location: "Paris",
      type: "CDI",
      salary: "60-80k€",
      applications: 24,
      views: 156,
      postedDate: "10-01-2024",
      status: "active"
    },
    {
      id: "job-2",
      title: "Product Manager Senior", 
      department: "Product",
      location: "Lyon",
      type: "CDI",
      salary: "70-90k€",
      applications: 18,
      views: 98,
      postedDate: "08-01-2024",
      status: "active"
    },
    {
      id: "job-3",
      title: "UX/UI Designer",
      department: "Design",
      location: "Marseille", 
      type: "CDI",
      salary: "45-65k€",
      applications: 32,
      views: 203,
      postedDate: "05-01-2024",
      status: "active"
    }
  ];

  const upcomingInterviews = [
    {
      id: "int-1",
      candidateName: "Marie Dubois",
      jobTitle: "Développeur React Senior",
      date: "18-01-2024",
      time: "14:00",
      type: "Visioconférence",
      interviewer: "Jean Dupont"
    },
    {
      id: "int-2",
      candidateName: "Thomas Martin", 
      jobTitle: "Product Manager Senior",
      date: "19-01-2024",
      time: "10:30",
      type: "Présentiel",
      interviewer: "Sophie Martin"
    }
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

  const handleQuickAction = (action: string) => {
    toast({
      title: "Action effectuée",
      description: `${action} en cours de traitement...`,
      duration: 2000,
    });
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
        <Container>
          {/* Header */}
          <div className="py-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <Typography variant="h1" className="text-3xl font-bold text-foreground mb-2">
                  Dashboard Entreprise
                </Typography>
                <Typography variant="muted" className="text-lg">
                  Gérez vos offres d'emploi et vos candidatures
                </Typography>
              </div>
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2"
                  onClick={() => handleQuickAction("Exporter les données")}
                >
                  <Download className="h-4 w-4" />
                  Exporter
                </Button>
                <Link href="/company-dashboard/create-job">
                  <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Publier une offre
                  </Button>
                </Link>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex space-x-1 bg-muted/50 p-1 rounded-lg mb-8">
              {[
                { id: "overview", label: "Vue d'ensemble", icon: BarChart3 },
                { id: "jobs", label: "Mes offres", icon: Briefcase },
                { id: "applications", label: "Candidatures", icon: Users },
                { id: "interviews", label: "Entretiens", icon: Calendar },
                { id: "analytics", label: "Analytics", icon: TrendingUp }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="backdrop-blur-sm border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <Typography variant="muted" className="text-sm font-medium">
                            Offres actives
                          </Typography>
                          <Typography variant="h2" className="text-3xl font-bold text-foreground">
                            {companyStats.activeJobs}
                          </Typography>
                          <Typography variant="muted" className="text-sm">
                            sur {companyStats.totalJobs} total
                          </Typography>
                        </div>
                        <div className="h-12 w-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center">
                          <Briefcase className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <Card className="backdrop-blur-sm border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <Typography variant="muted" className="text-sm font-medium">
                            Nouvelles candidatures
                          </Typography>
                          <Typography variant="h2" className="text-3xl font-bold text-foreground">
                            {companyStats.newApplications}
                          </Typography>
                          <Typography variant="muted" className="text-sm">
                            cette semaine
                          </Typography>
                        </div>
                        <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                          <UserPlus className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Card className="backdrop-blur-sm border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <Typography variant="muted" className="text-sm font-medium">
                            Entretiens programmés
                          </Typography>
                          <Typography variant="h2" className="text-3xl font-bold text-foreground">
                            {companyStats.interviewsScheduled}
                          </Typography>
                          <Typography variant="muted" className="text-sm">
                            cette semaine
                          </Typography>
                        </div>
                        <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                          <Calendar className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Card className="backdrop-blur-sm border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <Typography variant="muted" className="text-sm font-medium">
                            Candidats embauchés
                          </Typography>
                          <Typography variant="h2" className="text-3xl font-bold text-foreground">
                            {companyStats.hiredCandidates}
                          </Typography>
                          <Typography variant="muted" className="text-sm">
                            ce mois
                          </Typography>
                        </div>
                        <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                          <UserCheck className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Recent Applications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-foreground">
                          Candidatures récentes
                        </CardTitle>
                        <CardDescription>
                          Les dernières candidatures reçues
                        </CardDescription>
                      </div>
                      <Link href="/company-dashboard/applications">
                        <Button variant="outline" size="sm">
                          Voir toutes
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentApplications.map((application, index) => (
                        <motion.div
                          key={application.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                        >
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
                          <div className="flex items-center gap-3">
                            <Badge className={getStatusColor(application.status)}>
                              {getStatusLabel(application.status)}
                            </Badge>
                            <div className="text-right">
                              <Typography variant="muted" className="text-sm">
                                Match: {application.matchScore}%
                              </Typography>
                            </div>
                            <Button variant="outline" size="sm">
                              Voir le profil
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Active Jobs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-foreground">
                          Offres actives
                        </CardTitle>
                        <CardDescription>
                          Vos offres d'emploi en cours
                        </CardDescription>
                      </div>
                      <Link href="/company-dashboard/jobs">
                        <Button variant="outline" size="sm">
                          Gérer toutes
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {activeJobs.map((job, index) => (
                        <motion.div
                          key={job.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground mb-1">
                                {job.title}
                              </Typography>
                              <Typography variant="muted" className="text-sm">
                                {job.department} • {job.location}
                              </Typography>
                            </div>
                            <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                              {job.status}
                            </Badge>
                          </div>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Briefcase className="h-4 w-4" />
                              {job.type} • {job.salary}
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <Users className="h-4 w-4 text-cyan-500" />
                                {job.applications} candidatures
                              </div>
                              <div className="flex items-center gap-1">
                                <Eye className="h-4 w-4 text-blue-500" />
                                {job.views} vues
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1">
                              <Eye className="h-4 w-4 mr-2" />
                              Voir
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1">
                              <Edit className="h-4 w-4 mr-2" />
                              Modifier
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Upcoming Interviews */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-foreground">
                          Entretiens à venir
                        </CardTitle>
                        <CardDescription>
                          Vos prochains entretiens programmés
                        </CardDescription>
                      </div>
                      <Link href="/company-dashboard/interviews">
                        <Button variant="outline" size="sm">
                          Voir le planning
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingInterviews.map((interview, index) => (
                        <motion.div
                          key={interview.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                              <Calendar className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <Typography variant="h4" className="font-semibold text-foreground">
                                {interview.candidateName}
                              </Typography>
                              <Typography variant="muted" className="text-sm">
                                {interview.jobTitle}
                              </Typography>
                              <Typography variant="muted" className="text-xs">
                                Avec {interview.interviewer}
                              </Typography>
                            </div>
                          </div>
                          <div className="text-right">
                            <Typography variant="h4" className="font-semibold text-foreground">
                              {interview.date}
                            </Typography>
                            <Typography variant="muted" className="text-sm">
                              {interview.time}
                            </Typography>
                            <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 mt-1">
                              {interview.type}
                            </Badge>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          )}

          {/* Other tabs content will be added in next steps */}
          {activeTab !== "overview" && (
            <div className="text-center py-12">
              <Typography variant="h3" className="text-foreground mb-4">
                Section en développement
              </Typography>
              <Typography variant="muted">
                Cette section sera implémentée dans les prochaines étapes
              </Typography>
            </div>
          )}
        </Container>
        <Toaster />
      </div>
    </ProtectedRoute>
  );
}
