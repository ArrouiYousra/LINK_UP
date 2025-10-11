/**
 * Page de détail d'une offre d'emploi LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique du détail d'une offre
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft,
  MapPin, 
  Clock, 
  Building, 
  Heart,
  Share2,
  Bookmark,
  Star,
  Users,
  DollarSign,
  ExternalLink,
  Check,
  X,
  Calendar,
  Briefcase,
  GraduationCap
} from "lucide-react";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [job, setJob] = useState<any>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showApplicationModal, setShowApplicationModal] = useState(false);

  // Données statiques pour les emplois (même que dans la page jobs)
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
      description: "Nous recherchons un développeur Frontend passionné pour rejoindre notre équipe de développement. Vous travaillerez sur des projets innovants utilisant React, TypeScript et les dernières technologies web.",
      fullDescription: `Nous recherchons un développeur Frontend passionné pour rejoindre notre équipe de développement. Vous travaillerez sur des projets innovants utilisant React, TypeScript et les dernières technologies web.

## Responsabilités :
- Développer des interfaces utilisateur modernes et responsives
- Collaborer avec les designers et les développeurs backend
- Optimiser les performances et l'expérience utilisateur
- Participer aux revues de code et aux discussions techniques
- Maintenir et améliorer le code existant

## Environnement de travail :
- Équipe dynamique et collaborative
- Projets variés et techniquement stimulants
- Possibilité de télétravail
- Formation continue et évolution de carrière`,
      requirements: ["React", "TypeScript", "CSS3", "3+ ans d'expérience"],
      benefits: ["Télétravail", "Mutuelle", "Tickets restaurant", "Formation"],
      companyLogo: "/api/placeholder/60/60",
      featured: true,
      companySize: "50-200 employés",
      companyRating: 4.5,
      experience: "3-5 ans",
      education: "Bac+3 minimum"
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
      postedAt: "Il y a 1 jour",
      description: "Rejoignez notre équipe en tant que Product Manager pour piloter le développement de nos produits innovants...",
      fullDescription: `Rejoignez notre équipe en tant que Product Manager pour piloter le développement de nos produits innovants.

## Responsabilités :
- Définir la roadmap produit
- Collaborer avec les équipes techniques et commerciales
- Analyser les besoins utilisateurs
- Prioriser les fonctionnalités
- Suivre les KPIs et métriques`,
      requirements: ["Product Management", "Agile", "Analytics", "5+ ans d'expérience"],
      benefits: ["Équity", "Mutuelle", "Transport", "Formation"],
      companyLogo: "/api/placeholder/60/60",
      featured: false,
      companySize: "10-50 employés",
      companyRating: 4.6,
      experience: "5+ ans",
      education: "Bac+5"
    }
  ];

  useEffect(() => {
    const jobId = parseInt(params.id as string);
    const foundJob = jobs.find(j => j.id === jobId);
    if (foundJob) {
      setJob(foundJob);
    } else {
      router.push('/jobs');
    }

    // Charger l'état des favoris et sauvegardes
    const savedFavorites = localStorage.getItem('favoriteJobs');
    const savedBookmarks = localStorage.getItem('savedJobs');
    
    if (savedFavorites) {
      const favorites = JSON.parse(savedFavorites);
      setIsFavorite(favorites.includes(jobId));
    }
    if (savedBookmarks) {
      const bookmarks = JSON.parse(savedBookmarks);
      setIsSaved(bookmarks.includes(jobId));
    }
  }, [params.id, router]);

  const toggleFavorite = () => {
    const jobId = parseInt(params.id as string);
    const savedFavorites = localStorage.getItem('favoriteJobs');
    let favorites = savedFavorites ? JSON.parse(savedFavorites) : [];
    
    if (isFavorite) {
      favorites = favorites.filter((id: number) => id !== jobId);
      toast({
        title: "Favori supprimé",
        description: "Cette offre a été retirée de vos favoris",
        variant: "default"
      });
    } else {
      favorites.push(jobId);
      toast({
        title: "Ajouté aux favoris",
        description: "Cette offre a été ajoutée à vos favoris",
        variant: "default"
      });
    }
    
    setIsFavorite(!isFavorite);
    localStorage.setItem('favoriteJobs', JSON.stringify(favorites));
  };

  const toggleBookmark = () => {
    const jobId = parseInt(params.id as string);
    const savedBookmarks = localStorage.getItem('savedJobs');
    let bookmarks = savedBookmarks ? JSON.parse(savedBookmarks) : [];
    
    if (isSaved) {
      bookmarks = bookmarks.filter((id: number) => id !== jobId);
      toast({
        title: "Sauvegarde supprimée",
        description: "Cette offre a été retirée de vos sauvegardes",
        variant: "default"
      });
    } else {
      bookmarks.push(jobId);
      toast({
        title: "Offre sauvegardée",
        description: "Cette offre a été sauvegardée pour plus tard",
        variant: "default"
      });
    }
    
    setIsSaved(!isSaved);
    localStorage.setItem('savedJobs', JSON.stringify(bookmarks));
  };

  const shareJob = async () => {
    if (!job) return;
    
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

  const applyToJob = () => {
    setShowApplicationModal(true);
  };

  const submitApplication = () => {
    toast({
      title: "Candidature envoyée",
      description: "Votre candidature a été envoyée avec succès",
      variant: "default"
    });
    setShowApplicationModal(false);
  };

  if (!job) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Typography variant="h2">Chargement...</Typography>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 py-12">
        <Container>
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="hover:bg-primary/10"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Typography variant="h1" className="text-3xl font-bold">
              Détail de l'offre
            </Typography>
          </div>
        </Container>
      </section>

      {/* Job Details */}
      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Job Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="h-16 w-16 rounded-lg bg-muted flex items-center justify-center">
                        <Building className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CardTitle className="text-2xl">{job.title}</CardTitle>
                          {job.featured && (
                            <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                              Featured
                            </span>
                          )}
                        </div>
                        <CardDescription className="text-lg">
                          {job.company} • {job.location}
                        </CardDescription>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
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
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={toggleFavorite}
                        className={isFavorite ? "text-red-500 hover:text-red-600" : "hover:text-red-500"}
                      >
                        <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={toggleBookmark}
                        className={isSaved ? "text-blue-500 hover:text-blue-600" : "hover:text-blue-500"}
                      >
                        <Bookmark className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={shareJob}
                        className="hover:text-green-500"
                      >
                        <Share2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Job Description */}
              <Card>
                <CardHeader>
                  <CardTitle>Description du poste</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    {job.fullDescription.split('\n').map((paragraph: string, index: number) => (
                      <p key={index} className="mb-4">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle>Compétences requises</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map((req: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Benefits */}
              <Card>
                <CardHeader>
                  <CardTitle>Avantages</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {job.benefits.map((benefit: string, index: number) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-green-500" />
                        <span className="text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Apply Button */}
              <Card>
                <CardContent className="p-6">
                  <Button 
                    className="w-full mb-4"
                    size="lg"
                    onClick={applyToJob}
                  >
                    Postuler maintenant
                  </Button>
                  <div className="text-center text-sm text-muted-foreground">
                    Publié {job.postedAt}
                  </div>
                </CardContent>
              </Card>

              {/* Company Info */}
              <Card>
                <CardHeader>
                  <CardTitle>À propos de l'entreprise</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                      <Building className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <Typography variant="small" className="font-medium">
                        {job.company}
                      </Typography>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">{job.companyRating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{job.companySize}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Voir l'entreprise
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              {/* Job Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Détails du poste</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Expérience : {job.experience}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Formation : {job.education}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Type : {job.type}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* Application Modal */}
      {showApplicationModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <Typography variant="h3">Postuler à cette offre</Typography>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowApplicationModal(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 space-y-4">
              <div className="text-center">
                <Typography variant="h4" className="mb-2">{job.title}</Typography>
                <Typography variant="muted">{job.company}</Typography>
              </div>
              <div className="space-y-3">
                <div className="p-4 bg-muted rounded-lg">
                  <Typography variant="small" className="font-medium mb-1">
                    Votre CV sera automatiquement envoyé
                  </Typography>
                  <Typography variant="muted" className="text-xs">
                    Assurez-vous que votre CV est à jour dans votre profil
                  </Typography>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <Typography variant="small" className="font-medium mb-1">
                    Lettre de motivation (optionnelle)
                  </Typography>
                  <textarea 
                    className="w-full h-20 p-2 border border-input bg-background rounded-md text-sm resize-none"
                    placeholder="Expliquez pourquoi vous êtes intéressé par ce poste..."
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowApplicationModal(false)}>
                  Annuler
                </Button>
                <Button onClick={submitApplication}>
                  Envoyer ma candidature
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
