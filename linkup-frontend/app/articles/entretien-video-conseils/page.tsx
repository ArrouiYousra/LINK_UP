/**
 * Page Article - 10 conseils pour réussir votre entretien vidéo
 * Page complète et bien structurée avec tous les conseils
 */

"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { 
  Video, 
  Wifi, 
  Lightbulb, 
  Clock, 
  CheckCircle, 
  Eye, 
  Mic, 
  Camera, 
  Users, 
  MessageSquare,
  ArrowLeft,
  Share2,
  Bookmark,
  Star
} from "lucide-react";
import Link from "next/link";

export default function EntretienVideoConseilsPage() {
  const conseils = [
    {
      numero: "01",
      titre: "Testez votre équipement à l'avance",
      description: "Vérifiez votre caméra, micro et connexion internet au moins 30 minutes avant l'entretien.",
      details: [
        "Testez la qualité audio et vidéo",
        "Vérifiez que votre connexion est stable",
        "Préparez un plan B (téléphone, autre appareil)",
        "Fermez les applications inutiles pour optimiser les performances"
      ],
      icon: Video,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      numero: "02", 
      titre: "Choisissez un environnement professionnel",
      description: "Optez pour un espace calme, bien éclairé et avec un arrière-plan neutre.",
      details: [
        "Évitez les arrière-plans encombrés ou personnels",
        "Utilisez un éclairage naturel ou des lampes LED",
        "Assurez-vous que l'espace est silencieux",
        "Préparez un fond virtuel si nécessaire"
      ],
      icon: Eye,
      color: "from-teal-500 to-teal-600"
    },
    {
      numero: "03",
      titre: "Positionnez-vous correctement",
      description: "Placez votre caméra à hauteur des yeux et maintenez une distance appropriée.",
      details: [
        "La caméra doit être à hauteur de vos yeux",
        "Gardez une distance de 50-70 cm de l'écran",
        "Centrez-vous dans le cadre",
        "Évitez les angles de vue trop bas ou trop hauts"
      ],
      icon: Camera,
      color: "from-teal-500 to-teal-600"
    },
    {
      numero: "04",
      titre: "Habillez-vous professionnellement",
      description: "Portez une tenue appropriée comme pour un entretien en présentiel.",
      details: [
        "Privilégiez les couleurs sobres et professionnelles",
        "Évitez les motifs trop voyants ou les couleurs vives",
        "Testez votre tenue devant la caméra",
        "Préparez votre tenue la veille"
      ],
      icon: Users,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      numero: "05",
      titre: "Préparez vos documents",
      description: "Ayez à portée de main votre CV, la description du poste et vos questions.",
      details: [
        "Ouvrez votre CV sur un autre écran ou en papier",
        "Relisez la description du poste",
        "Préparez vos questions pour l'employeur",
        "Ayez un stylo et du papier pour prendre des notes"
      ],
      icon: MessageSquare,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      numero: "06",
      titre: "Arrivez en avance",
      description: "Connectez-vous 5-10 minutes avant l'heure prévue pour éviter tout stress.",
      details: [
        "Testez une dernière fois votre connexion",
        "Vérifiez que tout fonctionne correctement",
        "Préparez-vous mentalement",
        "Évitez les dernières minutes de stress"
      ],
      icon: Clock,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      numero: "07",
      titre: "Maintenez le contact visuel",
      description: "Regardez la caméra, pas l'écran, pour créer une connexion naturelle.",
      details: [
        "Regardez directement la caméra quand vous parlez",
        "Évitez de regarder votre propre image",
        "Souriez et montrez votre personnalité",
        "Utilisez des gestes naturels mais mesurés"
      ],
      icon: Eye,
      color: "from-teal-500 to-teal-600"
    },
    {
      numero: "08",
      titre: "Parlez clairement et lentement",
      description: "Articulez bien vos mots et prenez votre temps pour être compris.",
      details: [
        "Parlez plus lentement que d'habitude",
        "Articulez chaque mot clairement",
        "Faites des pauses naturelles",
        "Vérifiez que vous êtes bien entendu"
      ],
      icon: Mic,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      numero: "09",
      titre: "Gérez les interruptions",
      description: "Préparez-vous à gérer les imprévus avec professionnalisme.",
      details: [
        "Informez votre entourage de l'entretien",
        "Fermez la porte et mettez votre téléphone en silencieux",
        "Si une interruption survient, excusez-vous poliment",
        "Ayez un plan de secours en cas de problème technique"
      ],
      icon: Wifi,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      numero: "10",
      titre: "Soyez authentique et confiant",
      description: "Restez vous-même tout en montrant votre professionnalisme.",
      details: [
        "Soyez naturel et authentique",
        "Montrez votre enthousiasme pour le poste",
        "Posez des questions pertinentes",
        "Terminez par remercier et confirmer les prochaines étapes"
      ],
      icon: CheckCircle,
      color: "from-cyan-500 to-cyan-600"
    }
  ];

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
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Partager
              </Button>
              <Button variant="ghost" size="sm">
                <Bookmark className="w-4 h-4 mr-2" />
                Sauvegarder
              </Button>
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
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Video className="w-4 h-4" />
              <span>Guide Complet</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              10 conseils pour réussir votre{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-cyan-600 bg-clip-text text-transparent">
                entretien vidéo
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              Découvrez les meilleures pratiques pour briller lors de vos entretiens à distance et impressionner vos recruteurs. Un guide complet pour maximiser vos chances de succès.
            </p>

            {/* Auteur et métadonnées */}
            <div className="flex items-center justify-center gap-8 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl font-bold">M</span>
                </div>
                <div className="text-left">
                  <div className="text-lg font-bold text-slate-900 dark:text-white">Marie Dubois</div>
                  <div className="text-slate-500 dark:text-slate-400">Career Coach • Expert RH</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-600 dark:text-slate-300">5 min de lecture</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-cyan-500" />
                  <span className="text-slate-600 dark:text-slate-300">4.8/5 (127 avis)</span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Introduction */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="py-12"
        >
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Pourquoi ces conseils sont-ils essentiels ?
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                Les entretiens vidéo sont devenus la norme dans le processus de recrutement moderne. 
                Contrairement aux entretiens en présentiel, ils présentent des défis techniques et 
                comportementaux spécifiques qu'il faut maîtriser pour réussir.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Ces 10 conseils vous permettront de vous démarquer et de montrer votre professionnalisme, 
                même à distance. Chaque point a été testé et validé par des experts RH et des candidats 
                qui ont réussi leurs entretiens vidéo.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Liste des conseils */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-16">
              Les 10 conseils essentiels
            </h2>
            
            <div className="space-y-12">
              {conseils.map((conseil, index) => (
                <motion.div
                  key={conseil.numero}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="relative">
                    {/* Effet de profondeur */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${conseil.color} rounded-3xl blur-xl opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
                    
                    <div className="relative bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/50 dark:border-slate-700/50 shadow-xl group-hover:shadow-2xl transition-all duration-500">
                      <div className="flex items-start gap-6">
                        {/* Numéro et icône */}
                        <div className="flex-shrink-0">
                          <div className={`w-20 h-20 bg-gradient-to-r ${conseil.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <conseil.icon className="w-10 h-10 text-white" />
                          </div>
                          <div className="text-center mt-3">
                            <span className="text-2xl font-bold text-slate-900 dark:text-white">{conseil.numero}</span>
                          </div>
                        </div>
                        
                        {/* Contenu */}
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                            {conseil.titre}
                          </h3>
                          <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                            {conseil.description}
                          </p>
                          
                          {/* Détails */}
                          <div className="space-y-3">
                            {conseil.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex items-start gap-3">
                                <div className={`w-2 h-2 bg-gradient-to-r ${conseil.color} rounded-full mt-2 flex-shrink-0`}></div>
                                <p className="text-slate-600 dark:text-slate-300">{detail}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Conclusion et CTA */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="py-16"
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-cyan-600 to-cyan-600 rounded-3xl p-12 text-white shadow-2xl">
              <h2 className="text-3xl font-bold mb-6">
                Prêt à réussir votre prochain entretien vidéo ?
              </h2>
              <p className="text-xl text-cyan-100 mb-8 leading-relaxed">
                Mettez ces conseils en pratique et maximisez vos chances de décrocher le poste de vos rêves. 
                La préparation est la clé du succès !
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/jobs">
                  <Button size="lg" className="bg-white text-cyan-600 hover:bg-cyan-50 font-bold py-4 px-8 rounded-2xl shadow-lg transition-all duration-300 transform hover:scale-105">
                    Voir les offres d'emploi
                  </Button>
                </Link>
                <Link href="/">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-bold py-4 px-8 rounded-2xl">
                    Retour à l'accueil
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.section>
      </Container>
    </div>
  );
}
