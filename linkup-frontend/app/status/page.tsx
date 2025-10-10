/**
 * Page Statut - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la page Statut
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Liskov Substitution : Composants interchangeables
 * - Dependency Inversion : Dépend des abstractions
 */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CheckCircle, AlertCircle, XCircle, Clock, Activity, Server, Database, Globe } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

export default function StatusPage() {
  const services = [
    {
      name: "API LinkUp",
      status: "operational",
      description: "Service principal de l'API",
      uptime: "99.9%",
      responseTime: "45ms"
    },
    {
      name: "Base de données",
      status: "operational",
      description: "Stockage et gestion des données",
      uptime: "99.95%",
      responseTime: "12ms"
    },
    {
      name: "Service d'authentification",
      status: "operational",
      description: "Gestion des connexions et sécurité",
      uptime: "99.8%",
      responseTime: "23ms"
    },
    {
      name: "Service de matching",
      status: "operational",
      description: "Algorithme de correspondance IA",
      uptime: "99.7%",
      responseTime: "156ms"
    },
    {
      name: "Notifications",
      status: "operational",
      description: "Système d'envoi d'emails et SMS",
      uptime: "99.6%",
      responseTime: "89ms"
    },
    {
      name: "CDN & Assets",
      status: "operational",
      description: "Distribution de contenu et fichiers",
      uptime: "99.9%",
      responseTime: "34ms"
    }
  ];

  const incidents = [
    {
      title: "Maintenance programmée - API",
      status: "resolved",
      date: "15 Janvier 2025",
      duration: "2h",
      description: "Mise à jour de sécurité et amélioration des performances de l'API principale."
    },
    {
      title: "Problème de connectivité - Base de données",
      status: "resolved",
      date: "8 Janvier 2025",
      duration: "45min",
      description: "Interruption temporaire de la connectivité avec notre base de données principale."
    },
    {
      title: "Latence élevée - Service de matching",
      status: "monitoring",
      date: "3 Janvier 2025",
      duration: "En cours",
      description: "Surveillance active des performances du service de matching IA."
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "degraded":
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case "outage":
        return <XCircle className="h-5 w-5 text-red-500" />;
      case "maintenance":
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <Activity className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "text-green-600 dark:text-green-400";
      case "degraded":
        return "text-yellow-600 dark:text-yellow-400";
      case "outage":
        return "text-red-600 dark:text-red-400";
      case "maintenance":
        return "text-blue-600 dark:text-blue-400";
      default:
        return "text-gray-600 dark:text-gray-400";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "operational":
        return "Opérationnel";
      case "degraded":
        return "Dégradé";
      case "outage":
        return "Indisponible";
      case "maintenance":
        return "Maintenance";
      case "resolved":
        return "Résolu";
      case "monitoring":
        return "Surveillance";
      default:
        return "Inconnu";
    }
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
              Statut des services
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-300 dark:to-white bg-clip-text text-transparent mb-8 leading-tight"
            >
              Tous les systèmes opérationnels
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed"
            >
              Surveillez en temps réel l'état de tous nos services et infrastructures
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center justify-center gap-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">99.8%</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Uptime global</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">67ms</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Temps de réponse moyen</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">0</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Incidents actifs</div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Services Status Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              État des services
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Surveillance en temps réel de tous nos composants système
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(service.status)}
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {service.name}
                    </h3>
                  </div>
                  <span className={`text-sm font-medium ${getStatusColor(service.status)}`}>
                    {getStatusText(service.status)}
                  </span>
                </div>

                <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm">
                  {service.description}
                </p>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Uptime (30j)</span>
                    <span className="font-medium text-slate-900 dark:text-white">{service.uptime}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Temps de réponse</span>
                    <span className="font-medium text-slate-900 dark:text-white">{service.responseTime}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Recent Incidents Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Incidents récents
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Historique des interruptions de service et maintenances
            </p>
          </div>

          <div className="space-y-6">
            {incidents.map((incident, index) => (
              <motion.div
                key={incident.title}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(incident.status)}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {incident.title}
                    </h3>
                  </div>
                  <span className={`text-sm font-medium ${getStatusColor(incident.status)}`}>
                    {getStatusText(incident.status)}
                  </span>
                </div>

                <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                  {incident.description}
                </p>

                <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {incident.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    Durée: {incident.duration}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* System Information Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Informations système
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Détails techniques sur notre infrastructure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Server className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Infrastructure
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Serveurs haute disponibilité avec redondance géographique et sauvegarde automatique.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Database className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Base de données
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                PostgreSQL avec réplication en temps réel et chiffrement des données sensibles.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                CDN & Performance
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Réseau de distribution mondial pour une latence optimale et une disponibilité maximale.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Subscribe Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-600 via-teal-700 to-cyan-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <Container className="relative z-10">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Restez informé
            </h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Recevez des notifications en cas d'incident ou de maintenance programmée
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-6 py-4 rounded-full border-0 bg-white/10 backdrop-blur-sm text-white placeholder-cyan-200 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <Button size="lg" className="bg-white hover:bg-slate-100 text-cyan-700 font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
                S'abonner
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

