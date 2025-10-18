/**
 * Page Offres Sauvegardées - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique des offres sauvegardées
 * - Open/Closed : Extensible via props et composition
 */

"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { BackButton } from "@/components/ui/back-button";
import { useSavedJobs } from "@/hooks/use-api";
import { 
  Bookmark, 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  Building2, 
  DollarSign, 
  Heart,
  Share2,
  Trash2,
  Calendar,
  Users,
  Star,
  ExternalLink
} from "lucide-react";

function SavedJobsContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const { toast } = useToast();

  // Récupération des emplois sauvegardés depuis l'API
  const { data: savedJobsData, loading: savedJobsLoading, error: savedJobsError } = useSavedJobs();

  // Debug: Afficher les données reçues de l'API
  useEffect(() => {
    if (savedJobsData) {
      console.log('🔍 Saved Jobs Page - Emplois sauvegardés reçus de l\'API:', savedJobsData);
      console.log('🔍 Saved Jobs Page - Nombre d\'emplois sauvegardés:', savedJobsData.length || 0);
    }
    if (savedJobsError) {
      console.error('❌ Saved Jobs Page - Erreur API:', savedJobsError);
    }
  }, [savedJobsData, savedJobsError]);

  // Utiliser les données de l'API ou des données statiques en fallback
  const savedJobs = Array.isArray(savedJobsData?.data) 
    ? savedJobsData.data 
    : Array.isArray(savedJobsData) 
    ? savedJobsData 
    : [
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
      savedAt: "Il y a 2 heures",
      skills: ["React", "TypeScript", "Node.js"],
      description: "Nous recherchons un développeur Frontend React passionné pour rejoindre notre équipe dynamique...",
      isRemote: false,
      experience: "3-5 ans"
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
      savedAt: "Il y a 1 jour",
      skills: ["Product Management", "Agile", "Analytics"],
      description: "Rejoignez notre équipe produit pour développer des solutions innovantes...",
      isRemote: true,
      experience: "5-7 ans"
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
      savedAt: "Il y a 3 jours",
      skills: ["Figma", "User Research", "Prototyping"],
      description: "Nous cherchons un UX Designer créatif pour nos projets clients...",
      isRemote: true,
      experience: "2-4 ans"
    },
    {
      id: 4,
      title: "Data Scientist",
      company: "DataCorp",
      companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      location: "Paris, France",
      type: "CDI",
      salary: "50-70k€",
      match: 78,
      postedAt: "Il y a 1 semaine",
      savedAt: "Il y a 5 jours",
      skills: ["Python", "Machine Learning", "SQL"],
      description: "Rejoignez notre équipe data pour développer des modèles prédictifs...",
      isRemote: false,
      experience: "3-6 ans"
    }
  ];

  const filters = [
    { id: "all", label: "Toutes", count: savedJobs.length },
    { id: "high-match", label: "Meilleur match", count: savedJobs.filter(job => job.match >= 90).length },
    { id: "recent", label: "Récentes", count: savedJobs.filter(job => job.postedAt.includes("jour")).length },
    { id: "remote", label: "Remote", count: savedJobs.filter(job => job.isRemote).length }
  ];

  const handleRemoveSaved = (jobId: number) => {
    // Simulation de suppression
    toast({
      title: "Offre retirée",
      description: "L'offre a été retirée de vos favoris",
      variant: "default",
      duration: 3000,
    });
  };

  const handleShare = (job: any) => {
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Découvrez cette offre d'emploi : ${job.title} chez ${job.company}`,
        url: window.location.origin + '/jobs/' + job.id
      });
    } else {
      navigator.clipboard.writeText(window.location.origin + '/jobs/' + job.id);
      toast({
        title: "Lien copié",
        description: "Le lien de l'offre a été copié dans le presse-papiers",
        variant: "default",
        duration: 3000,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
      
      {/* Indicateur de chargement */}
      {savedJobsLoading && (
        <div className="fixed top-4 right-4 z-50 bg-white p-4 rounded-lg shadow-lg">
          <Typography variant="muted">Chargement des emplois sauvegardés...</Typography>
        </div>
      )}

      {/* Gestion d'erreur */}
      {savedJobsError && (
        <div className="fixed top-4 right-4 z-50 bg-red-50 p-4 rounded-lg shadow-lg border border-red-200">
          <Typography variant="muted" className="text-red-500">
            Erreur: {savedJobsError}
          </Typography>
        </div>
      )}

      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-700/50 sticky top-0 z-40">
        <Container>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <BackButton fallbackPath="/dashboard" />
              <div>
                <Typography variant="h2" className="text-2xl font-bold">
                  Offres Sauvegardées
                </Typography>
                <Typography variant="muted" className="text-sm">
                  {savedJobs.length} offres sauvegardées
                </Typography>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Rechercher dans vos favoris..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtrer
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Statistiques */}
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Statistiques</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-300">Total sauvegardées</span>
                  <span className="font-semibold text-cyan-600">{savedJobs.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-300">Meilleur match</span>
                  <span className="font-semibold text-teal-600">{savedJobs.filter(job => job.match >= 90).length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-300">Offres remote</span>
                  <span className="font-semibold text-cyan-600">{savedJobs.filter(job => job.isRemote).length}</span>
                </div>
              </CardContent>
            </Card>

            {/* Filtres */}
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Filtres</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 ${
                      activeFilter === filter.id
                        ? "bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 border border-cyan-200 dark:border-cyan-700"
                        : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
                    }`}
                  >
                    <span className="text-sm font-medium">{filter.label}</span>
                    <Badge variant="outline" className="text-xs">
                      {filter.count}
                    </Badge>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Actions rapides */}
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/jobs">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Search className="h-4 w-4 mr-2" />
                    Rechercher des emplois
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Partager la sélection
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Planifier des candidatures
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contenu principal */}
          <div className="lg:col-span-3 space-y-6">
            {!Array.isArray(savedJobs) || savedJobs.length === 0 ? (
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="text-center py-12">
                  <div className="h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center mx-auto mb-4">
                    <Bookmark className="h-8 w-8 text-slate-400" />
                  </div>
                  <Typography variant="h4" className="font-semibold mb-2">
                    Aucune offre sauvegardée
                  </Typography>
                  <Typography variant="muted" className="mb-6">
                    Commencez à sauvegarder des offres qui vous intéressent
                  </Typography>
                  <Link href="/jobs">
                    <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                      <Search className="h-4 w-4 mr-2" />
                      Explorer les offres
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {Array.isArray(savedJobs) && savedJobs.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="h-16 w-16 rounded-lg overflow-hidden flex-shrink-0">
                            <img 
                              src={job.companyLogo} 
                              alt={job.company}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <Typography variant="h4" className="font-semibold mb-1">
                                  {job.title}
                                </Typography>
                                <Typography variant="muted" className="text-sm mb-2">
                                  {job.company}
                                </Typography>
                                <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                                  <div className="flex items-center space-x-1">
                                    <MapPin className="h-3 w-3" />
                                    <span>{job.location}</span>
                                  </div>
                                  <span>{job.type}</span>
                                  <span>{job.salary}</span>
                                  <span>{job.experience}</span>
                                  {job.isRemote && (
                                    <Badge variant="outline" className="text-xs">
                                      Remote
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Badge className="bg-cyan-100 text-cyan-800">
                                  {job.match}% match
                                </Badge>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => handleRemoveSaved(job.id)}
                                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>

                            <Typography variant="muted" className="text-sm mb-4 line-clamp-2">
                              {job.description}
                            </Typography>

                            <div className="flex items-center justify-between">
                              <div className="flex flex-wrap gap-1">
                                {job.skills.map((skill, skillIndex) => (
                                  <Badge key={skillIndex} variant="outline" className="text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                              <div className="flex items-center space-x-2">
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => handleShare(job)}
                                >
                                  <Share2 className="h-4 w-4" />
                                </Button>
                                <Link href={`/jobs/${job.id}`}>
                                  <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                                    <ExternalLink className="h-4 w-4 mr-2" />
                                    Voir l'offre
                                  </Button>
                                </Link>
                              </div>
                            </div>

                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                              <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3" />
                                  <span>Publié {job.postedAt}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Bookmark className="h-3 w-3" />
                                  <span>Sauvegardé {job.savedAt}</span>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                <Heart className="h-4 w-4 mr-2" />
                                Candidater
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
      <Toaster />
    </div>
  );
}

export default function SavedJobsPage() {
  return (
    <ProtectedRoute>
      <SavedJobsContent />
    </ProtectedRoute>
  );
}
