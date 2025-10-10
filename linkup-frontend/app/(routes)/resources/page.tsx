/**
 * Page Ressources - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de l'affichage des ressources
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
  BookOpen,
  Video,
  FileText,
  Download,
  Star,
  Eye,
  Calendar,
  User,
  TrendingUp,
  Award,
  Globe,
  Play,
  ExternalLink
} from "lucide-react";

function ResourcesContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Données simulées des ressources
  const resources = [
    {
      id: 1,
      title: "Guide complet du CV parfait",
      type: "Guide",
      category: "CV & Lettre de motivation",
      description: "Apprenez à créer un CV qui attire l'attention des recruteurs",
      author: "Marie Dubois",
      rating: 4.9,
      views: 1247,
      downloads: 892,
      publishedDate: "2024-01-15",
      duration: "15 min",
      format: "PDF",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20"
    },
    {
      id: 2,
      title: "Préparer un entretien d'embauche",
      type: "Vidéo",
      category: "Entretiens",
      description: "Techniques et conseils pour réussir vos entretiens",
      author: "Thomas Martin",
      rating: 4.8,
      views: 2156,
      downloads: 0,
      publishedDate: "2024-01-12",
      duration: "25 min",
      format: "MP4",
      icon: Video,
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-900/20"
    },
    {
      id: 3,
      title: "Networking efficace",
      type: "Article",
      category: "Réseau professionnel",
      description: "Comment développer votre réseau professionnel",
      author: "Sophie Leroy",
      rating: 4.7,
      views: 1893,
      downloads: 0,
      publishedDate: "2024-01-10",
      duration: "8 min",
      format: "Article",
      icon: BookOpen,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20"
    },
    {
      id: 4,
      title: "Négocier son salaire",
      type: "Guide",
      category: "Négociation",
      description: "Stratégies pour négocier efficacement votre rémunération",
      author: "Alexandre Petit",
      rating: 4.9,
      views: 3245,
      downloads: 1456,
      publishedDate: "2024-01-08",
      duration: "20 min",
      format: "PDF",
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20"
    },
    {
      id: 5,
      title: "Télétravail : bonnes pratiques",
      type: "Vidéo",
      category: "Télétravail",
      description: "Comment être productif en télétravail",
      author: "Camille Rousseau",
      rating: 4.6,
      views: 987,
      downloads: 0,
      publishedDate: "2024-01-05",
      duration: "18 min",
      format: "MP4",
      icon: Video,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20"
    },
    {
      id: 6,
      title: "Évolution de carrière",
      type: "Article",
      category: "Carrière",
      description: "Planifier et réussir votre évolution professionnelle",
      author: "Jean Dupont",
      rating: 4.8,
      views: 1567,
      downloads: 0,
      publishedDate: "2024-01-03",
      duration: "12 min",
      format: "Article",
      icon: BookOpen,
      color: "text-cyan-600",
      bgColor: "bg-cyan-100 dark:bg-cyan-900/20"
    }
  ];

  const filters = [
    { id: "all", label: "Toutes les ressources" },
    { id: "guide", label: "Guides" },
    { id: "video", label: "Vidéos" },
    { id: "article", label: "Articles" }
  ];

  const categories = [
    "CV & Lettre de motivation",
    "Entretiens",
    "Réseau professionnel",
    "Négociation",
    "Télétravail",
    "Carrière"
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === "all" || 
                         resource.type.toLowerCase() === selectedFilter.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "guide":
        return FileText;
      case "video":
        return Video;
      case "article":
        return BookOpen;
      default:
        return FileText;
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
                  Ressources
                </Typography>
                <Typography variant="muted" className="mt-1">
                  Guides, conseils et outils pour votre carrière
                </Typography>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Télécharger
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                <BookOpen className="h-4 w-4 mr-2" />
                Nouvelle ressource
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
                  <Typography variant="muted" className="text-sm mb-1">Total ressources</Typography>
                  <Typography variant="h3" className="text-2xl font-bold">1,247</Typography>
                </div>
                <BookOpen className="h-8 w-8 text-cyan-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <Typography variant="muted" className="text-sm mb-1">Guides</Typography>
                  <Typography variant="h3" className="text-2xl font-bold">456</Typography>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <Typography variant="muted" className="text-sm mb-1">Vidéos</Typography>
                  <Typography variant="h3" className="text-2xl font-bold">234</Typography>
                </div>
                <Video className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <Typography variant="muted" className="text-sm mb-1">Articles</Typography>
                  <Typography variant="h3" className="text-2xl font-bold">557</Typography>
                </div>
                <BookOpen className="h-8 w-8 text-green-600" />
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
                    placeholder="Rechercher par titre, auteur ou catégorie..."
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

        {/* Liste des ressources */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => {
            const IconComponent = resource.icon;
            return (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`h-12 w-12 rounded-lg ${resource.bgColor} flex items-center justify-center`}>
                          <IconComponent className={`h-6 w-6 ${resource.color}`} />
                        </div>
                        <div>
                          <Typography variant="h4" className="font-semibold">
                            {resource.title}
                          </Typography>
                          <Typography variant="muted" className="text-sm">
                            {resource.category}
                          </Typography>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 mb-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{resource.rating}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {resource.type}
                        </Badge>
                      </div>
                    </div>
                    
                    <Typography variant="muted" className="text-sm mb-4">
                      {resource.description}
                    </Typography>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-2" />
                          {resource.author}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          {new Date(resource.publishedDate).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-2" />
                          {resource.views.toLocaleString()} vues
                        </div>
                        <div className="flex items-center">
                          <Play className="h-4 w-4 mr-2" />
                          {resource.duration}
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {resource.downloads > 0 && (
                            <span>{resource.downloads.toLocaleString()} téléchargements</span>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {resource.downloads > 0 && (
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {filteredResources.length === 0 && (
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <BookOpen className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <Typography variant="h3" className="mb-2">Aucune ressource trouvée</Typography>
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

export default function ResourcesPage() {
  return (
    <ProtectedRoute>
      <ResourcesContent />
    </ProtectedRoute>
  );
}
