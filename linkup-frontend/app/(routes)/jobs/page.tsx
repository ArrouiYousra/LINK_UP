/**
 * Page des emplois LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la liste des emplois
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { useToast } from "@/hooks/use-toast";
import { 
  Search, 
  MapPin, 
  Clock, 
  Building, 
  Filter,
  Heart,
  Share2,
  Bookmark,
  Star,
  Users,
  DollarSign,
  X,
  Plus,
  Bell,
  Check,
  ExternalLink,
  Briefcase
} from "lucide-react";

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [companyFilter, setCompanyFilter] = useState<string | null>(null);
  const [favoriteJobs, setFavoriteJobs] = useState<Set<number>>(new Set());
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set());
  const [followedCompanies, setFollowedCompanies] = useState<Set<number>>(new Set());
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const [favoriteLocations, setFavoriteLocations] = useState<string[]>([]);
  const [currentLocation, setCurrentLocation] = useState<string>("");
  const [alertForm, setAlertForm] = useState({
    keywords: "",
    location: "",
    jobType: "",
    salary: "",
    frequency: "daily"
  });
  
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();

  // Lire le paramètre company de l'URL
  useEffect(() => {
    const companyParam = searchParams.get('company');
    if (companyParam) {
      setCompanyFilter(companyParam);
    }
  }, [searchParams]);

  // Charger les favoris et sauvegardes depuis localStorage
  useEffect(() => {
    // Vérifier que nous sommes côté client pour éviter les erreurs d'hydratation
    if (typeof window === 'undefined') return;
    
    try {
      const savedFavorites = localStorage.getItem('favoriteJobs');
      const savedBookmarks = localStorage.getItem('savedJobs');
      const savedLocationFavorites = localStorage.getItem('favoriteLocations');
      const savedCurrentLocation = localStorage.getItem('currentLocation');
      
      if (savedFavorites) {
        setFavoriteJobs(new Set(JSON.parse(savedFavorites)));
      }
      if (savedBookmarks) {
        setSavedJobs(new Set(JSON.parse(savedBookmarks)));
      }
      if (savedLocationFavorites) {
        setFavoriteLocations(JSON.parse(savedLocationFavorites));
      }
      if (savedCurrentLocation) {
        setCurrentLocation(savedCurrentLocation);
      }
    } catch (error) {
      // Erreur lors du chargement des données localStorage
    }
  }, []);

  // Fermer le dropdown de localisation quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.location-dropdown-container')) {
        setShowLocationDropdown(false);
      }
    };

    if (showLocationDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showLocationDropdown]);

  // Actions pour les favoris
  const toggleFavorite = (jobId: number) => {
    const newFavorites = new Set(favoriteJobs);
    if (newFavorites.has(jobId)) {
      newFavorites.delete(jobId);
      toast({
        title: "Favori supprimé",
        description: "Cette offre a été retirée de vos favoris",
        variant: "default"
      });
    } else {
      newFavorites.add(jobId);
      toast({
        title: "Ajouté aux favoris",
        description: "Cette offre a été ajoutée à vos favoris",
        variant: "default"
      });
    }
    setFavoriteJobs(newFavorites);
    if (typeof window !== 'undefined') {
      localStorage.setItem('favoriteJobs', JSON.stringify([...newFavorites]));
    }
  };

  // Actions pour les sauvegardes
  const toggleBookmark = (jobId: number) => {
    const newBookmarks = new Set(savedJobs);
    if (newBookmarks.has(jobId)) {
      newBookmarks.delete(jobId);
      toast({
        title: "Sauvegarde supprimée",
        description: "Cette offre a été retirée de vos sauvegardes",
        variant: "default"
      });
    } else {
      newBookmarks.add(jobId);
      toast({
        title: "Offre sauvegardée",
        description: "Cette offre a été sauvegardée pour plus tard",
        variant: "default"
      });
    }
    setSavedJobs(newBookmarks);
    if (typeof window !== 'undefined') {
      localStorage.setItem('savedJobs', JSON.stringify([...newBookmarks]));
    }
  };

  // Action pour partager
  const shareJob = async (job: any) => {
    const shareData = {
      title: `${job.title} chez ${job.company}`,
      text: `Découvrez cette offre d'emploi : ${job.title} chez ${job.company} - ${job.location}`,
      url: window.location.href
    };

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        toast({
          title: "Offre partagée",
          description: "L'offre a été partagée avec succès",
          variant: "default"
        });
      } else {
        // Fallback : copier dans le presse-papiers
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
        toast({
          title: "Lien copié",
          description: "Le lien de l'offre a été copié dans le presse-papiers",
          variant: "default"
        });
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de partager cette offre",
        variant: "destructive"
      });
    }
  };

  // Action pour voir l'offre
  const viewJobDetails = (jobId: number) => {
    router.push(`/jobs/${jobId}`);
  };

  // Action pour suivre une entreprise
  const toggleFollowCompany = (companyId: number) => {
    const newFollowedCompanies = new Set(followedCompanies);
    if (newFollowedCompanies.has(companyId)) {
      newFollowedCompanies.delete(companyId);
      toast({
        title: "Entreprise non suivie",
        description: "Vous ne recevrez plus de notifications de cette entreprise",
        variant: "default"
      });
    } else {
      newFollowedCompanies.add(companyId);
      toast({
        title: "Entreprise suivie",
        description: "Vous recevrez des notifications des nouvelles offres de cette entreprise",
        variant: "default"
      });
    }
    setFollowedCompanies(newFollowedCompanies);
  };

  // Action pour créer une alerte
  const createJobAlert = (e: React.FormEvent) => {
    e.preventDefault();
    // Simuler la création d'alerte
    toast({
      title: "Alerte créée",
      description: "Vous recevrez des notifications pour les nouvelles offres correspondant à vos critères",
      variant: "default"
    });
    setShowAlertModal(false);
    setAlertForm({ keywords: "", location: "", jobType: "", salary: "", frequency: "daily" });
  };

  // Données statiques pour les emplois
  const jobs = [
    {
      id: 1,
      title: "Développeur Frontend React",
      company: "TechCorp",
      companyId: 1,
      location: "Paris, France",
      type: "CDI",
      remote: true,
      salary: { min: 45000, max: 65000, currency: "EUR" },
      postedAt: "Il y a 2 jours",
      description: "Nous recherchons un développeur Frontend passionné par React et les technologies modernes...",
      requirements: ["React", "TypeScript", "TailwindCSS", "3+ ans d'expérience"],
      benefits: ["Télétravail", "Mutuelle", "Tickets restaurant", "Formation"],
      companyLogo: "/api/placeholder/60/60",
    },
    {
      id: 2,
      title: "Product Manager",
      company: "StartupX",
      companyId: 2,
      location: "Lyon, France",
      type: "CDI",
      remote: false,
      salary: { min: 55000, max: 75000, currency: "EUR" },
      postedAt: "Il y a 1 semaine",
      description: "Rejoignez notre équipe en tant que Product Manager pour diriger le développement de nos produits...",
      requirements: ["Product Management", "Agile", "Analytics", "5+ ans d'expérience"],
      benefits: ["Équity", "Mutuelle", "Transport", "Formation"],
      companyLogo: "/api/placeholder/60/60",
    },
    {
      id: 3,
      title: "UX Designer",
      company: "DesignStudio",
      companyId: 3,
      location: "Remote",
      type: "Freelance",
      remote: true,
      salary: { min: 400, max: 600, currency: "EUR" },
      postedAt: "Il y a 3 jours",
      description: "Nous cherchons un UX Designer créatif pour améliorer l'expérience utilisateur de nos applications...",
      requirements: ["Figma", "User Research", "Prototyping", "2+ ans d'expérience"],
      benefits: ["Projets variés", "Horaires flexibles", "Formation"],
      companyLogo: "/api/placeholder/60/60",
    },
    {
      id: 4,
      title: "Data Scientist",
      company: "DataCorp",
      companyId: 4,
      location: "Marseille, France",
      type: "CDI",
      remote: true,
      salary: { min: 50000, max: 70000, currency: "EUR" },
      postedAt: "Il y a 5 jours",
      description: "Rejoignez notre équipe de data science pour analyser de grandes quantités de données...",
      requirements: ["Python", "Machine Learning", "SQL", "4+ ans d'expérience"],
      benefits: ["Télétravail", "Mutuelle", "Prime", "Formation"],
      companyLogo: "/api/placeholder/60/60",
    },
    {
      id: 5,
      title: "Développeur Backend Node.js",
      company: "TechCorp",
      companyId: 1,
      location: "Paris, France",
      type: "CDI",
      remote: true,
      salary: { min: 50000, max: 70000, currency: "EUR" },
      postedAt: "Il y a 1 jour",
      description: "Nous recherchons un développeur Backend expérimenté en Node.js pour rejoindre notre équipe...",
      requirements: ["Node.js", "Express", "MongoDB", "4+ ans d'expérience"],
      benefits: ["Télétravail", "Mutuelle", "Tickets restaurant", "Formation"],
      companyLogo: "/api/placeholder/60/60",
    },
    {
      id: 6,
      title: "DevOps Engineer",
      company: "CloudTech",
      companyId: 5,
      location: "Toulouse, France",
      type: "CDI",
      remote: true,
      salary: { min: 55000, max: 75000, currency: "EUR" },
      postedAt: "Il y a 4 jours",
      description: "Rejoignez notre équipe DevOps pour gérer notre infrastructure cloud...",
      requirements: ["AWS", "Docker", "Kubernetes", "3+ ans d'expérience"],
      benefits: ["Sécurité", "Évolution", "Technologies"],
      companyLogo: "/api/placeholder/60/60",
    },
    {
      id: 7,
      title: "Développeur Full Stack",
      company: "StartupX",
      companyId: 2,
      location: "Lyon, France",
      type: "CDI",
      remote: false,
      salary: { min: 48000, max: 65000, currency: "EUR" },
      postedAt: "Il y a 2 jours",
      description: "Rejoignez notre équipe en tant que développeur Full Stack...",
      requirements: ["React", "Node.js", "PostgreSQL", "3+ ans d'expérience"],
      benefits: ["Équity", "Mutuelle", "Transport", "Formation"],
      companyLogo: "/api/placeholder/60/60",
    }
  ];

  const locations = [
    "Toutes les localisations",
    // Villes françaises principales
    "Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes", 
    "Strasbourg", "Montpellier", "Bordeaux", "Lille", "Rennes",
    "Reims", "Saint-Étienne", "Le Havre", "Toulon", "Grenoble",
    "Dijon", "Angers", "Nîmes", "Villeurbanne", "Saint-Denis",
    "Le Mans", "Aix-en-Provence", "Clermont-Ferrand", "Brest",
    "Tours", "Limoges", "Amiens", "Annecy", "Perpignan",
    "Boulogne-Billancourt", "Orléans", "Mulhouse", "Rouen",
    "Caen", "Nancy", "Saint-Denis", "Argenteuil", "Montreuil",
    
    // Régions
    "Île-de-France", "Auvergne-Rhône-Alpes", "Provence-Alpes-Côte d'Azur",
    "Occitanie", "Nouvelle-Aquitaine", "Hauts-de-France",
    "Grand Est", "Bretagne", "Normandie", "Centre-Val de Loire",
    "Bourgogne-Franche-Comté", "Pays de la Loire", "Corse",
    
    // Types de travail
    "Remote", "Télétravail", "Hybride", "Bureau", "Nomade"
  ];
  const jobTypes = ["Tous les types", "CDI", "CDD", "Freelance", "Stage"];

  // Recherche intelligente avec priorité
  const smartSearchLocations = (query: string) => {
    if (!query) return locations;
    
    const lowerQuery = query.toLowerCase();
    const results = locations.map(location => {
      const lowerLocation = location.toLowerCase();
      
      // Priorité 1: Correspondance exacte
      if (lowerLocation === lowerQuery) {
        return { location, priority: 1 };
      }
      
      // Priorité 2: Commence par la requête
      if (lowerLocation.startsWith(lowerQuery)) {
        return { location, priority: 2 };
      }
      
      // Priorité 3: Contient la requête
      if (lowerLocation.includes(lowerQuery)) {
        return { location, priority: 3 };
      }
      
      return null;
    }).filter(Boolean);
    
    // Trier par priorité puis par ordre alphabétique
    return results
      .sort((a, b) => {
        if (a!.priority !== b!.priority) {
          return a!.priority - b!.priority;
        }
        return a!.location.localeCompare(b!.location);
      })
      .map(item => item!.location);
  };

  // Filtrer les localisations basées sur la recherche intelligente
  const filteredLocations = smartSearchLocations(locationSearch);

  // Fonction pour gérer la sélection de localisation
  const handleLocationSelect = (location: string) => {
    setSelectedLocation(location);
    setLocationSearch(location);
    setShowLocationDropdown(false);
  };

  // Fonction pour gérer la recherche de localisation
  const handleLocationSearch = (value: string) => {
    setLocationSearch(value);
    setShowLocationDropdown(true);
    if (value === "") {
      setSelectedLocation("");
    }
  };

  // Fonction pour ajouter/retirer des favoris
  const toggleLocationFavorite = (location: string) => {
    if (location === "Toutes les localisations") return;
    
    const newFavorites = favoriteLocations.includes(location)
      ? favoriteLocations.filter(fav => fav !== location)
      : [...favoriteLocations, location];
    
    setFavoriteLocations(newFavorites);
    if (typeof window !== 'undefined') {
      localStorage.setItem('favoriteLocations', JSON.stringify(newFavorites));
    }
    
    toast({
      title: favoriteLocations.includes(location) ? "Favori supprimé" : "Ajouté aux favoris",
      description: `${location} ${favoriteLocations.includes(location) ? "retiré de" : "ajouté à"} vos favoris`,
      variant: "default"
    });
  };

  // Fonction pour la géolocalisation
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Géolocalisation non supportée",
        description: "Votre navigateur ne supporte pas la géolocalisation",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Détection en cours...",
      description: "Localisation de votre position",
      variant: "default"
    });

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          // Simulation de reverse geocoding (en attendant l'API backend)
          // Utiliser les coordonnées pour déterminer la ville de manière déterministe
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          
          // Déterminer la ville basée sur les coordonnées (simulation)
          let detectedCity = "Paris"; // Par défaut
          if (lat > 45.7 && lat < 45.8 && lng > 4.8 && lng < 4.9) {
            detectedCity = "Lyon";
          } else if (lat > 43.2 && lat < 43.3 && lng > 5.3 && lng < 5.4) {
            detectedCity = "Marseille";
          } else if (lat > 43.6 && lat < 43.7 && lng > 1.4 && lng < 1.5) {
            detectedCity = "Toulouse";
          } else if (lat > 43.7 && lat < 43.8 && lng > 7.2 && lng < 7.3) {
            detectedCity = "Nice";
          } else if (lat > 47.2 && lat < 47.3 && lng > -1.6 && lng < -1.5) {
            detectedCity = "Nantes";
          }
          
          setCurrentLocation(detectedCity);
          setSelectedLocation(detectedCity);
          setLocationSearch(detectedCity);
          setShowLocationDropdown(false);
          
          if (typeof window !== 'undefined') {
            localStorage.setItem('currentLocation', detectedCity);
          }
          
          toast({
            title: "Position détectée",
            description: `Votre position approximative: ${detectedCity}`,
            variant: "default"
          });
        } catch (error) {
          toast({
            title: "Erreur de géolocalisation",
            description: "Impossible de déterminer votre position",
            variant: "destructive"
          });
        }
      },
      (error) => {
        let message = "Erreur de géolocalisation";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = "Permission de géolocalisation refusée";
            break;
          case error.POSITION_UNAVAILABLE:
            message = "Position non disponible";
            break;
          case error.TIMEOUT:
            message = "Délai d'attente dépassé";
            break;
        }
        
        toast({
          title: "Erreur",
          description: message,
          variant: "destructive"
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !selectedLocation || selectedLocation === "Toutes les localisations" || 
                           job.location.toLowerCase().includes(selectedLocation.toLowerCase()) ||
                           (selectedLocation === "Remote" && job.remote) ||
                           (selectedLocation === "Télétravail" && job.remote) ||
                           (selectedLocation === "Hybride" && job.remote);
    const matchesType = !selectedType || selectedType === "Tous les types" || 
                       job.type === selectedType;
    const matchesCompany = !companyFilter || job.companyId.toString() === companyFilter;
    
    return matchesSearch && matchesLocation && matchesType && matchesCompany;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/5 to-secondary/5 py-12">
        <Container>
          <div className="text-center mb-8">
            <Typography variant="h1" className="mb-4">
              Trouvez votre emploi idéal
            </Typography>
            <Typography variant="lead" className="text-muted-foreground max-w-2xl mx-auto">
              Découvrez des milliers d'opportunités professionnelles 
              et connectez-vous avec les meilleures entreprises.
            </Typography>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Search */}
                  <div className="md:col-span-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Rechercher un emploi, une entreprise..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Location Filter */}
                  <div className="relative location-dropdown-container">
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Rechercher une localisation..."
                        value={locationSearch}
                        onChange={(e) => handleLocationSearch(e.target.value)}
                        onFocus={() => setShowLocationDropdown(true)}
                        className="pl-10"
                      />
                      {locationSearch && (
                        <button 
                          onClick={() => {
                            setLocationSearch("");
                            setSelectedLocation("");
                            setShowLocationDropdown(false);
                          }}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    
                    {/* Dropdown des localisations */}
                    {showLocationDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-background/95 backdrop-blur-sm border border-input rounded-md shadow-lg z-10 max-h-80 overflow-y-auto">
                        {/* Section Favoris */}
                        {favoriteLocations.length > 0 && (
                          <>
                            <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/50 border-b">
                              <Heart className="w-3 h-3 inline mr-1" />
                              Favoris
                            </div>
                            {favoriteLocations
                              .filter(location => 
                                location.toLowerCase().includes(locationSearch.toLowerCase())
                              )
                              .map((location) => (
                                <div key={location} className="flex items-center">
                                  <button
                                    onClick={() => handleLocationSelect(location)}
                                    className={`flex-1 px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                      selectedLocation === location ? "bg-primary/10 text-primary" : ""
                                    }`}
                                  >
                          {location}
                                  </button>
                                  <button
                                    onClick={() => toggleLocationFavorite(location)}
                                    className="px-2 py-2 text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                                  >
                                    <Heart className="w-4 h-4 fill-current" />
                                  </button>
                                </div>
                              ))}
                          </>
                        )}

                        {/* Section Position actuelle */}
                        {currentLocation && (
                          <>
                            <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/50 border-b">
                              <MapPin className="w-3 h-3 inline mr-1" />
                              Ma position
                            </div>
                            <div className="flex items-center">
                              <button
                                onClick={() => handleLocationSelect(currentLocation)}
                                className={`flex-1 px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                  selectedLocation === currentLocation ? "bg-primary/10 text-primary" : ""
                                }`}
                              >
                                <MapPin className="w-4 h-4 inline mr-2 text-primary" />
                                {currentLocation}
                              </button>
                              <button
                                onClick={() => toggleLocationFavorite(currentLocation)}
                                className="px-2 py-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                              >
                                <Heart className={`w-4 h-4 ${favoriteLocations.includes(currentLocation) ? "fill-current text-destructive" : ""}`} />
                              </button>
                            </div>
                          </>
                        )}

                        {/* Section Suggestions */}
                        {filteredLocations.length > 0 && (
                          <>
                            <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/50 border-b">
                              Suggestions
                            </div>
                            {filteredLocations
                              .filter(location => 
                                !favoriteLocations.includes(location) && 
                                location !== currentLocation &&
                                location !== "Toutes les localisations"
                              )
                              .slice(0, 10) // Limiter à 10 suggestions
                              .map((location) => (
                                <div key={location} className="flex items-center">
                                  <button
                                    onClick={() => handleLocationSelect(location)}
                                    className={`flex-1 px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                      selectedLocation === location ? "bg-primary/10 text-primary" : ""
                                    }`}
                                  >
                                    {location}
                                  </button>
                                  <button
                                    onClick={() => toggleLocationFavorite(location)}
                                    className="px-2 py-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                  >
                                    <Heart className={`w-4 h-4 ${favoriteLocations.includes(location) ? "fill-current text-destructive" : ""}`} />
                                  </button>
                                </div>
                              ))}
                          </>
                        )}

                        {/* Message si aucune localisation trouvée */}
                        {filteredLocations.length === 0 && favoriteLocations.length === 0 && !currentLocation && locationSearch && (
                          <div className="px-4 py-2 text-sm text-muted-foreground text-center">
                            <Search className="h-4 w-4 inline mr-2" />
                            Aucune localisation trouvée pour "{locationSearch}"
                          </div>
                        )}
                        
                        {/* Option pour ajouter une localisation personnalisée */}
                        {locationSearch && !filteredLocations.includes(locationSearch) && (
                          <button
                            onClick={() => handleLocationSelect(locationSearch)}
                            className="w-full px-4 py-2 text-left text-sm text-primary hover:bg-primary/10 border-t border-input"
                          >
                            <Plus className="w-4 h-4 inline mr-2" />
                            Ajouter "{locationSearch}"
                          </button>
                        )}

                        {/* Bouton géolocalisation */}
                        <div className="px-4 py-2 border-t">
                          <Button 
                            onClick={getCurrentLocation}
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start text-muted-foreground hover:text-foreground"
                          >
                            <MapPin className="h-4 w-4 mr-2" />
                            Détecter ma position
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Type Filter */}
                  <div>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {jobTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Jobs List */}
      <section className="py-12">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
            <Typography variant="h2">
              {filteredJobs.length} offres d'emploi trouvées
            </Typography>
              {companyFilter && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    Filtré par entreprise:
                  </span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {jobs.find(job => job.companyId.toString() === companyFilter)?.company}
                  </span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setCompanyFilter(null);
                      // Nettoyer l'URL
                      const url = new URL(window.location.href);
                      url.searchParams.delete('company');
                      window.history.replaceState({}, '', url.toString());
                    }}
                    className="text-xs"
                  >
                    ✕ Voir toutes les offres
                  </Button>
                </div>
              )}
            </div>
            <Button 
              variant="outline"
              onClick={() => setShowAdvancedFilters(true)}
            >
              <Filter className="h-4 w-4 mr-2" />
              Plus de filtres
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Jobs List */}
            <div className="lg:col-span-2 space-y-6">
              {filteredJobs.length === 0 ? (
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-12 text-center">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                        <Search className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <div>
                        <Typography variant="h3" className="mb-2">
                          Aucune offre trouvée
                        </Typography>
                        <Typography variant="muted" className="text-base">
                          Aucune offre d'emploi ne correspond à vos critères de recherche.
                        </Typography>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 mt-6">
                        <Button 
                          variant="outline"
                          onClick={() => {
                            setSearchTerm("");
                            setSelectedLocation("");
                            setSelectedType("");
                            setCompanyFilter(null);
                            setLocationSearch("");
                          }}
                        >
                          <X className="h-4 w-4 mr-2" />
                          Effacer tous les filtres
                        </Button>
                        <Button 
                          onClick={() => setSearchTerm("")}
                        >
                          <Search className="h-4 w-4 mr-2" />
                          Modifier la recherche
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                filteredJobs.map((job) => (
                <Card key={job.id} className="backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                          <Building className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <CardTitle className="text-lg">{job.title}</CardTitle>
                          </div>
                          <CardDescription className="text-base">
                            {job.company} • {job.location}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline"
                          size="sm"
                          onClick={() => toggleFavorite(job.id)}
                          className={favoriteJobs.has(job.id) ? "text-destructive border-destructive" : ""}
                        >
                          <Heart className={`h-4 w-4 mr-2 ${favoriteJobs.has(job.id) ? "fill-current" : ""}`} />
                          {favoriteJobs.has(job.id) ? 'Favori' : 'Favoris'}
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm"
                          onClick={() => toggleBookmark(job.id)}
                          className={savedJobs.has(job.id) ? "text-primary border-primary" : ""}
                        >
                          <Bookmark className={`h-4 w-4 mr-2 ${savedJobs.has(job.id) ? "fill-current" : ""}`} />
                          {savedJobs.has(job.id) ? 'Sauvé' : 'Sauvegarder'}
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm"
                          onClick={() => shareJob(job)}
                        >
                          <Share2 className="h-4 w-4 mr-2" />
                          Partager
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-muted-foreground line-clamp-2">
                        {job.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {job.requirements.slice(0, 3).map((req, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded"
                          >
                            {req}
                          </span>
                        ))}
                        {job.requirements.length > 3 && (
                          <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded">
                            +{job.requirements.length - 3} autres
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{job.type}</span>
                          </div>
                          {job.remote && (
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4" />
                              <span>Remote</span>
                            </div>
                          )}
                          {job.salary && (
                            <div className="flex items-center space-x-1">
                              <DollarSign className="h-4 w-4" />
                              <span>
                                {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()} {job.salary.currency}
                              </span>
                            </div>
                          )}
                        </div>
                        <span>{job.postedAt}</span>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>50-200 employés</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-primary text-primary" />
                            <span>4.5</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            onClick={() => viewJobDetails(job.id)}
                            className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white"
                          >
                            <Briefcase className="h-4 w-4 mr-2" />
                          Voir l'offre
                        </Button>
                          <Button 
                            onClick={() => toggleFollowCompany(job.companyId)}
                            variant={followedCompanies.has(job.companyId) ? "default" : "outline"}
                            size="sm"
                          >
                            {followedCompanies.has(job.companyId) ? (
                              <>
                                <Check className="h-4 w-4 mr-2" />
                                Suivi
                              </>
                            ) : (
                              <>
                                <Plus className="h-4 w-4 mr-2" />
                                Suivre
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                ))
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Entreprises populaires */}
              <Card className="backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Entreprises à la une</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {(() => {
                    // Calculer les statistiques des entreprises dynamiquement
                    const companyStats = jobs.reduce((acc, job) => {
                      if (!acc[job.company]) {
                        // Utiliser un hash déterministe basé sur le nom de l'entreprise
                        const hash = job.company.split('').reduce((a, b) => {
                          a = ((a << 5) - a) + b.charCodeAt(0);
                          return a & a;
                        }, 0);
                        const rating = 4.5 + (Math.abs(hash) % 50) / 100; // Rating entre 4.5 et 5.0
                        acc[job.company] = { name: job.company, jobs: 0, rating };
                      }
                      acc[job.company].jobs++;
                      return acc;
                    }, {} as Record<string, { name: string; jobs: number; rating: number }>);

                    return Object.values(companyStats)
                      .sort((a, b) => b.jobs - a.jobs)
                      .slice(0, 3)
                      .map((company, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <Typography variant="small" className="font-medium">
                          {company.name}
                        </Typography>
                        <Typography variant="muted" className="text-xs">
                          {company.jobs} offres
                        </Typography>
                      </div>
                      <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-primary text-primary" />
                        <span className="text-xs">{company.rating.toFixed(1)}</span>
                      </div>
                    </div>
                      ));
                  })()}
                </CardContent>
              </Card>

              {/* Job Alerts */}
              <Card className="backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Alertes emploi</CardTitle>
                  <CardDescription>
                    Recevez des notifications pour les nouveaux emplois correspondant à vos critères
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full bg-cyan-600 hover:bg-cyan-700 text-white"
                    onClick={() => setShowAlertModal(true)}
                  >
                    <Bell className="h-4 w-4 mr-2" />
                    Créer une alerte
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* Modal Filtres Avancés */}
      {showAdvancedFilters && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background/95 backdrop-blur-sm rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <Typography variant="h3">Filtres avancés</Typography>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAdvancedFilters(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Localisation avancée</label>
                <div className="relative location-dropdown-container">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Rechercher une localisation..."
                      value={locationSearch}
                      onChange={(e) => handleLocationSearch(e.target.value)}
                      onFocus={() => setShowLocationDropdown(true)}
                      className="pl-10"
                    />
                    {locationSearch && (
                      <button 
                        onClick={() => {
                          setLocationSearch("");
                          setSelectedLocation("");
                          setShowLocationDropdown(false);
                        }}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  
                  {/* Dropdown des localisations pour le modal */}
                  {showLocationDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-background/95 backdrop-blur-sm border border-input rounded-md shadow-lg z-20 max-h-80 overflow-y-auto">
                      {/* Section Favoris */}
                      {favoriteLocations.length > 0 && (
                        <>
                          <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/50 border-b">
                            <Heart className="w-3 h-3 inline mr-1" />
                            Favoris
                          </div>
                          {favoriteLocations
                            .filter(location => 
                              location.toLowerCase().includes(locationSearch.toLowerCase())
                            )
                            .map((location) => (
                              <div key={location} className="flex items-center">
                                <button
                                  onClick={() => handleLocationSelect(location)}
                                  className={`flex-1 px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                    selectedLocation === location ? "bg-primary/10 text-primary" : ""
                                  }`}
                                >
                                  {location}
                                </button>
                                <button
                                  onClick={() => toggleLocationFavorite(location)}
                                  className="px-2 py-2 text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                                >
                                  <Heart className="w-4 h-4 fill-current" />
                                </button>
                              </div>
                            ))}
                        </>
                      )}

                      {/* Section Position actuelle */}
                      {currentLocation && (
                        <>
                          <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/50 border-b">
                            <MapPin className="w-3 h-3 inline mr-1" />
                            Ma position
                          </div>
                          <div className="flex items-center">
                            <button
                              onClick={() => handleLocationSelect(currentLocation)}
                              className={`flex-1 px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                selectedLocation === currentLocation ? "bg-primary/10 text-primary" : ""
                              }`}
                            >
                              <MapPin className="w-4 h-4 inline mr-2 text-primary" />
                              {currentLocation}
                            </button>
                            <button
                              onClick={() => toggleLocationFavorite(currentLocation)}
                              className="px-2 py-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            >
                              <Heart className={`w-4 h-4 ${favoriteLocations.includes(currentLocation) ? "fill-current text-destructive" : ""}`} />
                            </button>
                          </div>
                        </>
                      )}

                      {/* Section Suggestions */}
                      {filteredLocations.length > 0 && (
                        <>
                          <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/50 border-b">
                            Suggestions
                          </div>
                          {filteredLocations
                            .filter(location => 
                              !favoriteLocations.includes(location) && 
                              location !== currentLocation &&
                              location !== "Toutes les localisations"
                            )
                            .slice(0, 8) // Limiter à 8 suggestions dans le modal
                            .map((location) => (
                              <div key={location} className="flex items-center">
                                <button
                                  onClick={() => handleLocationSelect(location)}
                                  className={`flex-1 px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                    selectedLocation === location ? "bg-primary/10 text-primary" : ""
                                  }`}
                                >
                                  {location}
                                </button>
                                <button
                                  onClick={() => toggleLocationFavorite(location)}
                                  className="px-2 py-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                >
                                  <Heart className={`w-4 h-4 ${favoriteLocations.includes(location) ? "fill-current text-destructive" : ""}`} />
                                </button>
                              </div>
                            ))}
                        </>
                      )}

                      {/* Message si aucune localisation trouvée */}
                      {filteredLocations.length === 0 && favoriteLocations.length === 0 && !currentLocation && locationSearch && (
                        <div className="px-4 py-2 text-sm text-muted-foreground text-center">
                          <Search className="h-4 w-4 inline mr-2" />
                          Aucune localisation trouvée pour "{locationSearch}"
                        </div>
                      )}
                      
                      {/* Option pour ajouter une localisation personnalisée */}
                      {locationSearch && !filteredLocations.includes(locationSearch) && (
                        <button
                          onClick={() => handleLocationSelect(locationSearch)}
                          className="w-full px-4 py-2 text-left text-sm text-primary hover:bg-primary/10 border-t border-input"
                        >
                          <Plus className="w-4 h-4 inline mr-2" />
                          Ajouter "{locationSearch}"
                        </button>
                      )}

                      {/* Bouton géolocalisation */}
                      <div className="px-4 py-2 border-t">
                        <Button 
                          onClick={getCurrentLocation}
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start text-muted-foreground hover:text-foreground"
                        >
                          <MapPin className="h-4 w-4 mr-2" />
                          Détecter ma position
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Salaire minimum</label>
                <Input placeholder="Ex: 40000" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Type de contrat</label>
                <select className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm">
                  <option value="">Tous les types</option>
                  <option value="CDI">CDI</option>
                  <option value="CDD">CDD</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Stage">Stage</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Télétravail</label>
                <select className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm">
                  <option value="">Tous</option>
                  <option value="remote">Télétravail uniquement</option>
                  <option value="hybrid">Hybride</option>
                  <option value="office">Bureau uniquement</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Expérience requise</label>
                <select className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm">
                  <option value="">Tous niveaux</option>
                  <option value="junior">Junior (0-2 ans)</option>
                  <option value="mid">Intermédiaire (2-5 ans)</option>
                  <option value="senior">Senior (5+ ans)</option>
                </select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t">
              <Button variant="outline" onClick={() => setShowAdvancedFilters(false)}>
                Annuler
              </Button>
              <Button onClick={() => setShowAdvancedFilters(false)}>
                Appliquer les filtres
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Création d'Alerte */}
      {showAlertModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background/95 backdrop-blur-sm rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <Typography variant="h3">Créer une alerte emploi</Typography>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAlertModal(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <form onSubmit={createJobAlert} className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Mots-clés</label>
                <Input
                  placeholder="Ex: développeur React"
                  value={alertForm.keywords}
                  onChange={(e) => setAlertForm({...alertForm, keywords: e.target.value})}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Localisation</label>
                <div className="relative location-dropdown-container">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Ex: Paris, Remote"
                      value={alertForm.location}
                      onChange={(e) => setAlertForm({...alertForm, location: e.target.value})}
                      onFocus={() => setShowLocationDropdown(true)}
                      className="pl-10"
                    />
                    {alertForm.location && (
                      <button 
                        onClick={() => setAlertForm({...alertForm, location: ""})}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  
                  {/* Dropdown des localisations pour l'alerte */}
                  {showLocationDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-background/95 backdrop-blur-sm border border-input rounded-md shadow-lg z-20 max-h-80 overflow-y-auto">
                      {/* Section Favoris */}
                      {favoriteLocations.length > 0 && (
                        <>
                          <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/50 border-b">
                            <Heart className="w-3 h-3 inline mr-1" />
                            Favoris
                          </div>
                          {favoriteLocations
                            .filter(location => 
                              location.toLowerCase().includes(alertForm.location.toLowerCase())
                            )
                            .map((location) => (
                              <div key={location} className="flex items-center">
                                <button
                                  onClick={() => setAlertForm({...alertForm, location})}
                                  className={`flex-1 px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                    alertForm.location === location ? "bg-primary/10 text-primary" : ""
                                  }`}
                                >
                                  {location}
                                </button>
                                <button
                                  onClick={() => toggleLocationFavorite(location)}
                                  className="px-2 py-2 text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                                >
                                  <Heart className="w-4 h-4 fill-current" />
                                </button>
                              </div>
                            ))}
                        </>
                      )}

                      {/* Section Position actuelle */}
                      {currentLocation && (
                        <>
                          <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/50 border-b">
                            <MapPin className="w-3 h-3 inline mr-1" />
                            Ma position
                          </div>
                          <div className="flex items-center">
                            <button
                              onClick={() => setAlertForm({...alertForm, location: currentLocation})}
                              className={`flex-1 px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                alertForm.location === currentLocation ? "bg-primary/10 text-primary" : ""
                              }`}
                            >
                              <MapPin className="w-4 h-4 inline mr-2 text-primary" />
                              {currentLocation}
                            </button>
                            <button
                              onClick={() => toggleLocationFavorite(currentLocation)}
                              className="px-2 py-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            >
                              <Heart className={`w-4 h-4 ${favoriteLocations.includes(currentLocation) ? "fill-current text-destructive" : ""}`} />
                            </button>
                          </div>
                        </>
                      )}

                      {/* Section Suggestions */}
                      {filteredLocations.length > 0 && (
                        <>
                          <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted/50 border-b">
                            Suggestions
                          </div>
                          {filteredLocations
                            .filter(location => 
                              !favoriteLocations.includes(location) && 
                              location !== currentLocation &&
                              location !== "Toutes les localisations"
                            )
                            .slice(0, 6) // Limiter à 6 suggestions dans l'alerte
                            .map((location) => (
                              <div key={location} className="flex items-center">
                                <button
                                  onClick={() => setAlertForm({...alertForm, location})}
                                  className={`flex-1 px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                    alertForm.location === location ? "bg-primary/10 text-primary" : ""
                                  }`}
                                >
                                  {location}
                                </button>
                                <button
                                  onClick={() => toggleLocationFavorite(location)}
                                  className="px-2 py-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                >
                                  <Heart className={`w-4 h-4 ${favoriteLocations.includes(location) ? "fill-current text-destructive" : ""}`} />
                                </button>
                              </div>
                            ))}
                        </>
                      )}

                      {/* Message si aucune localisation trouvée */}
                      {filteredLocations.length === 0 && favoriteLocations.length === 0 && !currentLocation && locationSearch && (
                        <div className="px-4 py-2 text-sm text-muted-foreground text-center">
                          <Search className="h-4 w-4 inline mr-2" />
                          Aucune localisation trouvée pour "{locationSearch}"
                        </div>
                      )}
                      
                      {/* Option pour ajouter une localisation personnalisée */}
                      {alertForm.location && !filteredLocations.includes(alertForm.location) && (
                        <div className="px-4 py-2 text-sm text-primary border-t border-input">
                          <Plus className="w-4 h-4 inline mr-2" />
                          Utiliser "{alertForm.location}"
                        </div>
                      )}

                      {/* Bouton géolocalisation */}
                      <div className="px-4 py-2 border-t">
                        <Button 
                          onClick={getCurrentLocation}
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start text-muted-foreground hover:text-foreground"
                        >
                          <MapPin className="h-4 w-4 mr-2" />
                          Détecter ma position
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Type d'emploi</label>
                <select 
                  className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                  value={alertForm.jobType}
                  onChange={(e) => setAlertForm({...alertForm, jobType: e.target.value})}
                >
                  <option value="">Tous les types</option>
                  <option value="CDI">CDI</option>
                  <option value="CDD">CDD</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Stage">Stage</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Salaire minimum</label>
                <Input
                  placeholder="Ex: 40000"
                  value={alertForm.salary}
                  onChange={(e) => setAlertForm({...alertForm, salary: e.target.value})}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Fréquence</label>
                <select 
                  className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                  value={alertForm.frequency}
                  onChange={(e) => setAlertForm({...alertForm, frequency: e.target.value})}
                >
                  <option value="daily">Quotidienne</option>
                  <option value="weekly">Hebdomadaire</option>
                  <option value="monthly">Mensuelle</option>
                </select>
              </div>
              <div className="flex items-center justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setShowAlertModal(false)}>
                  Annuler
                </Button>
                <Button 
                  type="submit"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white"
                >
                  <Bell className="h-4 w-4 mr-2" />
                  Créer l'alerte
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
