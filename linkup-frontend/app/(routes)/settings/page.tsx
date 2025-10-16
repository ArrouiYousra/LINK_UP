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
import { BackButton } from "@/components/ui/back-button";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { 
  Settings, 
  User, 
  Shield, 
  Palette, 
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
  const { toast } = useToast();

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



  const tabs = [
    { id: "profile", label: "Profil", icon: User },
    { id: "security", label: "Sécurité", icon: Shield },
    { id: "appearance", label: "Apparence", icon: Palette }
  ];

  const handleProfileSave = () => {
    // TODO: Implémenter la sauvegarde
    toast({
      title: "Profil mis à jour",
      description: "Vos informations de profil ont été sauvegardées avec succès",
      variant: "default",
      duration: 3000,
    });
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: "Erreur de validation",
        description: "Les mots de passe ne correspondent pas",
        variant: "destructive",
        duration: 4000,
      });
      return;
    }
    // TODO: Implémenter le changement de mot de passe
    toast({
      title: "Mot de passe modifié",
      description: "Votre mot de passe a été modifié avec succès",
      variant: "default",
      duration: 3000,
    });
    setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };



  const handleDeleteAccount = () => {
    // Confirmation de suppression du compte
    if (true) {
      // TODO: Implémenter la suppression du compte
      toast({
        title: "Compte supprimé",
        description: "Votre compte a été supprimé avec succès",
        variant: "default",
        duration: 3000,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <Container>
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <BackButton fallbackPath="/dashboard" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors" />
                
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center">
                    <Settings className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <Typography variant="h1" className="text-2xl font-bold text-foreground">
                      Paramètres
                    </Typography>
                    <Typography variant="muted" className="text-muted-foreground">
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
              <Card className="bg-card backdrop-blur-sm border border-border shadow-lg sticky top-8">
                <CardContent className="p-6">
                  <nav className="space-y-2">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                          activeTab === tab.id
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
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
                  <Card className="bg-card backdrop-blur-sm border border-border shadow-lg">
        <CardHeader>
                      <CardTitle className="text-foreground">Informations personnelles</CardTitle>
          <CardDescription className="text-muted-foreground">
                        Gérez vos informations de profil publiques
          </CardDescription>
        </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Photo de profil */}
          <div className="flex items-center space-x-6">
                        <div className="relative">
                          <div className="h-20 w-20 rounded-full overflow-hidden bg-muted">
                            <img 
                              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                              alt="Photo de profil"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <Button
                            size="icon"
                            className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-primary hover:bg-primary/90"
                          >
                            <Camera className="h-4 w-4 text-primary-foreground" />
                          </Button>
            </div>
                        <div>
                          <Typography variant="h4" className="font-semibold mb-1 text-foreground">
                            Photo de profil
                          </Typography>
                          <Typography variant="muted" className="text-sm mb-3 text-muted-foreground">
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
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Prénom
                          </label>
              <Input
                value={profileData.firstName}
                            onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
              />
            </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Nom
                          </label>
              <Input
                value={profileData.lastName}
                            onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
              />
            </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Email
                          </label>
            <Input
              type="email"
              value={profileData.email}
                            onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Téléphone
                          </label>
            <Input
              value={profileData.phone}
                            onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
            />
          </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Localisation
                          </label>
            <Input
              value={profileData.location}
                            onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
            />
          </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Site web
                          </label>
            <Input
              value={profileData.website}
                            onChange={(e) => setProfileData(prev => ({ ...prev, website: e.target.value }))}
            />
          </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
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
                        <Button onClick={handleProfileSave} className="bg-primary hover:bg-primary/90">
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
                  <Card className="bg-card backdrop-blur-sm border border-border shadow-lg">
        <CardHeader>
          <CardTitle className="text-foreground">Changer le mot de passe</CardTitle>
          <CardDescription className="text-muted-foreground">
            Mettez à jour votre mot de passe pour sécuriser votre compte
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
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
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              >
                {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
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
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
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
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

                      <div className="flex justify-end">
                        <Button onClick={handlePasswordChange} className="bg-primary hover:bg-primary/90">
                          <Lock className="h-4 w-4 mr-2" />
                          Changer le mot de passe
          </Button>
                      </div>
        </CardContent>
      </Card>

                  <Card className="bg-card backdrop-blur-sm border border-border shadow-lg">
        <CardHeader>
                      <CardTitle className="text-destructive">Zone dangereuse</CardTitle>
          <CardDescription className="text-muted-foreground">
                        Actions irréversibles pour votre compte
          </CardDescription>
        </CardHeader>
        <CardContent>
                      <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg bg-destructive/5">
            <div>
                          <Typography variant="h4" className="font-semibold text-destructive mb-1">
                            Supprimer le compte
              </Typography>
                          <Typography variant="muted" className="text-destructive/80">
                            Cette action est irréversible. Toutes vos données seront supprimées.
              </Typography>
            </div>
                        <Button 
                          variant="outline" 
                          className="border-destructive/20 text-destructive hover:bg-destructive/10"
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



              {/* Onglet Apparence */}
              {activeTab === "appearance" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <Card className="bg-card backdrop-blur-sm border border-border shadow-lg">
        <CardHeader>
                      <CardTitle className="text-foreground">Thème et apparence</CardTitle>
          <CardDescription className="text-muted-foreground">
                        Personnalisez l'apparence de votre interface
          </CardDescription>
        </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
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
                              className="flex flex-col items-center space-y-2 p-4 border border-border rounded-lg hover:bg-muted transition-colors"
              >
                              <span className="text-2xl">{theme.icon}</span>
                <span className="text-sm font-medium text-foreground">{theme.label}</span>
              </button>
            ))}
          </div>
          </div>

            <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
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
                        <label className="block text-sm font-medium text-foreground mb-2">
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
                              className="p-3 border border-border rounded-lg hover:bg-muted transition-colors text-sm font-medium text-foreground"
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
      <Toaster />
    </div>
  );
}