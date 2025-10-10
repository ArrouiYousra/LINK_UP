/**
 * Page Presse - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la page Presse
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Liskov Substitution : Composants interchangeables
 * - Dependency Inversion : Dépend des abstractions
 */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Download, Calendar, ExternalLink, FileText, Image, Video } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

export default function PressPage() {
  const pressReleases = [
    {
      title: "LinkUp lève 15M€ pour accélérer son expansion européenne",
      date: "15 Janvier 2025",
      summary: "La plateforme de recrutement LinkUp annonce une levée de fonds de 15 millions d'euros pour accélérer son développement sur le marché européen.",
      category: "Financement",
      link: "#"
    },
    {
      title: "LinkUp lance son intelligence artificielle de matching",
      date: "8 Décembre 2024",
      summary: "Nouvelle fonctionnalité révolutionnaire qui utilise l'IA pour créer des connexions parfaites entre talents et entreprises.",
      category: "Innovation",
      link: "#"
    },
    {
      title: "LinkUp s'associe à 50 nouvelles entreprises tech",
      date: "22 Novembre 2024",
      summary: "Expansion du réseau partenaires avec l'arrivée de 50 nouvelles entreprises technologiques sur la plateforme.",
      category: "Partenariat",
      link: "#"
    }
  ];

  const mediaKit = [
    {
      title: "Logo LinkUp - Version principale",
      description: "Logo officiel en haute résolution (PNG, SVG)",
      type: "Image",
      icon: Image,
      download: "#"
    },
    {
      title: "Kit de marque complet",
      description: "Guidelines, couleurs, typographies et exemples d'usage",
      type: "Document",
      icon: FileText,
      download: "#"
    },
    {
      title: "Photos d'équipe",
      description: "Photos haute résolution de l'équipe dirigeante",
      type: "Image",
      icon: Image,
      download: "#"
    },
    {
      title: "Vidéo corporate",
      description: "Vidéo de présentation de l'entreprise (MP4, 4K)",
      type: "Vidéo",
      icon: Video,
      download: "#"
    }
  ];

  const contactInfo = {
    name: "Sarah Martin",
    role: "Responsable Communication",
    email: "press@linkup.com",
    phone: "+33 6 95 49 35 23"
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Header */}
      <div className="border-b bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
        <Container>
          <div className="py-6">
            <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-cyan-600 transition-colors mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour à l'accueil
            </Link>
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="h-48 w-48 flex items-center justify-center">
                <img 
                  src="/assets/reallogo.png" 
                  alt="LinkUp Logo" 
                  className="h-42 w-42 object-contain"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-white via-slate-50/30 to-cyan-50/10 dark:from-slate-900 dark:via-slate-800/30 dark:to-cyan-900/10">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-cyan-200/50 dark:border-cyan-700/50 text-cyan-700 dark:text-cyan-300 px-6 py-3 rounded-full text-sm font-semibold mb-8 shadow-lg"
            >
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
              Centre de presse
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-300 dark:to-white bg-clip-text text-transparent mb-8 leading-tight"
            >
              Ressources presse
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed"
            >
              Toutes les informations et ressources nécessaires pour couvrir LinkUp dans vos publications
            </motion.p>
          </div>
        </Container>
      </section>

      {/* Press Releases Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Communiqués de presse
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Découvrez nos dernières annonces et développements
            </p>
          </div>

          <div className="space-y-8">
            {pressReleases.map((release, index) => (
              <motion.div
                key={release.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-gradient-to-r from-cyan-500 to-teal-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {release.category}
                      </span>
                      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                        <Calendar className="h-4 w-4" />
                        {release.date}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                      {release.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {release.summary}
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="mt-4 lg:mt-0 border-cyan-200 dark:border-cyan-700 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/20"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Lire le communiqué
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Media Kit Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Kit média
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Téléchargez nos ressources visuelles et documents officiels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mediaKit.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <span className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded text-xs font-medium">
                        {item.type}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mb-4">
                      {item.description}
                    </p>
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Télécharger
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <Container>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20 rounded-3xl p-12 border border-cyan-200/50 dark:border-cyan-700/50 text-center"
            >
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Contact presse
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
                Pour toute demande d'interview, information complémentaire ou accès à nos équipes
              </p>
              
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {contactInfo.name}
                </h3>
                <p className="text-cyan-600 dark:text-cyan-400 font-medium mb-4">
                  {contactInfo.role}
                </p>
                <div className="space-y-2">
                  <p className="text-slate-600 dark:text-slate-300">
                    📧 <a href={`mailto:${contactInfo.email}`} className="hover:text-cyan-600 transition-colors">
                      {contactInfo.email}
                    </a>
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    📞 <a href={`tel:${contactInfo.phone}`} className="hover:text-cyan-600 transition-colors">
                      {contactInfo.phone}
                    </a>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
}

