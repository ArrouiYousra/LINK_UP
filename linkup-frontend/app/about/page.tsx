/**
 * Page À propos - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la page À propos
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 * - Liskov Substitution : Composants interchangeables
 * - Dependency Inversion : Dépend des abstractions
 */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Users, Target, Award, Heart } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur-md">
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
      <section className="py-24 bg-gradient-to-br from-background via-muted/30 to-primary/10">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 bg-primary/10 backdrop-blur-sm border border-primary/20 text-primary px-6 py-3 rounded-full text-sm font-semibold mb-8 shadow-lg"
            >
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
              À propos de LinkUp
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent mb-8 leading-tight"
            >
              Connecter les talents aux opportunités
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-muted-foreground mb-12 leading-relaxed"
            >
              LinkUp révolutionne le recrutement en créant des connexions authentiques entre les talents et les entreprises qui partagent leurs valeurs.
            </motion.p>
          </div>
        </Container>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Chez LinkUp, nous croyons que chaque talent mérite de trouver sa place idéale. 
                Notre mission est de transformer le recrutement en créant des connexions 
                authentiques et durables.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nous utilisons la technologie pour humaniser le processus de recrutement, 
                en mettant l'accent sur la compatibilité culturelle et les valeurs partagées.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20">
                <Users className="h-8 w-8 text-cyan-600 mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">50k+</h3>
                <p className="text-muted-foreground">Talents connectés</p>
              </div>
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/20">
                <Target className="h-8 w-8 text-teal-600 mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">500+</h3>
                <p className="text-muted-foreground">Entreprises partenaires</p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20">
                <Award className="h-8 w-8 text-cyan-600 mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">95%</h3>
                <p className="text-muted-foreground">Taux de satisfaction</p>
              </div>
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/20">
                <Heart className="h-8 w-8 text-teal-600 mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">24h</h3>
                <p className="text-muted-foreground">Temps de réponse moyen</p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-br from-muted/30 via-background to-primary/5">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Nos Valeurs
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Les principes qui guident notre action et façonnent notre culture d'entreprise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Authenticité",
                description: "Nous privilégions la transparence et l'authenticité dans toutes nos interactions, créant un environnement de confiance mutuelle.",
                color: "from-cyan-500 to-cyan-600"
              },
              {
                title: "Innovation",
                description: "Nous repoussons les limites du recrutement traditionnel en utilisant les dernières technologies pour améliorer l'expérience.",
                color: "from-teal-500 to-teal-600"
              },
              {
                title: "Impact",
                description: "Chaque connexion que nous créons a un impact positif sur la vie des talents et le succès des entreprises.",
                color: "from-cyan-500 to-teal-600"
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center mb-6`}>
                  <div className="w-6 h-6 bg-white rounded-lg"></div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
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
              Rejoignez l'aventure LinkUp
            </h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Découvrez comment nous transformons le recrutement et créez des connexions qui comptent
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white hover:bg-slate-100 text-cyan-700 font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
                Découvrir nos offres
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold py-4 px-8 rounded-full bg-primary/10 backdrop-blur-sm">
                Nous contacter
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

