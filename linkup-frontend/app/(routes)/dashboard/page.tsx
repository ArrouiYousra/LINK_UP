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
import { 
  TrendingUp, 
  Users, 
  Briefcase, 
  Eye,
  Heart,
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
  Upload,
  Trash2,
  MoreHorizontal
} from "lucide-react";

function DashboardContent() {
  const [activeTab, setActiveTab] = useState("overview");

  // Données utilisateur simulées
  const user = {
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
      title: "Profil consulté",
      value: user.profileViews.toLocaleString(),
      change: "+12%",
      trend: "up",
      icon: Eye,
      color: "text-cyan-600"
    },
    {
      title: "Connexions",
      value: user.connections.toString(),
      change: "+5%",
      trend: "up",
      icon: Users,
      color: "text-teal-600"
    },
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

  // Activité récente
  const recentActivity = [
    {
      id: 1,
      type: "profile_view",
      title: "Votre profil a été consulté",
      description: "Marie Dubois, Recruteuse chez TechCorp",
      time: "Il y a 2 heures",
      icon: Eye,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 2,
      type: "job_match",
      title: "Nouvelle offre correspondante",
      description: "Développeur Frontend React - StartupX",
      time: "Il y a 4 heures",
      icon: Briefcase,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 3,
      type: "connection",
      title: "Nouvelle connexion",
      description: "Pierre Martin vous a ajouté à son réseau",
      time: "Il y a 1 jour",
      icon: Users,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 4,
      type: "message",
      title: "Nouveau message",
      description: "Sophie Chen vous a envoyé un message",
      time: "Il y a 2 jours",
      icon: MessageCircle,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    }
  ];

  // Offres d'emploi recommandées
  const recommendedJobs = [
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

  // Candidatures en cours
  const applications = [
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

  // Événements à venir
  const upcomingEvents = [
    {
      id: 1,
      title: "Entretien TechCorp",
      date: "Demain, 14h00",
      type: "interview",
      location: "Paris",
      status: "confirmed"
    },
    {
      id: 2,
      title: "Meetup Développeurs",
      date: "Vendredi, 18h30",
      type: "networking",
      location: "Lyon",
      status: "registered"
    },
    {
      id: 3,
      title: "Formation React",
      date: "Lundi prochain, 9h00",
      type: "training",
      location: "Online",
      status: "pending"
    }
  ];

  // Compétences - commencer vide, se remplissent après complétion du profil
  const [skills, setSkills] = useState<Array<{ name: string; level: number; trend: string }>>([]);
  
  // Récupérer les compétences depuis le localStorage ou utiliser des données par défaut
  React.useEffect(() => {
    const hasCompletedProfile = localStorage.getItem('profileCompleted') === 'true';
    if (hasCompletedProfile) {
      // Récupérer les compétences sauvegardées
      const savedSkills = localStorage.getItem('userSkills');
      if (savedSkills) {
        const skillsArray = JSON.parse(savedSkills);
        // Convertir en format avec level et trend pour la compatibilité
        const formattedSkills = skillsArray.map((skill: string) => ({
          name: skill,
          level: Math.floor(Math.random() * 40) + 60, // Niveau aléatoire entre 60-100
          trend: Math.random() > 0.5 ? "up" : "stable"
        }));
        setSkills(formattedSkills);
      }
    }
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En attente": return "bg-yellow-100 text-yellow-800";
      case "En cours": return "bg-cyan-100 text-cyan-800";
      case "Refusé": return "bg-red-100 text-red-800";
      case "Accepté": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getEventStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-green-100 text-green-800";
      case "registered": return "bg-cyan-100 text-cyan-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
      {/* Header avec navigation */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-700/50 sticky top-0 z-40">
        <Container>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full overflow-hidden">
                  <img 
                    src={user.avatar} 
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                </div>
            <div>
                  <Typography variant="h3" className="text-lg font-semibold">
                    Bonjour, {user.name.split(' ')[0]} ! 👋
              </Typography>
                  <Typography variant="muted" className="text-sm">
                    {user.title} • {user.location}
              </Typography>
            </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Link href="/notifications">
                <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              </Link>
              <Link href="/settings">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Paramètres
                </Button>
              </Link>
              <Link href="/create-post">
                <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                <Plus className="h-4 w-4 mr-2" />
                Nouveau post
              </Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profil rapide */}
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-cyan-500 to-teal-600 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${user.profileCompletion}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <Link href="/profile/complete">
                    <Button className="w-full mb-3" size="sm">
                      <Edit3 className="h-4 w-4 mr-2" />
                      Modifier le profil
                    </Button>
                  </Link>
                  
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => {
                        // Fonctionnalité de partage
                        if (navigator.share) {
                          navigator.share({
                            title: 'Mon profil LinkUp',
                            text: 'Découvrez mon profil professionnel sur LinkUp',
                            url: window.location.origin + '/profile/' + user.id
                          });
                        } else {
                          // Fallback : copier le lien
                          navigator.clipboard.writeText(window.location.origin + '/profile/' + user.id);
                          alert('Lien copié dans le presse-papiers !');
                        }
                      }}
                    >
                      <Share2 className="h-4 w-4 mr-1" />
                      Partager
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => {
                        // Télécharger le CV (simulation)
                        alert('Fonctionnalité de téléchargement du CV à implémenter');
                      }}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      CV
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions rapides */}
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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

            {/* Compétences */}
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Compétences</CardTitle>
              </CardHeader>
              <CardContent>
                {skills.length > 0 ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <div
                          key={index}
                          className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                          {skill.name}
                        </div>
                      ))}
                    </div>
                    <Link href="/profile/complete?step=2">
                      <Button variant="outline" className="w-full mt-4" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Modifier mes compétences
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center mx-auto mb-4">
                      <Plus className="h-6 w-6 text-slate-400" />
                    </div>
                    <Typography variant="muted" className="text-sm mb-4">
                      Aucune compétence ajoutée
                    </Typography>
                    <Link href="/profile/complete?step=2">
                      <Button variant="outline" className="w-full" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Ajouter mes compétences
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contenu principal */}
          <div className="lg:col-span-3 space-y-8">
            {/* Message de bienvenue et complétion du profil */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-cyan-500/10 to-teal-600/10 border border-cyan-200/50 dark:border-cyan-700/50 rounded-xl p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 flex items-center justify-center">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <Typography variant="h4" className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      Bienvenue sur LinkUp ! 🎉
                    </Typography>
                    <Typography variant="muted" className="text-slate-600 dark:text-slate-300 mb-4">
                      Complétez votre profil pour attirer plus de recruteurs et augmenter vos chances d'être contacté de 300%
                    </Typography>
                    <div className="flex items-center space-x-4">
                      <Link href="/profile/complete?step=1">
                        <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                          <User className="h-4 w-4 mr-2" />
                          Compléter mon profil
                        </Button>
                      </Link>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          // Simuler la complétion du profil pour le test
                          localStorage.setItem('profileCompleted', 'true');
                          localStorage.setItem('userSkills', JSON.stringify(['React', 'TypeScript', 'Node.js', 'Python', 'Docker']));
                          window.location.reload();
                        }}
                      >
                        Test: Simuler profil complet
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-cyan-600">75%</div>
                  <div className="text-sm text-slate-500">Profil complet</div>
                </div>
              </div>
            </motion.div>

            {/* Statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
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
            <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
              {[
                { id: "overview", label: "Vue d'ensemble", icon: Target },
                { id: "jobs", label: "Emplois", icon: Briefcase },
                { id: "applications", label: "Candidatures", icon: Send },
                { id: "network", label: "Réseau", icon: Users }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-white dark:bg-slate-700 text-cyan-600 shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Contenu des onglets */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Activité récente */}
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                <CardTitle>Activité récente</CardTitle>
                <CardDescription>
                  Vos dernières interactions et notifications
                </CardDescription>
                      </div>
                      <Link href="/activity">
                        <Button variant="outline" size="sm">
                          Voir tout
                        </Button>
                      </Link>
                    </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                        <motion.div
                          key={activity.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex items-start space-x-4 p-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <div className="h-10 w-10 rounded-full overflow-hidden">
                            <img 
                              src={activity.avatar} 
                              alt=""
                              className="h-full w-full object-cover"
                            />
                      </div>
                      <div className="flex-1">
                            <Typography variant="small" className="font-medium mb-1">
                          {activity.title}
                        </Typography>
                            <Typography variant="muted" className="text-sm mb-1">
                          {activity.description}
                        </Typography>
                            <Typography variant="muted" className="text-xs">
                          {activity.time}
                        </Typography>
                      </div>
                          <div className="h-8 w-8 rounded-full bg-cyan-100 dark:bg-cyan-900/20 flex items-center justify-center">
                            <activity.icon className="h-4 w-4 text-cyan-600" />
                    </div>
                        </motion.div>
                  ))}
                </div>
                  </CardContent>
                </Card>

                {/* Événements à venir */}
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Événements à venir</CardTitle>
                        <CardDescription>
                          Vos prochains rendez-vous et événements
                        </CardDescription>
                      </div>
                      <Link href="/calendar">
                        <Button variant="outline" size="sm">
                          <Calendar className="h-4 w-4 mr-2" />
                          Calendrier
                  </Button>
                      </Link>
                </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingEvents.map((event, index) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex items-center space-x-4 p-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-cyan-500/10 to-teal-600/10 flex items-center justify-center">
                            <Calendar className="h-6 w-6 text-cyan-600" />
                          </div>
                          <div className="flex-1">
                            <Typography variant="small" className="font-medium mb-1">
                              {event.title}
                            </Typography>
                            <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
                              <div className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>{event.date}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin className="h-3 w-3" />
                                <span>{event.location}</span>
                              </div>
                            </div>
                          </div>
                          <Badge className={getEventStatusColor(event.status)}>
                            {event.status === "confirmed" ? "Confirmé" : 
                             event.status === "registered" ? "Inscrit" : "En attente"}
                          </Badge>
                        </motion.div>
                      ))}
                </div>
              </CardContent>
            </Card>
              </div>
            )}

            {activeTab === "jobs" && (
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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
                    {recommendedJobs.map((job, index) => (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center space-x-4 p-6 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all duration-300"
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
                            <Badge className="bg-cyan-100 text-cyan-800">
                            {job.match}% match
                            </Badge>
                        </div>
                          <Typography variant="muted" className="text-sm mb-2">
                          {job.company} • {job.location}
                        </Typography>
                          <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                          <span>{job.type}</span>
                          <span>{job.salary}</span>
                          <span>{job.postedAt}</span>
                        </div>
                          <div className="flex flex-wrap gap-1">
                            {job.skills.map((skill, skillIndex) => (
                              <Badge key={skillIndex} variant="outline" className="text-xs">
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
                            alert('Fonctionnalité de favoris à implémenter');
                          }}
                        >
                            <Heart className={`h-4 w-4 ${job.isBookmarked ? 'text-red-500 fill-current' : 'text-slate-400'}`} />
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

            {activeTab === "applications" && (
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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
                    {applications.map((application, index) => (
                      <motion.div
                        key={application.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center space-x-4 p-6 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all duration-300"
                      >
                        <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-500/10 to-teal-600/10 flex items-center justify-center">
                          <Briefcase className="h-6 w-6 text-cyan-600" />
                  </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Typography variant="small" className="font-semibold">
                              {application.jobTitle}
                            </Typography>
                            <Badge className="bg-cyan-100 text-cyan-800">
                              {application.match}% match
                            </Badge>
                  </div>
                          <Typography variant="muted" className="text-sm mb-2">
                            {application.company}
                          </Typography>
                          <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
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
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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

                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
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
                              alert('Demande de connexion envoyée !');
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