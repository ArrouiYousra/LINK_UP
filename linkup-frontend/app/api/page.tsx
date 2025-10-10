/**
 * Page API - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la page API
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Liskov Substitution : Composants interchangeables
 * - Dependency Inversion : Dépend des abstractions
 */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Code, Key, BookOpen, Zap, Shield, Globe, Copy, Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { useState } from "react";

export default function APIPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const endpoints = [
    {
      method: "GET",
      path: "/api/v1/companies",
      description: "Récupérer la liste des entreprises",
      parameters: ["page", "limit", "sector", "location"]
    },
    {
      method: "GET",
      path: "/api/v1/jobs",
      description: "Récupérer les offres d'emploi",
      parameters: ["company_id", "location", "remote", "salary_min"]
    },
    {
      method: "POST",
      path: "/api/v1/jobs",
      description: "Créer une nouvelle offre d'emploi",
      parameters: ["title", "description", "company_id", "location"]
    },
    {
      method: "GET",
      path: "/api/v1/candidates",
      description: "Rechercher des candidats",
      parameters: ["skills", "experience", "location", "availability"]
    },
    {
      method: "POST",
      path: "/api/v1/matches",
      description: "Générer des correspondances IA",
      parameters: ["job_id", "candidate_id", "criteria"]
    }
  ];

  const codeExamples = [
    {
      id: "auth",
      title: "Authentification",
      language: "bash",
      code: `curl -X POST https://api.linkup.com/v1/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "votre@email.com",
    "password": "votre_mot_de_passe"
  }'`
    },
    {
      id: "jobs",
      title: "Récupérer les offres",
      language: "javascript",
      code: `const response = await fetch('https://api.linkup.com/v1/jobs', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

const jobs = await response.json();
console.log(jobs);`
    },
    {
      id: "create",
      title: "Créer une offre",
      language: "python",
      code: `import requests

url = "https://api.linkup.com/v1/jobs"
headers = {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
}
data = {
    "title": "Développeur Frontend",
    "description": "Recherche développeur React expérimenté",
    "company_id": "company_123",
    "location": "Paris, France"
}

response = requests.post(url, headers=headers, json=data)
print(response.json())`
    }
  ];

  const features = [
    {
      icon: Zap,
      title: "RESTful API",
      description: "Interface REST complète avec endpoints standardisés et documentation détaillée."
    },
    {
      icon: Shield,
      title: "Sécurité OAuth 2.0",
      description: "Authentification sécurisée avec tokens JWT et gestion des permissions granulaires."
    },
    {
      icon: Globe,
      title: "Rate Limiting",
      description: "Limitation intelligente des requêtes pour garantir la stabilité du service."
    },
    {
      icon: Code,
      title: "SDKs Officiels",
      description: "Bibliothèques client pour JavaScript, Python, PHP et plus encore."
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
              API LinkUp
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-cyan-800 to-slate-900 dark:from-white dark:via-cyan-300 dark:to-white bg-clip-text text-transparent mb-8 leading-tight"
            >
              API pour développeurs
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed"
            >
              Intégrez LinkUp dans vos applications avec notre API REST complète et nos SDKs officiels.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
                <Key className="h-5 w-5 mr-2" />
                Obtenir une clé API
              </Button>
              <Button size="lg" variant="outline" className="border-cyan-200 dark:border-cyan-700 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 font-semibold py-4 px-8 rounded-full">
                <BookOpen className="h-5 w-5 mr-2" />
                Documentation
              </Button>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Pourquoi choisir notre API ?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Une API moderne et robuste conçue pour les développeurs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Endpoints Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Endpoints principaux
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Découvrez les principales fonctionnalités de notre API
            </p>
          </div>

          <div className="space-y-4">
            {endpoints.map((endpoint, index) => (
              <motion.div
                key={`${endpoint.method}-${endpoint.path}`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      endpoint.method === 'GET' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                      {endpoint.method}
                    </span>
                    <code className="text-lg font-mono text-slate-900 dark:text-white">
                      {endpoint.path}
                    </code>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  {endpoint.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {endpoint.parameters.map((param, paramIndex) => (
                    <span key={paramIndex} className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded text-sm">
                      {param}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Code Examples Section */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Exemples de code
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Découvrez comment intégrer notre API dans vos applications
            </p>
          </div>

          <div className="space-y-8">
            {codeExamples.map((example, index) => (
              <motion.div
                key={example.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50 overflow-hidden"
              >
                <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <Code className="h-5 w-5 text-cyan-600" />
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {example.title}
                    </h3>
                    <span className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full text-sm">
                      {example.language}
                    </span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(example.code, example.id)}
                    className="border-cyan-200 dark:border-cyan-700 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/20"
                  >
                    {copiedCode === example.id ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <div className="p-6">
                  <pre className="bg-slate-900 text-slate-100 p-6 rounded-lg overflow-x-auto text-sm leading-relaxed">
                    <code>{example.code}</code>
                  </pre>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* SDKs Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              SDKs officiels
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Utilisez nos bibliothèques client pour intégrer rapidement LinkUp
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "JavaScript", version: "v2.1.0", install: "npm install @linkup/sdk" },
              { name: "Python", version: "v1.8.2", install: "pip install linkup-sdk" },
              { name: "PHP", version: "v1.5.1", install: "composer require linkup/sdk" },
              { name: "Go", version: "v1.2.0", install: "go get github.com/linkup/sdk-go" }
            ].map((sdk, index) => (
              <motion.div
                key={sdk.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Code className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {sdk.name}
                </h3>
                <p className="text-cyan-600 dark:text-cyan-400 font-medium mb-4">
                  {sdk.version}
                </p>
                <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-3 mb-4">
                  <code className="text-sm text-slate-900 dark:text-white">
                    {sdk.install}
                  </code>
                </div>
                <Button size="sm" className="w-full bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white">
                  Documentation
                </Button>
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
              Prêt à commencer ?
            </h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Obtenez votre clé API et commencez à intégrer LinkUp dans vos applications
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-cyan-700 font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
                <Key className="h-5 w-5 mr-2" />
                Obtenir une clé API
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white dark:text-white hover:bg-white hover:text-cyan-700 font-semibold py-4 px-8 rounded-full bg-white/10 backdrop-blur-sm">
                <BookOpen className="h-5 w-5 mr-2" />
                Documentation complète
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
