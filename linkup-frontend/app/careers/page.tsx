/**
 * Page Carrières - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la page Carrières
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Liskov Substitution : Composants interchangeables
 * - Dependency Inversion : Dépend des abstractions
 */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock, Users, Heart, Zap, Globe } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

export default function CareersPage() {
  const jobOpenings = [
    {
      title: "Développeur Frontend Senior",
      department: "Engineering",
      location: "Toulouse, France",
      type: "CDI",
      description: "Rejoignez notre équipe pour construire l'interface utilisateur de la prochaine génération de plateformes de recrutement.",
      requirements: ["React", "TypeScript", "Next.js", "5+ ans d'expérience"],
      benefits: ["Télétravail flexible", "Équipement haut de gamme", "Formation continue"]
    },
    {
      title: "Product Manager",
      department: "Product",
      location: "Paris, France",
      type: "CDI",
      description: "Dirigez la stratégie produit et travaillez avec nos équipes pour créer des expériences utilisateur exceptionnelles.",
      requirements: ["3+ ans en Product Management", "Expérience B2B", "Analytics", "Agile"],
      benefits: ["Participation aux bénéfices", "Congés illimités", "Budget formation"]
    },
    {
      title: "UX/UI Designer",
      department: "Design",
      location: "Remote",
      type: "CDI",
      description: "Créez des interfaces intuitives et engageantes qui transforment l'expérience de recrutement.",
      requirements: ["Figma", "Design System", "User Research", "Prototyping"],
      benefits: ["Travail 100% remote", "Budget design", "Conférences UX"]
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Bien-être",
      description: "Assurance santé premium, mutuelle, et programmes de bien-être mental"
    },
    {
      icon: Zap,
      title: "Croissance",
      description: "Budget formation, conférences, et mentorat pour votre développement"
    },
    {
      icon: Globe,
      title: "Flexibilité",
      description: "Télétravail, horaires flexibles, et congés illimités"
    },
    {
      icon: Users,
      title: "Équipe",
      description: "Environnement collaboratif avec des talents passionnés"
    }
  ];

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
              Rejoignez notre équipe
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-300 dark:to-white bg-clip-text text-transparent mb-8 leading-tight"
            >
              Construisez l'avenir du recrutement
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed"
            >
              Rejoignez une équipe passionnée qui révolutionne la façon dont les talents et les entreprises se connectent.
            </motion.p>
          </div>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Pourquoi rejoindre LinkUp ?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Nous offrons un environnement de travail exceptionnel où vous pouvez grandir et avoir un impact réel
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Job Openings Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Offres d'emploi
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Découvrez les opportunités qui vous attendent chez LinkUp
            </p>
          </div>

          <div className="space-y-8">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        {job.department}
                      </div>
                    </div>
                  </div>
                  <Button className="mt-4 lg:mt-0 bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white">
                    Postuler
                  </Button>
                </div>

                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  {job.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Compétences requises</h4>
                    <ul className="space-y-2">
                      {job.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                          <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Avantages</h4>
                    <ul className="space-y-2">
                      {job.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                          <div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-600 via-teal-700 to-cyan-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <Container className="relative z-10">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Vous ne trouvez pas votre poste idéal ?
            </h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Envoyez-nous votre candidature spontanée et rejoignez notre talent pool
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-cyan-700 font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
                Candidature spontanée
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white dark:text-white hover:bg-white hover:text-cyan-700 font-semibold py-4 px-8 rounded-full bg-white/10 backdrop-blur-sm">
                Nous suivre
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

