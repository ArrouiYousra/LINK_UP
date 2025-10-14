/**
 * Page d'inscription Entreprise - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de l'inscription entreprise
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
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, Check, Building2, MapPin, Phone, Users, FileText } from "lucide-react";

export default function RegisterCompanyPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    position: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    companySize: "",
    industry: "",
    website: "",
    acceptTerms: false,
    acceptNewsletter: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Créer l'utilisateur entreprise avec les données du formulaire
    const newUser = {
      id: `user-${Date.now()}`,
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      role: 'company' as const,
      profile_completed: true
    };
    
    // Sauvegarder l'utilisateur dans localStorage (même clé que les candidats)
    localStorage.setItem('user', JSON.stringify(newUser));
    
    // Créer le profil entreprise étendu
    const companyProfile = {
      companyName: formData.companyName,
      email: formData.email,
      firstName: formData.firstName,
      lastName: formData.lastName,
      position: formData.position,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      postalCode: formData.postalCode,
      country: formData.country,
      companySize: formData.companySize,
      industry: formData.industry,
      website: formData.website,
      isCompleted: true
    };
    
    localStorage.setItem('companyProfile', JSON.stringify(companyProfile));
    
    // Redirection directe vers le dashboard entreprise
    window.location.href = '/company-dashboard';
  };

  const isPasswordValid = formData.password.length >= 8;
  const isPasswordMatch = formData.password === formData.confirmPassword && formData.confirmPassword.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-start justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <Container size="sm">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Link href="/register" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour à l'inscription
            </Link>
            <Typography variant="h2" className="mb-2">
              Inscription Entreprise
            </Typography>
            <Typography variant="muted" className="text-center">
              Créez votre compte entreprise et accédez à nos solutions de recrutement intelligentes
            </Typography>
          </div>

          {/* Registration Form */}
          <Card className="shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                Informations de l'entreprise
              </CardTitle>
              <CardDescription>
                Remplissez les informations de votre entreprise et de votre responsable recrutement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Company Information */}
                <div className="space-y-4">
                  <Typography variant="h4" className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-cyan-600" />
                    Informations de l'entreprise
                  </Typography>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Nom de l'entreprise *
                      </label>
                      <Input
                        type="text"
                        placeholder="Nom de votre entreprise"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange("companyName", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Site web
                      </label>
                      <Input
                        type="url"
                        placeholder="https://votre-entreprise.com"
                        value={formData.website}
                        onChange={(e) => handleInputChange("website", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Secteur d'activité *
                      </label>
                      <select
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={formData.industry}
                        onChange={(e) => handleInputChange("industry", e.target.value)}
                        required
                      >
                        <option value="">Sélectionnez un secteur</option>
                        <option value="tech">Technologie & Logiciel</option>
                        <option value="finance">Finance & Assurance</option>
                        <option value="healthcare">Santé & Médical</option>
                        <option value="education">Éducation & Formation</option>
                        <option value="retail">Commerce & E-commerce</option>
                        <option value="manufacturing">Industrie & Production</option>
                        <option value="consulting">Conseil & Services</option>
                        <option value="media">Média & Communication</option>
                        <option value="energy">Énergie & Environnement</option>
                        <option value="transport">Transport & Logistique</option>
                        <option value="real-estate">Immobilier & Construction</option>
                        <option value="hospitality">Hôtellerie & Restauration</option>
                        <option value="other">Autre</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Taille de l'entreprise *
                      </label>
                      <select
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={formData.companySize}
                        onChange={(e) => handleInputChange("companySize", e.target.value)}
                        required
                      >
                        <option value="">Sélectionnez la taille</option>
                        <option value="1-10">1-10 employés (Startup)</option>
                        <option value="11-50">11-50 employés (PME)</option>
                        <option value="51-200">51-200 employés (Entreprise moyenne)</option>
                        <option value="201-500">201-500 employés (Grande entreprise)</option>
                        <option value="501-1000">501-1000 employés (Grand groupe)</option>
                        <option value="1000+">1000+ employés (Multinationale)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Contact Person Information */}
                <div className="space-y-4">
                  <Typography variant="h4" className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <User className="h-5 w-5 text-cyan-600" />
                    Responsable du recrutement
                  </Typography>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Prénom *
                      </label>
                      <Input
                        type="text"
                        placeholder="Votre prénom"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Nom *
                      </label>
                      <Input
                        type="text"
                        placeholder="Votre nom"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Poste/Fonction *
                    </label>
                    <select
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={formData.position}
                      onChange={(e) => handleInputChange("position", e.target.value)}
                      required
                    >
                      <option value="">Sélectionnez votre poste</option>
                      <option value="rh">Responsable RH</option>
                      <option value="recruiter">Recruteur</option>
                      <option value="talent-acquisition">Talent Acquisition</option>
                      <option value="hr-manager">Manager RH</option>
                      <option value="ceo">CEO/Directeur</option>
                      <option value="cto">CTO/Directeur Technique</option>
                      <option value="founder">Fondateur</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Email professionnel *
                      </label>
                      <Input
                        type="email"
                        placeholder="votre.email@entreprise.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Téléphone
                      </label>
                      <Input
                        type="tel"
                        placeholder="+33 1 23 45 67 89"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Address Information */}
                <div className="space-y-4">
                  <Typography variant="h4" className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-cyan-600" />
                    Adresse de l'entreprise
                  </Typography>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Adresse
                    </label>
                    <Input
                      type="text"
                      placeholder="123 Rue de la Paix"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Ville
                      </label>
                      <Input
                        type="text"
                        placeholder="Paris"
                        value={formData.city}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Code postal
                      </label>
                      <Input
                        type="text"
                        placeholder="75001"
                        value={formData.postalCode}
                        onChange={(e) => handleInputChange("postalCode", e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Pays
                      </label>
                      <Input
                        type="text"
                        placeholder="France"
                        value={formData.country}
                        onChange={(e) => handleInputChange("country", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Password Section */}
                <div className="space-y-4">
                  <Typography variant="h4" className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <Lock className="h-5 w-5 text-cyan-600" />
                    Mot de passe
                  </Typography>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Mot de passe *
                      </label>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Minimum 8 caractères"
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {formData.password && !isPasswordValid && (
                        <p className="text-sm text-red-500 mt-1">Le mot de passe doit contenir au moins 8 caractères</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Confirmer le mot de passe *
                      </label>
                      <Input
                        type="password"
                        placeholder="Confirmez votre mot de passe"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        required
                      />
                      {formData.confirmPassword && !isPasswordMatch && (
                        <p className="text-sm text-red-500 mt-1">Les mots de passe ne correspondent pas</p>
                      )}
                    </div>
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
                      className="mt-1 h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300 rounded"
                      required
                    />
                    <label htmlFor="acceptTerms" className="text-sm text-slate-600 dark:text-slate-300">
                      J'accepte les{" "}
                      <Link href="/terms" className="text-cyan-600 hover:underline">
                        conditions d'utilisation
                      </Link>{" "}
                      et la{" "}
                      <Link href="/privacy" className="text-cyan-600 hover:underline">
                        politique de confidentialité
                      </Link>
                    </label>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="acceptNewsletter"
                      checked={formData.acceptNewsletter}
                      onChange={(e) => handleInputChange("acceptNewsletter", e.target.checked)}
                      className="mt-1 h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300 rounded"
                    />
                    <label htmlFor="acceptNewsletter" className="text-sm text-slate-600 dark:text-slate-300">
                      Je souhaite recevoir les actualités et conseils de recrutement par email
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                  disabled={!isPasswordValid || !isPasswordMatch || !formData.acceptTerms}
                >
                  Créer le compte entreprise
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Sign In Link */}
          <div className="text-center mt-6">
            <Typography variant="muted">
              Déjà un compte entreprise ?{" "}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Se connecter
              </Link>
            </Typography>
          </div>
        </div>
      </Container>
    </div>
  );
}
