/**
 * Page RGPD - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la page RGPD
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Liskov Substitution : Composants interchangeables
 * - Dependency Inversion : Dépend des abstractions
 */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Shield, FileText, UserCheck, Database, Lock, Eye, Download, Trash2, Edit3 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

export default function GDPRPage() {
  const principles = [
    {
      title: "Légalité",
      description: "Nous traitons vos données uniquement sur des bases légales claires et transparentes.",
      icon: Shield
    },
    {
      title: "Loyauté et transparence",
      description: "Nous vous informons clairement de l'utilisation de vos données personnelles.",
      icon: Eye
    },
    {
      title: "Minimisation",
      description: "Nous collectons uniquement les données strictement nécessaires à nos services.",
      icon: Database
    },
    {
      title: "Exactitude",
      description: "Nous nous efforçons de maintenir vos données à jour et exactes.",
      icon: Edit3
    },
    {
      title: "Limitation de conservation",
      description: "Nous ne conservons vos données que le temps nécessaire à leur finalité.",
      icon: Lock
    },
    {
      title: "Intégrité et confidentialité",
      description: "Nous protégeons vos données contre tout accès non autorisé ou perte.",
      icon: UserCheck
    }
  ];

  const rights = [
    {
      title: "Droit d'accès",
      description: "Vous pouvez demander quelles données personnelles nous détenons sur vous.",
      icon: Eye,
      action: "Demander l'accès"
    },
    {
      title: "Droit de rectification",
      description: "Vous pouvez corriger ou mettre à jour vos données personnelles.",
      icon: Edit3,
      action: "Modifier mes données"
    },
    {
      title: "Droit à l'effacement",
      description: "Vous pouvez demander la suppression de vos données personnelles.",
      icon: Trash2,
      action: "Supprimer mes données"
    },
    {
      title: "Droit à la portabilité",
      description: "Vous pouvez récupérer vos données dans un format structuré.",
      icon: Download,
      action: "Exporter mes données"
    },
    {
      title: "Droit d'opposition",
      description: "Vous pouvez vous opposer au traitement de vos données.",
      icon: UserCheck,
      action: "M'opposer au traitement"
    },
    {
      title: "Droit de limitation",
      description: "Vous pouvez demander la limitation du traitement de vos données.",
      icon: Lock,
      action: "Limiter le traitement"
    }
  ];

  const legalBases = [
    {
      basis: "Consentement",
      description: "Vous avez donné votre consentement explicite au traitement de vos données.",
      examples: ["Newsletter", "Cookies marketing", "Communications commerciales"]
    },
    {
      basis: "Exécution du contrat",
      description: "Le traitement est nécessaire à l'exécution d'un contrat avec vous.",
      examples: ["Création de compte", "Matching de candidats", "Services de recrutement"]
    },
    {
      basis: "Intérêt légitime",
      description: "Nous avons un intérêt légitime à traiter vos données.",
      examples: ["Amélioration des services", "Sécurité de la plateforme", "Analytics"]
    },
    {
      basis: "Obligation légale",
      description: "Le traitement est requis par la loi.",
      examples: ["Conservation des données", "Obligations comptables", "Demandes des autorités"]
    }
  ];

  const dataRetention = [
    {
      category: "Données de compte",
      duration: "3 ans après la dernière activité",
      reason: "Gestion de votre compte et historique des interactions"
    },
    {
      category: "Données de candidature",
      duration: "2 ans après la candidature",
      reason: "Suivi des candidatures et statistiques"
    },
    {
      category: "Données de communication",
      duration: "1 an après la dernière communication",
      reason: "Support client et historique des échanges"
    },
    {
      category: "Données analytiques",
      duration: "26 mois",
      reason: "Amélioration des services et analytics"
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
              Conformité RGPD
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-300 dark:to-white bg-clip-text text-transparent mb-8 leading-tight"
            >
              Conformité RGPD
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed"
            >
              LinkUp respecte scrupuleusement le Règlement Général sur la Protection des Données (RGPD) et s'engage à protéger vos droits fondamentaux.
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

      {/* Principles Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Principes fondamentaux du RGPD
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Les 6 principes qui guident notre traitement de vos données personnelles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <principle.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {principle.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Legal Bases Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Bases légales du traitement
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Nous traitons vos données uniquement sur des bases légales claires et transparentes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {legalBases.map((basis, index) => (
              <motion.div
                key={basis.basis}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50"
              >
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  {basis.basis}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  {basis.description}
                </p>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Exemples d'utilisation :</h4>
                  <ul className="space-y-2">
                    {basis.examples.map((example, exampleIndex) => (
                      <li key={exampleIndex} className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                        <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full flex-shrink-0"></div>
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Rights Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Vos droits RGPD
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Vous disposez de droits complets sur vos données personnelles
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
                  <right.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {right.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  {right.description}
                </p>
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white">
                  {right.action}
                </Button>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Data Retention Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Durées de conservation
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Nous ne conservons vos données que le temps nécessaire à leur finalité
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-200/50 dark:border-slate-700/50"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 dark:bg-slate-700">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Type de données</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Durée de conservation</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Justification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                    {dataRetention.map((item, index) => (
                      <motion.tr
                        key={item.category}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">
                          {item.category}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                          {item.duration}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                          {item.reason}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* DPO Contact Section */}
      <section className="py-24">
        <Container>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-12 shadow-lg border border-slate-200/50 dark:border-slate-700/50 text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <FileText className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Délégué à la Protection des Données (DPO)
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Notre DPO est votre interlocuteur privilégié pour toute question concernant la protection de vos données personnelles et l'exercice de vos droits RGPD.
              </p>
              <div className="bg-slate-50 dark:bg-slate-700 rounded-2xl p-8 mb-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Contact du DPO
                </h3>
                <div className="space-y-2 text-slate-600 dark:text-slate-300">
                  <p><strong>Email :</strong> dpo@linkup.com</p>
                  <p><strong>Délai de réponse :</strong> 72h maximum</p>
                  <p><strong>Langues :</strong> Français, Anglais</p>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white font-semibold py-3 px-8 rounded-full">
                Contacter le DPO
              </Button>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Authority Contact Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-600 via-teal-700 to-cyan-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <Container className="relative z-10">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Autorité de contrôle
            </h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Commission Nationale de l'Informatique et des Libertés (CNIL)
              </h3>
              <div className="space-y-2 text-cyan-100">
                <p><strong>Site web :</strong> www.cnil.fr</p>
                <p><strong>Formulaire de plainte :</strong> Disponible sur le site de la CNIL</p>
                <p><strong>Adresse :</strong> 3 Place de Fontenoy - TSA 80715 - 75334 PARIS CEDEX 07</p>
              </div>
            </div>
            <Button size="lg" className="bg-white hover:bg-slate-100 text-cyan-700 font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
              <Shield className="h-5 w-5 mr-2" />
              Accéder au site de la CNIL
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}

