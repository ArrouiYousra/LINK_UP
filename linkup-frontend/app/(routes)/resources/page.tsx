/**
 * Page Ressources - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de l'affichage des ressources
 * - Open/Closed : Extensible via props et composition
 */

"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useToast } from "@/hooks/use-toast";
import { 
  Search,
  Filter,
  BookOpen,
  FileText,
  Star,
  Eye,
  User,
  Heart,
  Bookmark,
  ChevronDown,
  SortAsc,
  SortDesc,
  X,
  ArrowRight,
  ArrowLeft
} from "lucide-react";

function ResourcesContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popularity");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [favoriteResources, setFavoriteResources] = useState<number[]>([]);
  const [bookmarkedResources, setBookmarkedResources] = useState<number[]>([]);
  const [viewedResources, setViewedResources] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [resourcesPerPage] = useState(9);
  const { toast } = useToast();

  // Charger les données depuis localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedFavorites = localStorage.getItem('favoriteResources');
        const savedBookmarks = localStorage.getItem('bookmarkedResources');
        const savedViewed = localStorage.getItem('viewedResources');
        
        if (savedFavorites) setFavoriteResources(JSON.parse(savedFavorites));
        if (savedBookmarks) setBookmarkedResources(JSON.parse(savedBookmarks));
        if (savedViewed) setViewedResources(JSON.parse(savedViewed));
      } catch (error) {
        // Erreur lors du chargement des données
      }
    }
  }, []);

  // Données simulées des ressources (étendues)
  const resources = [
    {
      id: 1,
      title: "Préparer entretien",
      type: "Guide",
      category: "Entretiens",
      description: "Techniques et conseils pour réussir vos entretiens avec des exemples",
      author: "Thomas Martin",
      rating: 4.8,
      views: 2156,
      publishedDate: "2024-01-12",
      format: "PDF",
      icon: FileText,
      color: "text-red-600",
      bgColor: "bg-red-100",
      tags: ["Entretien", "Préparation", "Conseils"],
      fileSize: "3.2 MB",
      url: "/resources/entretien-guide.pdf"
    },
    {
      id: 2,
      title: "Networking efficace",
      type: "Article",
      category: "Réseau professionnel",
      description: "Comment développer votre réseau professionnel et créer des opportunités",
      author: "Sophie Leroy",
      rating: 4.7,
      views: 1893,
      publishedDate: "2024-01-10",
      format: "Article",
      icon: BookOpen,
      color: "text-green-600",
      bgColor: "bg-green-100",
      tags: ["Networking", "Réseau", "Opportunités"],
      fileSize: "Article web",
      url: "/articles/networking-efficace"
    },
    {
      id: 3,
      title: "Négocier son salaire",
      type: "Guide",
      category: "Négociation",
      description: "Stratégies pour négocier efficacement votre rémunération et vos avantages",
      author: "Alexandre Petit",
      rating: 4.9,
      views: 3245,
      publishedDate: "2024-01-08",
      format: "PDF",
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      tags: ["Négociation", "Salaire", "Avantages"],
      fileSize: "3.1 MB",
      url: "/resources/negociation-salaire.pdf"
    },
    {
      id: 4,
      title: "Évolution de carrière",
      type: "Article",
      category: "Carrière",
      description: "Planifier et réussir votre évolution professionnelle avec des étapes concrètes",
      author: "Jean Dupont",
      rating: 4.8,
      views: 1567,
      publishedDate: "2024-01-03",
      format: "Article",
      icon: BookOpen,
      color: "text-cyan-600",
      bgColor: "bg-cyan-100",
      tags: ["Carrière", "Évolution", "Planification"],
      fileSize: "Article web",
      url: "/articles/evolution-carriere"
    },
    {
      id: 5,
      title: "Guide CV parfait",
      type: "Guide",
      category: "CV & Lettre de motivation",
      description: "Planifier et réussir votre évolution professionnelle avec des étapes concrètes",
      author: "Marie Dubois",
      rating: 4.9,
      views: 1247,
      publishedDate: "2024-01-15",
      format: "PDF",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      tags: ["CV", "Recrutement", "Conseils"],
      fileSize: "2.3 MB",
      url: "/resources/cv-guide.pdf"
    },
    {
      id: 6,
      title: "Optimiser profil",
      type: "Guide",
      category: "Réseau professionnel",
      description: "Créez un profil professionnel attractif qui attire les recruteurs",
      author: "Sarah Johnson",
      rating: 4.8,
      views: 2890,
      downloads: 1203,
      publishedDate: "2024-01-20",
      format: "PDF",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      tags: ["Profil", "Optimisation", "Visibilité"],
      fileSize: "4.2 MB",
      url: "/resources/profil-professionnel.pdf"
    }
  ];

  const filters = [
    { id: "all", label: "Toutes les ressources" },
    { id: "guide", label: "Guides" },
    { id: "article", label: "Articles" }
  ];

  const categories = [
    { id: "all", label: "Toutes les catégories" },
    { id: "CV & Lettre de motivation", label: "CV & Lettre de motivation" },
    { id: "Entretiens", label: "Entretiens" },
    { id: "Réseau professionnel", label: "Réseau professionnel" },
    { id: "Négociation", label: "Négociation" },
    { id: "Télétravail", label: "Télétravail" },
    { id: "Carrière", label: "Carrière" },
    { id: "Bien-être", label: "Bien-être" },
    { id: "Management", label: "Management" },
    { id: "Entrepreneuriat", label: "Entrepreneuriat" }
  ];

  const sortOptions = [
    { id: "popularity", label: "Popularité" },
    { id: "rating", label: "Note" },
    { id: "date", label: "Date de publication" },
    { id: "title", label: "Titre" }
  ];


  // Fonctions de gestion des interactions
  const toggleFavorite = (resourceId: number) => {
    const newFavorites = favoriteResources.includes(resourceId)
      ? favoriteResources.filter(id => id !== resourceId)
      : [...favoriteResources, resourceId];
    
    setFavoriteResources(newFavorites);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('favoriteResources', JSON.stringify(newFavorites));
    }
    
    toast({
      title: favoriteResources.includes(resourceId) ? "Favori supprimé" : "Ajouté aux favoris",
      description: `Ressource ${favoriteResources.includes(resourceId) ? "retirée de" : "ajoutée à"} vos favoris`,
      variant: "default"
    });
  };

  const toggleBookmark = (resourceId: number) => {
    const newBookmarks = bookmarkedResources.includes(resourceId)
      ? bookmarkedResources.filter(id => id !== resourceId)
      : [...bookmarkedResources, resourceId];
    
    setBookmarkedResources(newBookmarks);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('bookmarkedResources', JSON.stringify(newBookmarks));
    }
    
    toast({
      title: bookmarkedResources.includes(resourceId) ? "Bookmark supprimé" : "Ajouté aux bookmarks",
      description: `Ressource ${bookmarkedResources.includes(resourceId) ? "retirée de" : "ajoutée à"} vos bookmarks`,
      variant: "default"
    });
  };

  const markAsViewed = (resourceId: number) => {
    if (!viewedResources.includes(resourceId)) {
      const newViewed = [...viewedResources, resourceId];
      setViewedResources(newViewed);
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('viewedResources', JSON.stringify(newViewed));
      }
    }
  };



  const viewResource = (resource: any) => {
    markAsViewed(resource.id);
    
    if (resource.type === "Article") {
      // Rediriger vers la page de l'article
      window.open(resource.url, '_blank');
    } else {
      // Ouvrir dans un modal ou nouvelle page
      toast({
        title: "Ouverture de la ressource",
        description: `Ouverture de "${resource.title}"...`,
        variant: "default"
      });
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = selectedFilter === "all" || 
                         resource.type.toLowerCase() === selectedFilter.toLowerCase();
    
    const matchesCategory = selectedCategory === "all" || 
                           resource.category === selectedCategory;
    
    return matchesSearch && matchesFilter && matchesCategory;
  });

  // Tri des ressources
  const sortedResources = [...filteredResources].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case "popularity":
        comparison = b.views - a.views;
        break;
      case "rating":
        comparison = b.rating - a.rating;
        break;
      case "date":
        comparison = new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
        break;
      case "title":
        comparison = a.title.localeCompare(b.title);
        break;
      default:
        comparison = 0;
    }
    
    return sortOrder === "asc" ? comparison : -comparison;
  });

  // Pagination
  const totalPages = Math.ceil(sortedResources.length / resourcesPerPage);
  const startIndex = (currentPage - 1) * resourcesPerPage;
  const endIndex = startIndex + resourcesPerPage;
  const paginatedResources = sortedResources.slice(startIndex, endIndex);

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "guide":
        return FileText;
      case "article":
        return BookOpen;
      default:
        return FileText;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/5 to-secondary/5 py-12">
        <Container>
          <div className="text-center mb-8">
            <Typography variant="h1" className="mb-4">
              Ressources
            </Typography>
            <Typography variant="lead" className="text-muted-foreground max-w-2xl mx-auto">
              Guides, conseils et outils pour votre carrière. Développez vos compétences et accélérez votre progression professionnelle.
            </Typography>
          </div>

        </Container>
      </section>

      <Container className="py-8">

        {/* Filtres et recherche */}
        <Card className="backdrop-blur-sm border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col gap-4">
              {/* Ligne principale */}
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Recherche */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Rechercher par titre, auteur, catégorie ou tags..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                    {searchTerm && (
                      <button
                        onClick={() => setSearchTerm("")}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Filtres principaux */}
                <div className="flex gap-4">
                  <select
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value)}
                    className="px-3 py-2 border border-input rounded-md bg-background"
                  >
                    {filters.map(filter => (
                      <option key={filter.id} value={filter.id}>{filter.label}</option>
                    ))}
                  </select>
                  
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-3 py-2 border border-input rounded-md bg-background"
                  >
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>{category.label}</option>
                    ))}
                  </select>
                  
                  <Button
                    variant="outline"
                    onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                    className="flex items-center gap-2"
                  >
                    <Filter className="h-4 w-4" />
                    Plus de filtres
                    <ChevronDown className={`h-4 w-4 transition-transform ${showAdvancedFilters ? 'rotate-180' : ''}`} />
                  </Button>
                </div>
              </div>
              
              {/* Filtres avancés */}
              {showAdvancedFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-border pt-4"
                >
                  <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Trier par
                        </label>
                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                          className="px-3 py-2 border border-input rounded-md bg-background"
                        >
                          {sortOptions.map(option => (
                            <option key={option.id} value={option.id}>{option.label}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Ordre
                        </label>
                        <Button
                          variant="outline"
                          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                          className="flex items-center gap-2"
                        >
                          {sortOrder === "asc" ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
                          {sortOrder === "asc" ? "Croissant" : "Décroissant"}
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex-1"></div>
                    
                    <div className="flex items-end">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSearchTerm("");
                          setSelectedFilter("all");
                          setSelectedCategory("all");
                          setSortBy("popularity");
                          setSortOrder("desc");
                        }}
                        className="flex items-center gap-2"
                      >
                        <X className="h-4 w-4" />
                        Effacer les filtres
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Résultats et pagination info */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-muted-foreground">
            {sortedResources.length} ressource{sortedResources.length > 1 ? 's' : ''} disponible{sortedResources.length > 1 ? 's' : ''}
            {totalPages > 1 && (
              <span className="ml-2">
                (Page {currentPage} sur {totalPages})
              </span>
            )}
          </div>
          
          {favoriteResources.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="h-4 w-4 text-red-500" />
              {favoriteResources.length} favori{favoriteResources.length > 1 ? 's' : ''}
            </div>
          )}
        </div>

        {/* Liste des ressources */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {paginatedResources.map((resource, index) => {
            const IconComponent = resource.icon;
            const isFavorite = favoriteResources.includes(resource.id);
            const isBookmarked = bookmarkedResources.includes(resource.id);
            const isViewed = viewedResources.includes(resource.id);
            
            return (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className={`backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group ${isViewed ? 'ring-2 ring-primary/20' : ''}`}>
                  <CardContent className="p-6">
                    {/* Header ultra-simplifié */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`h-12 w-12 rounded-lg ${resource.bgColor} flex items-center justify-center`}>
                          <IconComponent className={`h-6 w-6 ${resource.color}`} />
                        </div>
                        <div className="flex-1">
                          <Typography variant="h4" className="font-semibold mb-1">
                            {resource.title}
                          </Typography>
                          <Typography variant="muted" className="text-sm">
                            {resource.category}
                          </Typography>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-primary fill-current" />
                        <span className="text-sm font-medium">{resource.rating}</span>
                      </div>
                    </div>
                    
                    {/* Description */}
                    <Typography variant="muted" className="text-sm mb-4 line-clamp-2">
                      {resource.description}
                    </Typography>
                    
                    {/* Métadonnées minimales */}
                    <div className="flex items-center text-sm text-muted-foreground mb-4">
                      <User className="h-4 w-4 mr-1" />
                      {resource.author}
                    </div>
                    
                    {/* Actions minimales */}
                    <div className="flex items-center justify-between">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => viewResource(resource)}
                        className="flex-1"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Consulter
                      </Button>
                      
                      <div className="flex space-x-1 ml-3">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => toggleFavorite(resource.id)}
                          className={isFavorite ? "text-destructive" : ""}
                        >
                          <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => toggleBookmark(resource.id)}
                          className={isBookmarked ? "text-primary" : ""}
                        >
                          <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <Button
              variant="outline"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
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
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}

        {sortedResources.length === 0 && (
          <Card className="backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <Search className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <Typography variant="h3" className="mb-2">Aucune ressource trouvée</Typography>
              <Typography variant="muted" className="mb-4">
                Essayez de modifier vos critères de recherche ou vos filtres
              </Typography>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedFilter("all");
                  setSelectedCategory("all");
                  setSortBy("popularity");
                  setSortOrder("desc");
                }}
                className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white"
              >
                Effacer tous les filtres
              </Button>
            </CardContent>
          </Card>
        )}
      </Container>


      {/* Section recommandations */}
      {favoriteResources.length > 0 && (
        <div className="bg-gradient-to-br from-muted/30 via-background to-primary/5 py-16">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Ressources recommandées
              </h2>
              <p className="text-lg text-muted-foreground">
                Basées sur vos favoris et votre activité
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources
                .filter(resource => !favoriteResources.includes(resource.id))
                .slice(0, 3)
                .map((resource, index) => {
                  const IconComponent = resource.icon;
                  return (
                    <motion.div
                      key={resource.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className={`h-10 w-10 rounded-lg ${resource.bgColor} flex items-center justify-center`}>
                              <IconComponent className={`h-5 w-5 ${resource.color}`} />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground text-sm">
                                {resource.title}
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                {resource.category}
                              </p>
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-4">
                            {resource.description.substring(0, 100)}...
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span className="text-sm font-medium">{resource.rating}</span>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => toggleFavorite(resource.id)}
                              className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white"
                            >
                              <Heart className="h-4 w-4 mr-1" />
                              Ajouter
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
            </div>
          </Container>
        </div>
      )}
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
