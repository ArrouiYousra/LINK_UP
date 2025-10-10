/**
 * Page Cookies - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la page Cookies
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Liskov Substitution : Composants interchangeables
 * - Dependency Inversion : Dépend des abstractions
 */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Cookie, Settings, Shield, Eye, Database, ToggleLeft, ToggleRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { useState } from "react";

export default function CookiesPage() {
  const [cookiePreferences, setCookiePreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false
  });

  const cookieTypes = [
    {
      name: "Cookies nécessaires",
      description: "Ces cookies sont essentiels au fonctionnement de la plateforme et ne peuvent pas être désactivés.",
      examples: ["Authentification", "Sécurité", "Fonctionnalités de base"],
      icon: Shield,
      required: true,
      key: "necessary"
    },
    {
      name: "Cookies analytiques",
      description: "Ces cookies nous aident à comprendre comment vous utilisez notre site pour l'améliorer.",
      examples: ["Google Analytics", "Statistiques d'usage", "Performance"],
      icon: Eye,
      required: false,
      key: "analytics"
    },
    {
      name: "Cookies marketing",
      description: "Ces cookies sont utilisés pour vous proposer des publicités personnalisées.",
      examples: ["Publicités ciblées", "Réseaux sociaux", "Partenaires publicitaires"],
      icon: Database,
      required: false,
      key: "marketing"
    },
    {
      name: "Cookies de préférences",
      description: "Ces cookies mémorisent vos choix pour personnaliser votre expérience.",
      examples: ["Langue", "Thème", "Paramètres d'affichage"],
      icon: Settings,
      required: false,
      key: "preferences"
    }
  ];

  const cookieDetails = [
    {
      name: "_linkup_session",
      purpose: "Maintient votre session de connexion",
      duration: "Session",
      type: "Nécessaire"
    },
    {
      name: "_linkup_csrf",
      purpose: "Protection contre les attaques CSRF",
      duration: "Session",
      type: "Nécessaire"
    },
    {
      name: "_ga",
      purpose: "Distinguer les utilisateurs uniques",
      duration: "2 ans",
      type: "Analytique"
    },
    {
      name: "_gid",
      purpose: "Distinguer les utilisateurs uniques",
      duration: "24 heures",
      type: "Analytique"
    },
    {
      name: "linkup_preferences",
      purpose: "Mémoriser vos préférences d'affichage",
      duration: "1 an",
      type: "Préférences"
    },
    {
      name: "marketing_consent",
      purpose: "Mémoriser votre consentement marketing",
      duration: "1 an",
      type: "Marketing"
    }
  ];

  const handleToggleCookie = (key: string) => {
    if (key === "necessary") return; // Cannot disable necessary cookies
    
    setCookiePreferences(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev]
    }));
  };

  const savePreferences = () => {
    // Here you would typically save the preferences to localStorage or send to your backend
    console.log("Cookie preferences saved:", cookiePreferences);
    // Show success message or redirect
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
              Politique des cookies
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-300 dark:to-white bg-clip-text text-transparent mb-8 leading-tight"
            >
              Gestion des cookies
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed"
            >
              Découvrez comment nous utilisons les cookies et gérez vos préférences pour une expérience personnalisée.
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

      {/* Cookie Types Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Types de cookies utilisés
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Nous utilisons différents types de cookies pour améliorer votre expérience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cookieTypes.map((cookieType, index) => (
              <motion.div
                key={cookieType.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-xl flex items-center justify-center">
                      <cookieType.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {cookieType.name}
                      </h3>
                      {cookieType.required && (
                        <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-1 rounded-full">
                          Requis
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {cookieType.required ? (
                      <div className="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleToggleCookie(cookieType.key)}
                        className="w-12 h-6 rounded-full transition-colors duration-200 flex items-center px-1"
                        style={{
                          backgroundColor: cookiePreferences[cookieType.key as keyof typeof cookiePreferences] ? '#10b981' : '#e5e7eb'
                        }}
                      >
                        <div className="w-4 h-4 bg-white rounded-full transition-transform duration-200"
                             style={{
                               transform: cookiePreferences[cookieType.key as keyof typeof cookiePreferences] ? 'translateX(24px)' : 'translateX(0)'
                             }}></div>
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                  {cookieType.description}
                </p>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Exemples :</h4>
                  <ul className="space-y-1">
                    {cookieType.examples.map((example, exampleIndex) => (
                      <li key={exampleIndex} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-sm">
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

      {/* Cookie Details Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Détails des cookies
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Liste détaillée des cookies utilisés sur notre plateforme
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
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Nom</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Finalité</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Durée</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                    {cookieDetails.map((cookie, index) => (
                      <motion.tr
                        key={cookie.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-mono text-slate-900 dark:text-white">
                          {cookie.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                          {cookie.purpose}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                          {cookie.duration}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            cookie.type === 'Nécessaire' 
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                              : cookie.type === 'Analytique'
                              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                              : cookie.type === 'Préférences'
                              ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
                              : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
                          }`}>
                            {cookie.type}
                          </span>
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

      {/* Cookie Management Section */}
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
                <Cookie className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Gérez vos préférences
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Vous pouvez modifier vos préférences de cookies à tout moment. 
                Notez que désactiver certains cookies peut affecter le fonctionnement de certaines fonctionnalités.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={savePreferences}
                  className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white font-semibold py-3 px-8 rounded-full"
                >
                  Sauvegarder mes préférences
                </Button>
                <Button 
                  variant="outline"
                  className="border-cyan-200 dark:border-cyan-700 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 font-semibold py-3 px-8 rounded-full"
                >
                  Accepter tous les cookies
                </Button>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Browser Settings Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Paramètres de votre navigateur
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Vous pouvez également gérer les cookies directement dans votre navigateur
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                browser: "Chrome",
                steps: [
                  "Cliquez sur le menu Chrome",
                  "Sélectionnez 'Paramètres'",
                  "Cliquez sur 'Confidentialité et sécurité'",
                  "Choisissez 'Cookies et autres données de site'"
                ]
              },
              {
                browser: "Firefox",
                steps: [
                  "Cliquez sur le menu Firefox",
                  "Sélectionnez 'Options'",
                  "Cliquez sur 'Vie privée et sécurité'",
                  "Dans la section 'Cookies et données de sites'"
                ]
              },
              {
                browser: "Safari",
                steps: [
                  "Cliquez sur le menu Safari",
                  "Sélectionnez 'Préférences'",
                  "Cliquez sur l'onglet 'Confidentialité'",
                  "Gérez les cookies et données de sites web"
                ]
              }
            ].map((browser, index) => (
              <motion.div
                key={browser.browser}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50"
              >
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                  {browser.browser}
                </h3>
                <ol className="space-y-3">
                  {browser.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                      <span className="w-6 h-6 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                        {stepIndex + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

