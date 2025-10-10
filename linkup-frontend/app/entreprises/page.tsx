/**
 * Page Entreprises - Présentation de toutes les entreprises de la plateforme
 * Cartes professionnelles pour chaque entreprise
 */

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  MapPin, 
  Users, 
  Building2, 
  ArrowLeft,
  Filter,
  Star,
  ExternalLink,
  Paperclip
} from "lucide-react";
import Link from "next/link";

export default function EntreprisesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Données complètes des entreprises
  const companies = [
    // TECH
    {
      id: "google",
      name: "Google",
      sector: "Technologie / Internet",
      category: "Tech",
      locations: "Paris, Dublin, Zurich",
      employees: "> 20000 salariés",
      offers: 127,
      logo: "/assets/google.svg",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Leader mondial de la technologie et des services internet.",
      rating: 4.8,
      reviews: 2847
    },
    {
      id: "microsoft",
      name: "Microsoft",
      sector: "Technologie / Logiciel",
      category: "Tech",
      locations: "Paris, Dublin, Amsterdam",
      employees: "> 20000 salariés",
      offers: 89,
      logo: "/assets/microsoft.svg",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Pionnier des solutions logicielles et cloud computing.",
      rating: 4.7,
      reviews: 1923
    },
    {
      id: "apple",
      name: "Apple",
      sector: "Technologie / Hardware",
      category: "Tech",
      locations: "Paris, Londres, Munich",
      employees: "> 20000 salariés",
      offers: 156,
      logo: "/assets/apple.svg",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Innovation technologique et design premium.",
      rating: 4.9,
      reviews: 3456
    },
    {
      id: "meta",
      name: "Meta",
      sector: "Technologie / Réseaux sociaux",
      category: "Tech",
      locations: "Paris, Londres, Dublin",
      employees: "> 20000 salariés",
      offers: 203,
      logo: "/assets/meta.svg",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Pionnier des technologies immersives et du métaverse.",
      rating: 4.6,
      reviews: 1876
    },
    {
      id: "nvidia",
      name: "NVIDIA",
      sector: "Technologie / GPU",
      category: "Tech",
      locations: "Paris, Munich, Zurich",
      employees: "5000-20000 salariés",
      offers: 78,
      logo: "/assets/nvidia.svg",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Leader mondial des processeurs graphiques et de l'IA.",
      rating: 4.8,
      reviews: 1234
    },
    {
      id: "openai",
      name: "OpenAI",
      sector: "Technologie / Intelligence Artificielle",
      category: "Tech",
      locations: "Paris, Londres, San Francisco",
      employees: "1000-5000 salariés",
      offers: 45,
      logo: "/assets/openai-wordmark.svg",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Pionnier de l'intelligence artificielle générative.",
      rating: 4.9,
      reviews: 892
    },
    {
      id: "atos",
      name: "Atos",
      sector: "Technologie / Services IT",
      category: "Tech",
      locations: "Paris, Lyon, Toulouse",
      employees: "> 20000 salariés",
      offers: 234,
      logo: "/assets/atos-origin-2011-logo.svg",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Leader européen des services numériques et cybersécurité.",
      rating: 4.5,
      reviews: 1567
    },
    {
      id: "thales",
      name: "Thales",
      sector: "Technologie / Défense",
      category: "Tech",
      locations: "Paris, Toulouse, Cannes",
      employees: "> 20000 salariés",
      offers: 189,
      logo: "/assets/thales-3.svg",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Expert en technologies de défense et cybersécurité.",
      rating: 4.7,
      reviews: 2134
    },

    // FINANCE
    {
      id: "bnp-paribas",
      name: "BNP Paribas",
      sector: "Finance / Banque",
      category: "Finance",
      locations: "Paris, Londres, Francfort",
      employees: "> 20000 salariés",
      offers: 312,
      logo: "/assets/bnp-paribas-1.svg",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Première banque européenne, leader des services financiers.",
      rating: 4.4,
      reviews: 3456
    },
    {
      id: "paypal",
      name: "PayPal",
      sector: "Finance / Fintech",
      category: "Finance",
      locations: "Paris, Dublin, Luxembourg",
      employees: "5000-20000 salariés",
      offers: 67,
      logo: "/assets/paypal-3.svg",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Pionnier des paiements en ligne et solutions financières digitales.",
      rating: 4.6,
      reviews: 1876
    },
    {
      id: "stripe",
      name: "Stripe",
      sector: "Finance / Fintech",
      category: "Finance",
      locations: "Paris, Dublin, Amsterdam",
      employees: "1000-5000 salariés",
      offers: 34,
      logo: "/assets/stripe-3.svg",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Plateforme de paiement pour les entreprises en ligne.",
      rating: 4.8,
      reviews: 1234
    },

    // LUXE
    {
      id: "chanel",
      name: "Chanel",
      sector: "Luxe / Mode",
      category: "Luxe",
      locations: "Paris, Londres, Milan",
      employees: "5000-20000 salariés",
      offers: 89,
      logo: "/assets/chanel-2.svg",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Maison de luxe française, icône de l'élégance et du raffinement.",
      rating: 4.7,
      reviews: 892
    },
    {
      id: "versace",
      name: "Versace",
      sector: "Luxe / Mode",
      category: "Luxe",
      locations: "Milan, Paris, Londres",
      employees: "1000-5000 salariés",
      offers: 45,
      logo: "/assets/versace.svg",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Maison de mode italienne, symbole du luxe méditerranéen.",
      rating: 4.6,
      reviews: 567
    },

    // CONSTRUCTION
    {
      id: "vinci",
      name: "Vinci",
      sector: "Construction / BTP",
      category: "Construction",
      locations: "Paris, Lyon, Marseille",
      employees: "> 20000 salariés",
      offers: 456,
      logo: "/assets/vinci-unternehmen-logo.svg",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Leader mondial de la construction et des concessions.",
      rating: 4.5,
      reviews: 2345
    },

    // MÉDIA
    {
      id: "spotify",
      name: "Spotify",
      sector: "Média / Streaming",
      category: "Média",
      locations: "Paris, Stockholm, Londres",
      employees: "5000-20000 salariés",
      offers: 78,
      logo: "/assets/spotify-2.svg",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Plateforme de streaming musical leader mondial.",
      rating: 4.7,
      reviews: 1876
    },

    // SPORT
    {
      id: "adidas",
      name: "Adidas",
      sector: "Sport / Équipement",
      category: "Sport",
      locations: "Paris, Amsterdam, Herzogenaurach",
      employees: "> 20000 salariés",
      offers: 123,
      logo: "/assets/adidas-13.svg",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Leader mondial de l'équipement sportif et de la mode.",
      rating: 4.6,
      reviews: 3456
    },

    // RESTAURATION
    {
      id: "burger-king",
      name: "Burger King",
      sector: "Restauration / Fast-food",
      category: "Restauration",
      locations: "Paris, Lyon, Marseille",
      employees: "5000-20000 salariés",
      offers: 234,
      logo: "/assets/burger-king-4.svg",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Chaîne de restauration rapide internationale.",
      rating: 4.3,
      reviews: 1234
    },

    // LUXE (entreprises supplémentaires)
    {
      id: "dior",
      name: "Dior",
      sector: "Luxe / Mode",
      category: "Luxe",
      locations: "Paris, Milan, New York",
      employees: "5000-20000 salariés",
      offers: 67,
      logo: "/assets/dior.svg",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Maison de couture française, symbole du luxe et de l'élégance.",
      rating: 4.8,
      reviews: 1456
    },
    {
      id: "louis-vuitton",
      name: "Louis Vuitton",
      sector: "Luxe / Maroquinerie",
      category: "Luxe",
      locations: "Paris, Londres, Tokyo",
      employees: "> 20000 salariés",
      offers: 89,
      logo: "/assets/louis-vuitton-1.svg",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Maison de luxe française, leader mondial de la maroquinerie.",
      rating: 4.7,
      reviews: 2134
    },
    {
      id: "nespresso",
      name: "Nespresso",
      sector: "Luxe / Café",
      category: "Luxe",
      locations: "Lausanne, Paris, Londres",
      employees: "5000-20000 salariés",
      offers: 45,
      logo: "/assets/nespresso-1.svg",
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Leader mondial du café en capsules premium.",
      rating: 4.5,
      reviews: 1876
    },
    {
      id: "nike",
      name: "Nike",
      sector: "Sport / Équipement",
      category: "Sport",
      locations: "Paris, Amsterdam, Portland",
      employees: "> 20000 salariés",
      offers: 156,
      logo: "/assets/nike-4-2.svg",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Leader mondial de l'équipement sportif et de la mode.",
      rating: 4.6,
      reviews: 4567
    }
  ];

  const categories = ["Toutes", "Tech", "Finance", "Luxe", "Construction", "Média", "Sport", "Restauration"];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.sector.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Toutes" || company.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination
  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCompanies = filteredCompanies.slice(startIndex, endIndex);

  // Reset page when filters change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (search: string) => {
    setSearchTerm(search);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
      {/* Header avec navigation */}
      <div className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-700/50">
        <Container>
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-3 group">
              <Button variant="ghost" size="sm" className="group-hover:bg-slate-100 dark:group-hover:bg-slate-800">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour à l'accueil
              </Button>
            </Link>
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                Nos Entreprises Partenaires
              </h1>
            </div>
          </div>
        </Container>
      </div>

      <Container>
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="py-16"
        >
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Découvrez nos{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-cyan-600 bg-clip-text text-transparent">
                entreprises partenaires
              </span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Plus de <span className="font-semibold text-cyan-600 dark:text-cyan-400">22 entreprises</span> de renom vous attendent. 
              Trouvez votre prochain défi professionnel parmi les leaders de leur secteur.
            </p>
          </div>

          {/* Barre de recherche et filtres */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Rechercher une entreprise..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 h-12 text-lg border-slate-300 dark:border-slate-700 focus:border-cyan-500 focus:ring-cyan-500/20"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => handleCategoryChange(category)}
                    className={`whitespace-nowrap ${
                      selectedCategory === category
                        ? "bg-cyan-600 hover:bg-cyan-700 text-white"
                        : "border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-2xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 text-center"
            >
              <div className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">
                22+
              </div>
              <div className="text-slate-600 dark:text-slate-300">Entreprises</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 text-center"
            >
              <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">
                2559+
              </div>
              <div className="text-slate-600 dark:text-slate-300">Offres d'emploi</div>
            </motion.div>
          </div>
        </motion.section>

        {/* Grille des entreprises */}
        <section className="pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
              >
                {/* Image de bannière */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={company.image} 
                    alt={company.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Logo de l'entreprise superposé */}
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-md">
                      <img 
                        src={company.logo} 
                        alt={`${company.name} logo`}
                        className="w-8 h-8 object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const fallback = target.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = 'flex';
                        }}
                      />
                      <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center text-slate-600 font-bold text-sm" style={{display: 'none'}}>
                        {company.name.charAt(0)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contenu de la carte */}
                <div className="p-6">
                  {/* Nom de l'entreprise */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    {company.name}
                  </h3>
                  
                  {/* Informations détaillées */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Paperclip className="w-4 h-4" />
                      <span className="text-sm">{company.sector}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{company.locations.split(',')[0]}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{company.employees}</span>
                    </div>
                  </div>

                  {/* Nombre d'offres */}
                  <div className="mb-4">
                    <span className="text-slate-900 dark:text-white font-medium">
                      {company.offers} {company.offers === 1 ? 'offre' : 'offres'}
                    </span>
                  </div>
                  
                  {/* Bouton Consulter les offres */}
                  <Link href="/login">
                    <Button 
                      variant="outline" 
                      className="w-full border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 font-medium"
                    >
                      Se connecter pour voir les offres
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-12">
              <Button
                variant="outline"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="border-slate-300 dark:border-slate-700"
              >
                Précédent
              </Button>
              
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 ${
                      currentPage === page
                        ? "bg-cyan-600 hover:bg-cyan-700 text-white"
                        : "border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {page}
                  </Button>
                ))}
              </div>
              
              <Button
                variant="outline"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="border-slate-300 dark:border-slate-700"
              >
                Suivant
              </Button>
            </div>
          )}

          {/* Message si aucun résultat */}
          {filteredCompanies.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Aucune entreprise trouvée
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Essayez de modifier vos critères de recherche ou de sélectionner une autre catégorie.
              </p>
              <Button 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("Toutes");
                  setCurrentPage(1);
                }}
                className="bg-cyan-600 hover:bg-cyan-700 text-white"
              >
                Réinitialiser les filtres
              </Button>
            </motion.div>
          )}
        </section>
      </Container>
    </div>
  );
}
