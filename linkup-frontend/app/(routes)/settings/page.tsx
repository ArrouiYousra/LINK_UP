/**
 * Page Paramètres - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique des paramètres utilisateur
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Mail,
  Lock,
  Eye,
  EyeOff,
  Save,
  Trash2,
  Download,
  Upload,
  Camera,
  Check,
  X,
  AlertTriangle,
  Info
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileData, setProfileData] = useState({
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@email.com",
    phone: "+33 6 12 34 56 78",
    location: "Paris, France",
    bio: "Développeur passionné par l'innovation technologique",
    website: "https://jeandupont.dev",
    linkedin: "https://linkedin.com/in/jeandupont"
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    jobMatches: true,
    messages: true,
    connections: true,
    events: false,
    weeklyDigest: true
  });

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: "public",
    showEmail: false,
    showPhone: false,
    allowMessages: true,
    allowConnections: true,
    showOnlineStatus: true
  });

  const tabs = [
    { id: "profile", label: "Profil", icon: User },
    { id: "security", label: "Sécurité", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Confidentialité", icon: Globe },
    { id: "appearance", label: "Apparence", icon: Palette }
  ];

  const handleProfileSave = () => {
    // TODO: Implémenter la sauvegarde
    alert("Profil mis à jour avec succès !");
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }
    // TODO: Implémenter le changement de mot de passe
    alert("Mot de passe modifié avec succès !");
    setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  const handleNotificationToggle = (key: keyof typeof notificationSettings) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handlePrivacyToggle = (key: keyof typeof privacySettings) => {
    setPrivacySettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleDeleteAccount = () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.")) {
      // TODO: Implémenter la suppression du compte
      alert("Compte supprimé avec succès");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-700/50">
        <Container>
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link href="/dashboard" className="inline-flex items-center text-muted-foreground hover:text-cyan-600 transition-colors">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour au dashboard
                </Link>
                
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 flex items-center justify-center">
                    <Settings className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <Typography variant="h1" className="text-2xl font-bold">
                      Paramètres
                    </Typography>
                    <Typography variant="muted">
                      Gérez vos préférences et votre compte
                    </Typography>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg sticky top-8">
                <CardContent className="p-6">
                  <nav className="space-y-2">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                          activeTab === tab.id
                            ? "bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-700"
                            : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        <tab.icon className="h-4 w-4" />
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Contenu principal */}
            <div className="lg:col-span-3">
              {/* Onglet Profil */}
              {activeTab === "profile" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
                      <CardTitle>Informations personnelles</CardTitle>
          <CardDescription>
                        Gérez vos informations de profil publiques
          </CardDescription>
        </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Photo de profil */}
          <div className="flex items-center space-x-6">
                        <div className="relative">
                          <div className="h-20 w-20 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-700">
                            <img 
                              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                              alt="Photo de profil"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <Button
                            size="icon"
                            className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-cyan-500 hover:bg-cyan-600"
                          >
                            <Camera className="h-4 w-4 text-white" />
                          </Button>
            </div>
                        <div>
                          <Typography variant="h4" className="font-semibold mb-1">
                            Photo de profil
                          </Typography>
                          <Typography variant="muted" className="text-sm mb-3">
                            JPG, PNG ou GIF. Max 2MB.
                          </Typography>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                              Changer
              </Button>
              <Button variant="outline" size="sm">
                <Trash2 className="h-4 w-4 mr-2" />
                Supprimer
              </Button>
            </div>
          </div>
                      </div>

                      {/* Formulaire */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Prénom
                          </label>
              <Input
                value={profileData.firstName}
                            onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
              />
            </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Nom
                          </label>
              <Input
                value={profileData.lastName}
                            onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
              />
            </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Email
                          </label>
            <Input
              type="email"
              value={profileData.email}
                            onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Téléphone
                          </label>
            <Input
              value={profileData.phone}
                            onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
            />
          </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Localisation
                          </label>
            <Input
              value={profileData.location}
                            onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
            />
          </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Site web
                          </label>
            <Input
              value={profileData.website}
                            onChange={(e) => setProfileData(prev => ({ ...prev, website: e.target.value }))}
            />
          </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Bio
                        </label>
                        <textarea
                          value={profileData.bio}
                          onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                          className="w-full h-24 px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          placeholder="Parlez de vous..."
            />
          </div>

                      <div className="flex justify-end">
                        <Button onClick={handleProfileSave} className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                          <Save className="h-4 w-4 mr-2" />
                          Sauvegarder
                        </Button>
          </div>
        </CardContent>
      </Card>
                </motion.div>
              )}

              {/* Onglet Sécurité */}
              {activeTab === "security" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Changer le mot de passe</CardTitle>
          <CardDescription>
            Mettez à jour votre mot de passe pour sécuriser votre compte
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Mot de passe actuel
                        </label>
            <div className="relative">
              <Input
                type={showCurrentPassword ? "text" : "password"}
                value={passwordData.currentPassword}
                            onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
              />
              <button
                type="button"
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              >
                {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Nouveau mot de passe
                        </label>
            <div className="relative">
              <Input
                type={showNewPassword ? "text" : "password"}
                value={passwordData.newPassword}
                            onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
              />
              <button
                type="button"
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Confirmer le nouveau mot de passe
                        </label>
            <div className="relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                value={passwordData.confirmPassword}
                            onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
              />
              <button
                type="button"
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

                      <div className="flex justify-end">
                        <Button onClick={handlePasswordChange} className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700">
                          <Lock className="h-4 w-4 mr-2" />
                          Changer le mot de passe
          </Button>
                      </div>
        </CardContent>
      </Card>

                  <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
                      <CardTitle className="text-red-600">Zone dangereuse</CardTitle>
          <CardDescription>
                        Actions irréversibles pour votre compte
          </CardDescription>
        </CardHeader>
        <CardContent>
                      <div className="flex items-center justify-between p-4 border border-red-200 dark:border-red-800 rounded-lg bg-red-50 dark:bg-red-900/20">
            <div>
                          <Typography variant="h4" className="font-semibold text-red-800 dark:text-red-400 mb-1">
                            Supprimer le compte
              </Typography>
                          <Typography variant="muted" className="text-red-600 dark:text-red-400">
                            Cette action est irréversible. Toutes vos données seront supprimées.
              </Typography>
            </div>
                        <Button 
                          variant="outline" 
                          className="border-red-300 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20"
                          onClick={handleDeleteAccount}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Supprimer
            </Button>
          </div>
        </CardContent>
      </Card>
                </motion.div>
              )}

              {/* Onglet Notifications */}
              {activeTab === "notifications" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
                      <CardTitle>Préférences de notification</CardTitle>
          <CardDescription>
                        Choisissez comment vous souhaitez être notifié
          </CardDescription>
        </CardHeader>
                    <CardContent className="space-y-6">
                      {Object.entries(notificationSettings).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
              <div>
                            <Typography variant="h4" className="font-semibold mb-1">
                              {key === "emailNotifications" && "Notifications par email"}
                              {key === "pushNotifications" && "Notifications push"}
                              {key === "jobMatches" && "Nouvelles offres correspondantes"}
                              {key === "messages" && "Nouveaux messages"}
                              {key === "connections" && "Demandes de connexion"}
                              {key === "events" && "Événements et webinaires"}
                              {key === "weeklyDigest" && "Résumé hebdomadaire"}
                </Typography>
                <Typography variant="muted" className="text-sm">
                              {key === "emailNotifications" && "Recevez des notifications par email"}
                              {key === "pushNotifications" && "Recevez des notifications push dans le navigateur"}
                              {key === "jobMatches" && "Soyez alerté des nouvelles offres qui correspondent à votre profil"}
                              {key === "messages" && "Recevez une notification pour chaque nouveau message"}
                              {key === "connections" && "Soyez notifié des nouvelles demandes de connexion"}
                              {key === "events" && "Recevez des invitations aux événements et webinaires"}
                              {key === "weeklyDigest" && "Recevez un résumé de votre activité hebdomadaire"}
                </Typography>
              </div>
                          <button
                            onClick={() => handleNotificationToggle(key as keyof typeof notificationSettings)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              value ? 'bg-cyan-500' : 'bg-slate-200 dark:bg-slate-700'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                value ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
            </div>
          ))}
        </CardContent>
      </Card>
                </motion.div>
              )}

              {/* Onglet Confidentialité */}
              {activeTab === "privacy" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
                      <CardTitle>Paramètres de confidentialité</CardTitle>
          <CardDescription>
                        Contrôlez qui peut voir vos informations
          </CardDescription>
        </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Visibilité du profil
                        </label>
            <select
              value={privacySettings.profileVisibility}
                          onChange={(e) => setPrivacySettings(prev => ({ ...prev, profileVisibility: e.target.value }))}
                          className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="public">Public</option>
              <option value="connections">Connexions uniquement</option>
              <option value="private">Privé</option>
            </select>
          </div>

                      {Object.entries(privacySettings).slice(1).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
              <div>
                            <Typography variant="h4" className="font-semibold mb-1">
                              {key === "showEmail" && "Afficher l'email"}
                              {key === "showPhone" && "Afficher le téléphone"}
                              {key === "allowMessages" && "Autoriser les messages"}
                              {key === "allowConnections" && "Autoriser les connexions"}
                              {key === "showOnlineStatus" && "Afficher le statut en ligne"}
                </Typography>
                <Typography variant="muted" className="text-sm">
                              {key === "showEmail" && "Permettre aux autres de voir votre adresse email"}
                              {key === "showPhone" && "Permettre aux autres de voir votre numéro de téléphone"}
                              {key === "allowMessages" && "Permettre aux autres de vous envoyer des messages"}
                              {key === "allowConnections" && "Permettre aux autres de vous envoyer des demandes de connexion"}
                              {key === "showOnlineStatus" && "Afficher quand vous êtes en ligne"}
                </Typography>
              </div>
                          <button
                            onClick={() => handlePrivacyToggle(key as keyof typeof privacySettings)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              value ? 'bg-cyan-500' : 'bg-slate-200 dark:bg-slate-700'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                value ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
            </div>
          ))}
        </CardContent>
      </Card>
                </motion.div>
              )}

              {/* Onglet Apparence */}
              {activeTab === "appearance" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
                      <CardTitle>Thème et apparence</CardTitle>
          <CardDescription>
                        Personnalisez l'apparence de votre interface
          </CardDescription>
        </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Thème
                        </label>
          <div className="grid grid-cols-3 gap-4">
            {[
                            { id: "light", label: "Clair", icon: "☀️" },
                            { id: "dark", label: "Sombre", icon: "🌙" },
                            { id: "system", label: "Système", icon: "💻" }
            ].map((theme) => (
              <button
                              key={theme.id}
                              className="flex flex-col items-center space-y-2 p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                              <span className="text-2xl">{theme.icon}</span>
                <span className="text-sm font-medium">{theme.label}</span>
              </button>
            ))}
          </div>
          </div>

            <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Langue
                        </label>
                        <select className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                          <option value="fr">Français</option>
                          <option value="en">English</option>
                          <option value="es">Español</option>
                          <option value="de">Deutsch</option>
                        </select>
        </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Densité d'affichage
                        </label>
                        <div className="grid grid-cols-3 gap-4">
                          {[
                            { id: "compact", label: "Compact" },
                            { id: "normal", label: "Normal" },
                            { id: "comfortable", label: "Confortable" }
                          ].map((density) => (
                    <button
                              key={density.id}
                              className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-sm font-medium"
                            >
                              {density.label}
                    </button>
                  ))}
                        </div>
                      </div>
              </CardContent>
            </Card>
                </motion.div>
              )}
          </div>
          </div>
        </div>
      </Container>
    </div>
  );
}