/**
 * Page Conditions d'utilisation - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la page Conditions
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Liskov Substitution : Composants interchangeables
 * - Dependency Inversion : Dépend des abstractions
 */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, FileText, Scale, Users, Shield, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

export default function TermsPage() {
  const sections = [
    {
      title: "Acceptation des conditions",
      icon: CheckCircle,
      content: "En utilisant LinkUp, vous acceptez ces conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services."
    },
    {
      title: "Utilisation autorisée",
      icon: Users,
      content: "Vous vous engagez à utiliser LinkUp de manière légale et éthique, en respectant les droits d'autrui et les lois applicables."
    },
    {
      title: "Propriété intellectuelle",
      icon: Shield,
      content: "Tous les contenus de LinkUp sont protégés par des droits de propriété intellectuelle. Vous ne pouvez pas les copier sans autorisation."
    },
    {
      title: "Limitation de responsabilité",
      icon: AlertTriangle,
      content: "LinkUp ne peut être tenu responsable des dommages indirects résultant de l'utilisation de nos services."
    }
  ];

  const userObligations = [
    {
      title: "Informations exactes",
      description: "Vous devez fournir des informations exactes et à jour lors de la création de votre compte."
    },
    {
      title: "Respect des autres utilisateurs",
      description: "Vous vous engagez à respecter tous les autres utilisateurs de la plateforme."
    },
    {
      title: "Utilisation conforme",
      description: "Vous ne devez pas utiliser LinkUp à des fins illégales ou non autorisées."
    },
    {
      title: "Sécurité du compte",
      description: "Vous êtes responsable de la sécurité de votre compte et de votre mot de passe."
    },
    {
      title: "Contenu approprié",
      description: "Tout contenu que vous publiez doit être approprié et respectueux."
    },
    {
      title: "Respect de la confidentialité",
      description: "Vous ne devez pas partager les informations personnelles d'autres utilisateurs."
    }
  ];

  const prohibitedUses = [
    "Publier du contenu illégal, offensant ou inapproprié",
    "Harceler, menacer ou intimider d'autres utilisateurs",
    "Utiliser des informations d'autrui sans autorisation",
    "Tenter de contourner les mesures de sécurité",
    "Utiliser des robots ou scripts automatisés",
    "Vendre ou transférer votre compte à un tiers",
    "Créer de faux profils ou identités",
    "Violer les droits de propriété intellectuelle"
  ];

  const terminationReasons = [
    {
      reason: "Violation des conditions",
      description: "Non-respect des conditions d'utilisation ou des règles de la communauté"
    },
    {
      reason: "Activité frauduleuse",
      description: "Utilisation frauduleuse ou malveillante de la plateforme"
    },
    {
      reason: "Demande de l'utilisateur",
      description: "Fermeture de compte à la demande de l'utilisateur"
    },
    {
      reason: "Inactivité prolongée",
      description: "Compte inactif pendant plus de 24 mois"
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
              Conditions d'utilisation
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-300 dark:to-white bg-clip-text text-transparent mb-8 leading-tight"
            >
              Conditions d'utilisation
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed"
            >
              Ces conditions régissent votre utilisation de LinkUp et définissent les droits et obligations de toutes les parties.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm text-slate-500 dark:text-slate-400"
            >
              Dernière mise à jour : 20 Janvier 2025
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Overview Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Aperçu des conditions
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Les points essentiels de nos conditions d'utilisation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <section.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {section.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* User Obligations Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Vos obligations
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              En utilisant LinkUp, vous vous engagez à respecter ces obligations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {userObligations.map((obligation, index) => (
              <motion.div
                key={obligation.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-xl flex items-center justify-center mb-6">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {obligation.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {obligation.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Prohibited Uses Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Utilisations interdites
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Ces activités sont strictement interdites sur LinkUp
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {prohibitedUses.map((use, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600 dark:text-slate-300">{use}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Termination Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Suspension et résiliation
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Les conditions dans lesquelles votre compte peut être suspendu ou fermé
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {terminationReasons.map((reason, index) => (
              <motion.div
                key={reason.reason}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-xl flex items-center justify-center mb-6">
                  <AlertTriangle className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {reason.reason}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Legal Information Section */}
      <section className="py-24">
        <Container>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-12 shadow-lg border border-slate-200/50 dark:border-slate-700/50"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Scale className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                  Informations légales
                </h2>
              </div>

              <div className="space-y-6 text-slate-600 dark:text-slate-300">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Droit applicable
                  </h3>
                  <p>
                    Ces conditions sont régies par le droit français. Tout litige sera soumis à la compétence exclusive des tribunaux français.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Modification des conditions
                  </h3>
                  <p>
                    LinkUp se réserve le droit de modifier ces conditions à tout moment. Les modifications prendront effet dès leur publication sur la plateforme.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Contact
                  </h3>
                  <p>
                    Pour toute question concernant ces conditions d'utilisation, vous pouvez nous contacter à l'adresse : legal@linkup.com
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Divisibilité
                  </h3>
                  <p>
                    Si une disposition de ces conditions est jugée invalide, les autres dispositions resteront en vigueur.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-600 via-teal-700 to-cyan-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <Container className="relative z-10">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Questions sur nos conditions ?
            </h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Notre équipe juridique est à votre disposition pour toute clarification
            </p>
            <Button size="lg" className="bg-white hover:bg-slate-100 text-cyan-700 font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
              <FileText className="h-5 w-5 mr-2" />
              Contacter l'équipe juridique
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}

