/**
 * Dashboard Candidat - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique du dashboard candidat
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
import { useProfileCompletion } from "@/hooks/use-profile-completion";
import { useAuth } from "@/contexts/AuthContext";
import { useJobs, useMyApplications, useSavedJobs } from "@/hooks/use-api";
import { useConversations } from "@/hooks/use-messages";
import { 
  TrendingUp, 
  Users,
  Briefcase, 
  Eye,
  Heart,
  MessageCircle,
  Star,
  ArrowRight,
  Plus,
  Filter,
  Search,
  User,
  Settings,
  Bookmark,
  Send,
  CheckCircle,
  AlertCircle,
  Target,
  Award,
  Zap,
  Building2,
  DollarSign,
  Globe,
  FileText,
  Camera,
  Edit3,
  Share2,
  Download,
  Trash2,
  MoreHorizontal,
  MapPin,
  Clock
} from "lucide-react";

function DashboardContent() {
  const [activeTab, setActiveTab] = useState("jobs");
  const { toast } = useToast();
  const { user: authUser, isAuthenticated } = useAuth();
  const { 
    completion, 
    isProfileComplete, 
    profileCompletionPercentage, 
    nextSteps 
  } = useProfileCompletion();

  // Récupérer les données depuis l'API
  const { data: jobs, loading: jobsLoading } = useJobs({ limit: 5 });
  
  // Hooks conditionnels - seulement si l'utilisateur est authentifié
  const { data: applications, loading: applicationsLoading } = useMyApplications();
  const { data: conversations, loading: conversationsLoading } = useConversations();
  const { data: savedJobs, loading: savedJobsLoading } = useSavedJobs();
  
  // Types sûrs pour les données
  const jobsData = jobs as any;
  const applicationsData = applications as any;
  const conversationsData = conversations as any;
  const savedJobsData = savedJobs as any;

  // Debug: Afficher les données utilisateur (temporaire)
  if (authUser && 'id_user' in authUser) {
    console.log('🔍 Dashboard - Données utilisateur:', {
      name: `${authUser.firstname} ${authUser.lastname}`,
      profession: authUser.bio_pro,
      city: authUser.city,
      country: authUser.country
    });
  }

  // Données utilisateur - utiliser les données d'authentification si disponibles
  const user = authUser && 'id_user' in authUser ? {
    id: authUser.id_user,
    name: `${authUser.firstname} ${authUser.lastname}`,
    title: authUser.bio_pro || "Profession non définie",
    location: authUser.city ? `${authUser.city}${authUser.country ? `, ${authUser.country}` : ''}` : "Localisation non définie",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", // TODO: Récupérer depuis les fichiers utilisateur
    profileCompletion: profileCompletionPercentage,
    connections: authUser.connexion_index || 0,
    profileViews: authUser.profile_views || 0,
    applications: applicationsData?.data?.length || 0,
    messages: conversationsData?.length || 0 // Nombre de conversations
  } : {
    id: "user-123",
    name: "Jean Dupont",
    title: "Développeur Frontend React",
    location: "Paris, France",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    profileCompletion: 85,
    connections: 247,
    profileViews: 1234,
    applications: 23,
    messages: 12
  };

  // Statistiques principales
  const stats = [
    {
      title: "Candidatures",
      value: user.applications.toString(),
      change: "+8%",
      trend: "up",
      icon: Briefcase,
      color: "text-cyan-500"
    },
    {
      title: "Messages",
      value: user.messages.toString(),
      change: "-2%",
      trend: "down",
      icon: MessageCircle,
      color: "text-teal-500"
    }
  ];


  // Offres d'emploi recommandées - utiliser les données de l'API
  const recommendedJobs = (jobsData?.items || []).slice(0, 3).map((job: any) => ({
    id: job.Id_job_offer,
    title: job.title,
    company: job.company?.name || "Entreprise",
    companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80", // TODO: Logo de l'entreprise
    location: job.location,
    type: job.contract_type,
    salary: job.salary_min && job.salary_max ? `${job.salary_min}-${job.salary_max}k€` : "Salaire non spécifié",
    match: Math.floor(Math.random() * 20) + 80, // TODO: Calculer le match réel
    postedAt: new Date(job.published_at).toLocaleDateString('fr-FR'),
    skills: job.industry ? [job.industry] : ["Technologies"],
    isBookmarked: Array.isArray(savedJobsData?.data) ? savedJobsData.data.some((saved: any) => saved.job_offer?.Id_job_offer === job.Id_job_offer) : false
  })) || [
    {
      id: 1,
      title: "Développeur Frontend React",
      company: "TechCorp",
      companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      location: "Paris, France",
      type: "CDI",
      salary: "45-65k€",
      match: 95,
      postedAt: "Il y a 1 jour",
      skills: ["React", "TypeScript", "Node.js"],
      isBookmarked: false
    },
    {
      id: 2,
      title: "Product Manager",
      company: "StartupX",
      companyLogo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      location: "Lyon, France",
      type: "CDI",
      salary: "55-75k€",
      match: 87,
      postedAt: "Il y a 2 jours",
      skills: ["Product Management", "Agile", "Analytics"],
      isBookmarked: true
    },
    {
      id: 3,
      title: "UX Designer",
      company: "DesignStudio",
      companyLogo: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      location: "Remote",
      type: "Freelance",
      salary: "400-600€/jour",
      match: 82,
      postedAt: "Il y a 3 jours",
      skills: ["Figma", "User Research", "Prototyping"],
      isBookmarked: false
    }
  ];

  // Emplois sauvegardés - utiliser les données de l'API
  const savedJobsList = (savedJobsData?.data || []).slice(0, 3).map((saved: any) => ({
    id: saved.job_offer?.id_job_offer,
    title: saved.job_offer?.title || "Titre non disponible",
    company: saved.job_offer?.company?.name || "Entreprise non spécifiée",
    companyLogo: saved.job_offer?.company?.website ? 
      `https://logo.clearbit.com/${new URL(saved.job_offer.company.website).hostname}` : 
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    location: saved.job_offer?.location || "Localisation non spécifiée",
    type: saved.job_offer?.contract_type || "Type non spécifié",
    salary: saved.job_offer?.salary_min && saved.job_offer?.salary_max ? 
      `${saved.job_offer.salary_min}-${saved.job_offer.salary_max}k€` : "Salaire non spécifié",
    savedAt: new Date(saved.saved_at).toLocaleDateString('fr-FR'),
    industry: saved.job_offer?.industry || saved.job_offer?.company?.industry,
    experience: saved.job_offer?.experience,
    publishedAt: saved.job_offer?.published_at ? new Date(saved.job_offer.published_at).toLocaleDateString('fr-FR') : null,
    isBookmarked: true
  }));

  // Candidatures en cours - utiliser les données de l'API
  const recentApplications = (Array.isArray(applicationsData?.data) ? applicationsData.data.slice(0, 3).map((app: any) => ({
    id: app.id_job_offer,
    jobTitle: app.job_offer?.title || "Poste non spécifié",
    company: app.job_offer?.company?.name || "Entreprise",
    status: app.status === 'pending' ? 'En attente' : 
            app.status === 'reviewed' ? 'En cours' :
            app.status === 'accepted' ? 'Accepté' :
            app.status === 'rejected' ? 'Refusé' : app.status,
    appliedDate: new Date(app.application_date).toLocaleDateString('fr-FR'),
    nextStep: app.status === 'pending' ? 'En attente de réponse' :
              app.status === 'reviewed' ? 'Entretien en cours' :
              app.status === 'accepted' ? 'Félicitations !' :
              app.status === 'rejected' ? 'Aucune' : 'En cours',
    match: Math.floor(Math.random() * 20) + 80 // TODO: Calculer le match réel
  })) : []) || [
    {
      id: 1,
      jobTitle: "Développeur Frontend React",
      company: "TechCorp",
      status: "En attente",
      appliedDate: "Il y a 3 jours",
      nextStep: "Entretien technique",
      match: 95
    },
    {
      id: 2,
      jobTitle: "Product Manager",
      company: "StartupX",
      status: "En cours",
      appliedDate: "Il y a 1 semaine",
      nextStep: "Entretien final",
      match: 87
    },
    {
      id: 3,
      jobTitle: "UX Designer",
      company: "DesignStudio",
      status: "Refusé",
      appliedDate: "Il y a 2 semaines",
      nextStep: "Aucune",
      match: 82
    }
  ];



  const getStatusColor = (status: string) => {
    switch (status) {
      case "En attente": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300";
      case "En cours": return "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/20 dark:text-cyan-300";
      case "Refusé": return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300";
      case "Accepté": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300";
      default: return "bg-muted text-muted-foreground";
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5 pt-20">
      <Container className="py-8">
        {/* Section de bienvenue */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="h-16 w-16 rounded-full overflow-hidden">
              <img 
                src={user.avatar} 
                alt={user.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <Typography variant="h2" className="text-2xl font-bold">
                Bonjour, {user.name.split(' ')[0]} ! 👋
              </Typography>
              <Typography variant="muted" className="text-lg">
                {user.title} • {user.location}
              </Typography>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profil rapide */}
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    <div className="h-20 w-20 rounded-full overflow-hidden mx-auto">
                      <img 
                        src={user.avatar} 
                        alt={user.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <Button size="icon" className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-cyan-500 hover:bg-cyan-600">
                      <Camera className="h-4 w-4 text-white" />
                    </Button>
                  </div>
                  <Typography variant="h4" className="font-semibold mb-1">
                    {user.name}
                  </Typography>
                  <Typography variant="muted" className="text-sm mb-3">
                    {user.title}
                  </Typography>
                  
                  {/* Barre de progression du profil */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Profil complet</span>
                      <span className="text-sm text-cyan-600 font-semibold">{user.profileCompletion}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-cyan-500 to-teal-600 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${user.profileCompletion}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <Link href="/profile/complete">
                    <Button className="w-full mb-3 bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700" size="sm">
                      <Edit3 className="h-4 w-4 mr-2" />
                      Modifier le profil
                    </Button>
                  </Link>
                  
                  
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 hover:bg-cyan-50 hover:border-cyan-300 hover:text-cyan-700 transition-colors"
                      onClick={() => {
                        // Fonctionnalité de partage
                        const profileUrl = `${window.location.origin}/profile/${user.id}`;
                        const shareText = `Découvrez le profil de ${user.name} sur LinkUp - ${user.title}`;
                        
                        if (navigator.share) {
                          navigator.share({
                            title: 'Profil LinkUp',
                            text: shareText,
                            url: profileUrl
                          }).catch(() => {
                            // Fallback si l'utilisateur annule
                            navigator.clipboard.writeText(profileUrl);
                            toast({
                              title: "Lien copié",
                              description: "Le lien de votre profil a été copié dans le presse-papiers",
                              variant: "default",
                              duration: 3000,
                            });
                          });
                        } else {
                          // Fallback : copier le lien
                          navigator.clipboard.writeText(profileUrl);
                          toast({
                            title: "Lien copié",
                            description: "Le lien de votre profil a été copié dans le presse-papiers",
                            variant: "default",
                            duration: 3000,
                          });
                        }
                      }}
                    >
                      <Share2 className="h-4 w-4 mr-1" />
                      Partager
                    </Button>
                    <Link href="/cv">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 hover:bg-teal-50 hover:border-teal-300 hover:text-teal-700 transition-colors"
                      >
                        <FileText className="h-4 w-4 mr-1" />
                        CV
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions rapides */}
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/jobs">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Search className="h-4 w-4 mr-2" />
                    Rechercher des emplois
                  </Button>
                </Link>
                <Link href="/network">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Explorer le réseau
                  </Button>
                </Link>
                <Link href="/messages">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Messages
                  </Button>
                </Link>
                <Link href="/saved-jobs">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Offres sauvegardées
                  </Button>
                </Link>
              </CardContent>
            </Card>

          </div>

          {/* Contenu principal */}
          <div className="lg:col-span-3 space-y-8">
            {/* Message de bienvenue et complétion du profil */}
            {!isProfileComplete ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 flex items-center justify-center">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <Typography variant="h4" className="text-xl font-bold text-foreground mb-2">
                        Complétez votre profil ! 🎯
                      </Typography>
                      <Typography variant="muted" className="text-muted-foreground mb-2">
                        Votre profil est complété à {profileCompletionPercentage}%
                      </Typography>
                      {nextSteps.length > 0 && (
                        <Typography variant="muted" className="text-muted-foreground mb-4">
                          Prochaines étapes : {nextSteps.join(', ')}
                        </Typography>
                      )}
                      <div className="flex items-center space-x-4">
                        <Link href="/profile/complete?step=1">
                          <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                            <User className="h-4 w-4 mr-2" />
                            Compléter mon profil
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-green-500/10 to-green-600/5 border border-green-500/20 rounded-xl p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <Typography variant="h4" className="text-xl font-bold text-foreground mb-2">
                        Profil complet ! ✅
                      </Typography>
                      <Typography variant="muted" className="text-muted-foreground mb-4">
                        Votre profil est complété à 100%. Vous êtes maintenant visible par les recruteurs !
                      </Typography>
                      <div className="flex items-center space-x-4">
                        <Link href="/profile">
                          <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                            <Edit3 className="h-4 w-4 mr-2" />
                            Modifier mon profil
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                          <Typography variant="muted" className="text-sm mb-1">
                          {stat.title}
                        </Typography>
                          <Typography variant="h3" className="text-2xl font-bold mb-2">
                          {stat.value}
                        </Typography>
                          <div className="flex items-center">
                            <TrendingUp className={`h-4 w-4 mr-1 ${stat.color}`} />
                            <span className={`text-sm font-medium ${stat.color}`}>
                            {stat.change}
                          </span>
                        </div>
                      </div>
                        <div className={`h-12 w-12 rounded-xl bg-gradient-to-r from-cyan-500/10 to-teal-600/10 flex items-center justify-center`}>
                          <stat.icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                </motion.div>
              ))}
            </div>

            {/* Onglets de navigation */}
            <div className="flex space-x-1 bg-muted rounded-lg p-1">
              {[
                { id: "jobs", label: "Emplois", icon: Briefcase },
                { id: "applications", label: "Candidatures", icon: Send },
                { id: "network", label: "Réseau", icon: Users }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-background text-cyan-600 shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Contenu des onglets */}

            {activeTab === "jobs" && (
              <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Emplois recommandés</CardTitle>
                    <CardDescription>
                      Basés sur votre profil et vos préférences
                    </CardDescription>
                  </div>
                    <div className="flex space-x-2">
                      <Link href="/jobs?filter=true">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filtrer
                  </Button>
                      </Link>
                      <Link href="/jobs">
                        <Button variant="outline" size="sm">
                          <Search className="h-4 w-4 mr-2" />
                          Rechercher
                        </Button>
                      </Link>
                    </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                    {recommendedJobs.map((job: any, index: number) => (
                      <motion.div
                        key={job.id || `job-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center space-x-4 p-6 border border-border rounded-xl hover:bg-muted/50 transition-all duration-300"
                      >
                        <div className="h-12 w-12 rounded-lg overflow-hidden">
                          <img 
                            src={job.companyLogo} 
                            alt={job.company}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Typography variant="small" className="font-semibold">
                            {job.title}
                          </Typography>
                            <Badge className="bg-cyan-100 text-cyan-800 dark:bg-cyan-900/20 dark:text-cyan-300">
                            {job.match}% match
                            </Badge>
                        </div>
                          <Typography variant="muted" className="text-sm mb-2">
                          {job.company} • {job.location}
                        </Typography>
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                          <span>{job.type}</span>
                          <span>{job.salary}</span>
                          <span>{job.postedAt}</span>
                        </div>
                          <div className="flex flex-wrap gap-1">
                            {job.skills.map((skill: string, skillIndex: number) => (
                              <Badge key={`${job.id || 'job'}-skill-${skill}-${skillIndex}`} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => {
                            // Toggle bookmark (simulation)
                            toast({
                              title: "Favori ajouté",
                              description: "L'offre a été ajoutée à vos favoris",
                              variant: "default",
                              duration: 3000,
                            });
                          }}
                        >
                            <Heart className={`h-4 w-4 ${job.isBookmarked ? 'text-red-500 fill-current' : 'text-muted-foreground'}`} />
                        </Button>
                        <Link href={`/jobs/${job.id}`}>
                          <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                          Voir l'offre
                        </Button>
                        </Link>
                      </div>
                      </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
            )}

            {/* Section Emplois Sauvegardés */}
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Emplois sauvegardés</CardTitle>
                    <CardDescription>
                      Vos emplois favoris ({savedJobsList.length})
                    </CardDescription>
                  </div>
                  <Link href="/saved-jobs">
                    <Button variant="outline" size="sm">
                      <Bookmark className="h-4 w-4 mr-2" />
                      Voir tout
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {savedJobsList.length > 0 ? (
                    savedJobsList.map((job: any, index: number) => (
                      <motion.div
                        key={job.id || `saved-job-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center space-x-4 p-6 border border-border rounded-xl hover:bg-muted/50 transition-all duration-300"
                      >
                        <div className="h-12 w-12 rounded-lg overflow-hidden">
                          <img 
                            src={job.companyLogo} 
                            alt={job.company}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Typography variant="small" className="font-semibold">
                              {job.title}
                            </Typography>
                            <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                              Sauvegardé
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span className="flex items-center">
                              <Building2 className="h-4 w-4 mr-1" />
                              {job.company}
                            </span>
                            <span className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              {job.location}
                            </span>
                            <span className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              Sauvegardé {job.savedAt}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 mt-2">
                            <Badge variant="outline">{job.type}</Badge>
                            <span className="text-sm text-muted-foreground">{job.salary}</span>
                            {job.industry && (
                              <Badge variant="secondary" className="text-xs">
                                {job.industry}
                              </Badge>
                            )}
                          </div>
                          {job.publishedAt && (
                            <div className="text-xs text-muted-foreground mt-1">
                              Publié le {job.publishedAt}
                            </div>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                            <Bookmark className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Bookmark className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <Typography variant="large" className="text-muted-foreground mb-2">
                        Aucun emploi sauvegardé
                      </Typography>
                      <Typography variant="small" className="text-muted-foreground">
                        Sauvegardez des emplois pour les retrouver facilement
                      </Typography>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {activeTab === "applications" && (
              <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Mes candidatures</CardTitle>
                      <CardDescription>
                        Suivez l'état de vos candidatures
                      </CardDescription>
                    </div>
                    <Link href="/jobs">
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Nouvelle candidature
                      </Button>
                    </Link>
                  </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                    {recentApplications.map((application: any, index: number) => (
                      <motion.div
                        key={application.id || `application-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center space-x-4 p-6 border border-border rounded-xl hover:bg-muted/50 transition-all duration-300"
                      >
                        <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-500/10 to-teal-600/10 flex items-center justify-center">
                          <Briefcase className="h-6 w-6 text-cyan-600" />
                  </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Typography variant="small" className="font-semibold">
                              {application.jobTitle}
                            </Typography>
                            <Badge className="bg-cyan-100 text-cyan-800 dark:bg-cyan-900/20 dark:text-cyan-300">
                              {application.match}% match
                            </Badge>
                  </div>
                          <Typography variant="muted" className="text-sm mb-2">
                            {application.company}
                          </Typography>
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            <span>Candidature: {application.appliedDate}</span>
                            <span>Prochaine étape: {application.nextStep}</span>
                    </div>
                    </div>
                    <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(application.status)}>
                            {application.status}
                          </Badge>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                  </Button>
                        </div>
                      </motion.div>
                    ))}
                </div>
              </CardContent>
            </Card>
            )}

            {activeTab === "network" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                    <CardTitle>Connexions récentes</CardTitle>
                    <CardDescription>
                      Vos nouvelles connexions
                    </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center space-x-3">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 flex items-center justify-center">
                            <User className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <Typography variant="small" className="font-medium">
                              Utilisateur {i}
                            </Typography>
                            <Typography variant="muted" className="text-sm">
                              Développeur chez TechCorp
                        </Typography>
                        </div>
                          <Link href="/messages">
                            <Button variant="outline" size="sm">
                              <MessageCircle className="h-4 w-4 mr-1" />
                              Message
                            </Button>
                          </Link>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

                <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                    <CardTitle>Suggérer des connexions</CardTitle>
                    <CardDescription>
                      Personnes que vous pourriez connaître
                    </CardDescription>
              </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center space-x-3">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-teal-500 to-cyan-600 flex items-center justify-center">
                            <User className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <Typography variant="small" className="font-medium">
                              Utilisateur {i}
                            </Typography>
                            <Typography variant="muted" className="text-sm">
                              Product Manager chez StartupX
                            </Typography>
                          </div>
                          <Button 
                            size="sm" 
                            className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700"
                            onClick={() => {
                              // Fonctionnalité de connexion (simulation)
                              toast({
                                title: "Demande envoyée",
                                description: "Votre demande de connexion a été envoyée",
                                variant: "default",
                                duration: 3000,
                              });
                            }}
                          >
                            <Users className="h-4 w-4 mr-1" />
                            Connecter
                </Button>
                        </div>
                      ))}
                    </div>
              </CardContent>
            </Card>
              </div>
            )}
          </div>
        </div>
      </Container>
      <Toaster />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}