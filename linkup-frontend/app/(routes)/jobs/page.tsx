/**
 * Page des emplois LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la liste des emplois
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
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
  DollarSign
} from "lucide-react";

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [companyFilter, setCompanyFilter] = useState<string | null>(null);
  const searchParams = useSearchParams();

  // Lire le paramètre company de l'URL
  useEffect(() => {
    const companyParam = searchParams.get('company');
    if (companyParam) {
      setCompanyFilter(companyParam);
    }
  }, [searchParams]);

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
      featured: true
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
      featured: false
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
      featured: false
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
      featured: true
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
      featured: false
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
      featured: false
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
      featured: false
    }
  ];

  const locations = ["Toutes les localisations", "Paris", "Lyon", "Marseille", "Remote"];
  const jobTypes = ["Tous les types", "CDI", "CDD", "Freelance", "Stage"];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !selectedLocation || selectedLocation === "Toutes les localisations" || 
                           job.location.includes(selectedLocation);
    const matchesType = !selectedType || selectedType === "Tous les types" || 
                       job.type === selectedType;
    const matchesCompany = !companyFilter || job.companyId.toString() === companyFilter;
    
    return matchesSearch && matchesLocation && matchesType && matchesCompany;
  });

  return (
    <div className="min-h-screen bg-background">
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
            <Card>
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
                  <div>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {locations.map((location) => (
                        <option key={location} value={location}>
                          {location}
                        </option>
                      ))}
                    </select>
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
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Plus de filtres
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Jobs List */}
            <div className="lg:col-span-2 space-y-6">
              {filteredJobs.map((job) => (
                <Card key={job.id} className={`hover:shadow-lg transition-shadow ${job.featured ? 'ring-2 ring-primary/20' : ''}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                          <Building className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <CardTitle className="text-lg">{job.title}</CardTitle>
                            {job.featured && (
                              <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                                Featured
                              </span>
                            )}
                          </div>
                          <CardDescription className="text-base">
                            {job.company} • {job.location}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="icon">
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Share2 className="h-4 w-4" />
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
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>4.5</span>
                          </div>
                        </div>
                        <Button>
                          Voir l'offre
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Featured Companies */}
              <Card>
                <CardHeader>
                  <CardTitle>Entreprises à la une</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "TechCorp", jobs: 12, rating: 4.8 },
                    { name: "StartupX", jobs: 8, rating: 4.6 },
                    { name: "DesignStudio", jobs: 5, rating: 4.9 }
                  ].map((company, index) => (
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
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">{company.rating}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Job Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle>Alertes emploi</CardTitle>
                  <CardDescription>
                    Recevez des notifications pour les nouveaux emplois correspondant à vos critères
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">
                    Créer une alerte
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
