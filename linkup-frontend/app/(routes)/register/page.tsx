/**
 * Page d'inscription LinkUp - Version Simplifiée
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de l'inscription
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, Check, Building2 } from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Créer l'utilisateur avec les données du formulaire
    const newUser = {
      id_user: `user-${Date.now()}`,
      firstname: formData.firstname,
      lastname: formData.lastname,
      email: formData.email,
      role: 'user' as const,
      created_at: new Date().toISOString(),
      birth_date: undefined,
      phone: undefined
    };
    
    // Sauvegarder l'utilisateur dans localStorage
    localStorage.setItem('user', JSON.stringify(newUser));
    
    // Créer le profil de base avec les données d'inscription
    const baseProfile = {
      firstName: formData.firstname,
      lastName: formData.lastname,
      email: formData.email,
      // Les autres champs restent vides pour la complétion
    };
    
    localStorage.setItem('postulantProfile', JSON.stringify(baseProfile));
    
    toast({
      title: "Inscription réussie",
      description: "Votre compte a été créé avec succès. Redirection en cours...",
      duration: 3000,
    });
    
    // Redirection vers le dashboard
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 2000);
  };

  const isPasswordValid = formData.password.length >= 8;
  const isPasswordMatch = formData.password === formData.confirmPassword && formData.confirmPassword.length > 0;

  return (
    <div className="min-h-screen bg-background flex items-start justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <Container size="sm">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour à l'accueil
            </Link>
            <Typography variant="h2" className="mb-2">
              Créer un compte
            </Typography>
            <Typography variant="muted">
              Rejoignez LinkUp et découvrez de nouvelles opportunités
            </Typography>
          </div>

          {/* Registration Form */}
          <Card className="shadow-xl border border-border bg-card">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl font-bold text-foreground">
                Inscription rapide
              </CardTitle>
              <CardDescription>
                Quelques informations pour commencer votre aventure
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nom et Prénom */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstname" className="text-sm font-medium text-foreground">
                      Prénom *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="firstname"
                        type="text"
                        placeholder="Jean"
                        value={formData.firstname}
                        onChange={(e) => handleInputChange("firstname", e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastname" className="text-sm font-medium text-foreground">
                      Nom *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="lastname"
                        type="text"
                        placeholder="Dupont"
                        value={formData.lastname}
                        onChange={(e) => handleInputChange("lastname", e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Adresse e-mail *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="jean.dupont@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Password Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-medium text-foreground">
                      Mot de passe *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Minimum 8 caractères"
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                        className="pl-10 pr-10"
                        required
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {formData.password && !isPasswordValid && (
                      <p className="text-sm text-red-500">Le mot de passe doit contenir au moins 8 caractères</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                      Confirmer le mot de passe *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirmez votre mot de passe"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        className="pl-10 pr-10"
                        required
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {formData.confirmPassword && !isPasswordMatch && (
                      <p className="text-sm text-red-500">Les mots de passe ne correspondent pas</p>
                    )}
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="acceptTerms"
                      checked={formData.acceptTerms}
                      onChange={(e) => handleInputChange("acceptTerms", e.target.checked)}
                      className="mt-1 h-4 w-4 text-primary focus:ring-primary border-border rounded"
                      required
                    />
                    <label htmlFor="acceptTerms" className="text-sm text-muted-foreground">
                      J'accepte les{" "}
                      <Link href="/terms" className="text-primary hover:underline">
                        conditions d'utilisation
                      </Link>{" "}
                      et la{" "}
                      <Link href="/privacy" className="text-primary hover:underline">
                        politique de confidentialité
                      </Link>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-teal-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                  disabled={!isPasswordValid || !isPasswordMatch || !formData.acceptTerms}
                >
                  Créer mon compte
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Business Registration Option */}
          <div className="mt-8">
            <div className="text-center mb-6">
              <Typography variant="h3" className="text-lg font-semibold mb-2">
                Vous êtes une entreprise ?
              </Typography>
              <Typography variant="muted" className="text-sm">
                Accédez à nos solutions dédiées pour optimiser votre recrutement
              </Typography>
            </div>
            
            <div className="flex justify-center">
              {/* Entreprise Button - Updated */}
              <Link href="/register-company">
                <Button 
                  variant="outline" 
                  className="w-full max-w-sm h-auto p-6 flex flex-col items-center space-y-3 hover:bg-primary/5 border-border hover:border-primary/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-600 to-cyan-700 rounded-xl flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-foreground mb-1">
                      Entreprise
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Solutions de recrutement pour les entreprises
                    </div>
                  </div>
                </Button>
              </Link>
            </div>
          </div>

          {/* Sign In Link */}
          <div className="text-center mt-6">
            <Typography variant="muted">
              Déjà un compte ?{" "}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Se connecter
              </Link>
            </Typography>
          </div>
        </div>
      </Container>
      <Toaster />
    </div>
  );
}