/**
 * Page Confidentialité - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la page Confidentialité
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Liskov Substitution : Composants interchangeables
 * - Dependency Inversion : Dépend des abstractions
 */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck, FileText, Mail } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

export default function PrivacyPage() {
  const sections = [
    {
      title: "Collecte des données",
      icon: Database,
      content: "Nous collectons uniquement les données nécessaires au bon fonctionnement de nos services et à l'amélioration de votre expérience utilisateur."
    },
    {
      title: "Utilisation des données",
      icon: Eye,
      content: "Vos données sont utilisées pour personnaliser votre expérience, améliorer nos services et vous proposer des opportunités pertinentes."
    },
    {
      title: "Protection des données",
      icon: Shield,
      content: "Nous mettons en place des mesures de sécurité strictes pour protéger vos données contre tout accès non autorisé ou toute divulgation."
    },
    {
      title: "Vos droits",
      icon: UserCheck,
      content: "Vous disposez de droits complets sur vos données : accès, rectification, suppression et portabilité conformément au RGPD."
    }
  ];

  const dataTypes = [
    {
      category: "Données d'identification",
      examples: ["Nom, prénom", "Adresse email", "Numéro de téléphone", "Photo de profil"],
      purpose: "Création et gestion de votre compte"
    },
    {
      category: "Données professionnelles",
      examples: ["CV, compétences", "Expérience professionnelle", "Formation", "Préférences d'emploi"],
      purpose: "Matching avec les offres d'emploi"
    },
    {
      category: "Données d'usage",
      examples: ["Pages visitées", "Recherches effectuées", "Candidatures", "Interactions avec la plateforme"],
      purpose: "Amélioration de l'expérience utilisateur"
    },
    {
      category: "Données techniques",
      examples: ["Adresse IP", "Type de navigateur", "Système d'exploitation", "Cookies"],
      purpose: "Fonctionnement technique et sécurité"
    }
  ];

  const rights = [
    {
      title: "Droit d'accès",
      description: "Vous pouvez demander à tout moment quelles données personnelles nous détenons sur vous."
    },
    {
      title: "Droit de rectification",
      description: "Vous pouvez corriger ou mettre à jour vos données personnelles à tout moment."
    },
    {
      title: "Droit à l'effacement",
      description: "Vous pouvez demander la suppression de vos données personnelles dans certaines circonstances."
    },
    {
      title: "Droit à la portabilité",
      description: "Vous pouvez récupérer vos données dans un format structuré et lisible par machine."
    },
    {
      title: "Droit d'opposition",
      description: "Vous pouvez vous opposer au traitement de vos données pour des raisons légitimes."
    },
    {
      title: "Droit de limitation",
      description: "Vous pouvez demander la limitation du traitement de vos données dans certaines situations."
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
              Politique de confidentialité
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-300 dark:to-white bg-clip-text text-transparent mb-8 leading-tight"
            >
              Protection de vos données
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed"
            >
              Chez LinkUp, nous nous engageons à protéger votre vie privée et à traiter vos données personnelles avec le plus grand respect et transparence.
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
              Notre engagement
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Transparence, sécurité et respect de vos droits fondamentaux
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

      {/* Data Collection Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Quelles données collectons-nous ?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Nous collectons uniquement les données nécessaires à nos services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dataTypes.map((dataType, index) => (
              <motion.div
                key={dataType.category}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50"
              >
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  {dataType.category}
                </h3>
                <p className="text-cyan-600 dark:text-cyan-400 font-medium mb-4">
                  {dataType.purpose}
                </p>
                <ul className="space-y-2">
                  {dataType.examples.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                      <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full flex-shrink-0"></div>
                      {example}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Your Rights Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Vos droits
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Conformément au RGPD, vous disposez de droits complets sur vos données personnelles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rights.map((right, index) => (
              <motion.div
                key={right.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-xl flex items-center justify-center mb-6">
                  <UserCheck className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {right.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {right.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Security Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-12 shadow-lg border border-slate-200/50 dark:border-slate-700/50 text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <Lock className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Sécurité de vos données
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Nous mettons en place des mesures de sécurité de niveau bancaire pour protéger vos données :
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-cyan-500" />
                    <span className="text-slate-900 dark:text-white">Chiffrement SSL/TLS</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Database className="h-5 w-5 text-cyan-500" />
                    <span className="text-slate-900 dark:text-white">Sauvegarde sécurisée</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Eye className="h-5 w-5 text-cyan-500" />
                    <span className="text-slate-900 dark:text-white">Surveillance 24/7</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <UserCheck className="h-5 w-5 text-cyan-500" />
                    <span className="text-slate-900 dark:text-white">Accès restreint</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-cyan-500" />
                    <span className="text-slate-900 dark:text-white">Audit régulier</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Lock className="h-5 w-5 text-cyan-500" />
                    <span className="text-slate-900 dark:text-white">Conformité RGPD</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Questions sur vos données ?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              Notre DPO est à votre disposition pour toute question concernant la protection de vos données
            </p>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50">
              <div className="flex items-center justify-center gap-4 mb-6">
                <Mail className="h-6 w-6 text-cyan-600" />
                <span className="text-lg font-medium text-slate-900 dark:text-white">
                  dpo@linkup.com
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Réponse garantie sous 72h pour toute demande concernant vos données personnelles
              </p>
              <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white">
                Contacter le DPO
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

