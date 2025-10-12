/**
 * Page de Complétion du Profil - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la complétion du profil
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { BackButton } from "@/components/ui/back-button";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { useProfileCompletion } from "@/hooks/use-profile-completion";
import { 
  User, 
  MapPin, 
  Briefcase, 
  Link as LinkIcon, 
  Camera, 
  Upload,
  Plus,
  X,
  Check,
  Target,
  Star,
  Globe,
  FileText
} from "lucide-react";

function CompleteProfileContent() {
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const { toast } = useToast();
  const { profileData, updateProfile, completion } = useProfileCompletion();

  // Gérer le paramètre step depuis l'URL
  useEffect(() => {
    const stepParam = searchParams.get('step');
    if (stepParam) {
      const step = parseInt(stepParam);
      if (step >= 1 && step <= 4) {
        setCurrentStep(step);
      }
    }
  }, [searchParams]);

  // Pré-remplir le formulaire avec les données existantes
  useEffect(() => {
    if (profileData && Object.keys(profileData).length > 0) {
      setFormData(prev => ({
        ...prev,
        first_name: profileData.firstName || '',
        last_name: profileData.lastName || '',
        email: profileData.email || '',
        phone: profileData.phone || '',
        location: profileData.location || '',
        bio: profileData.bio || '',
        title: profileData.title || '',
        profile_picture: profileData.profile_picture || '',
        banner_picture: profileData.banner_picture || '',
        skills: profileData.skills || [],
        experience: profileData.experience || [],
        education: profileData.education || [],
        website: profileData.website || '',
        linkedin: profileData.linkedin || '',
        github: profileData.github || '',
        availability: profileData.availability || false
      }));
    }
  }, [profileData]);

  // Charger les compétences existantes si l'utilisateur revient sur l'étape 2
  useEffect(() => {
    const savedSkills = localStorage.getItem('userSkills');
    if (savedSkills && currentStep === 2) {
      const skillsArray = JSON.parse(savedSkills);
      setFormData(prev => ({
        ...prev,
        skills: skillsArray
      }));
    }
  }, [currentStep]);
  const [formData, setFormData] = useState({
    profile_picture: "",
    banner_picture: "",
    bio: "",
    description: "",
    skills: [] as string[],
    location: "",
    job_title: "",
    experience_level: "" as "Junior" | "Intermédiaire" | "Senior" | "",
    portfolio_link: "",
    linkedin_link: "",
    availability: true
  });

  const [newSkill, setNewSkill] = useState("");

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mettre à jour le profil avec les nouvelles données
    updateProfile(formData);
    
    toast({
      title: "Profil sauvegardé",
      description: "Vos informations ont été mises à jour avec succès.",
      duration: 3000,
    });
    
    // Si c'est la dernière étape, rediriger vers le dashboard
    if (currentStep === steps.length) {
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 2000);
    } else {
      // Passer à l'étape suivante
      setCurrentStep(currentStep + 1);
    }
  };

  const steps = [
    { id: 1, title: "Photo & Bio", description: "Ajoutez votre photo et une courte bio" },
    { id: 2, title: "Compétences", description: "Listez vos compétences principales" },
    { id: 3, title: "Expérience", description: "Définissez votre niveau et spécialité" },
    { id: 4, title: "Contact", description: "Ajoutez vos liens et localisation" }
  ];

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.bio.length > 0;
      case 2:
        return formData.skills.length > 0;
      case 3:
        return formData.job_title.length > 0 && formData.experience_level.length > 0;
      case 4:
        return formData.location.length > 0;
      default:
        return false;
    }
  };

  const getCompletionPercentage = () => {
    const totalFields = 8;
    const completedFields = [
      formData.bio,
      formData.skills.length > 0,
      formData.job_title,
      formData.experience_level,
      formData.location,
      formData.portfolio_link,
      formData.linkedin_link,
      formData.description
    ].filter(Boolean).length;
    
    return Math.round((completedFields / totalFields) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
      {/* Header */}
      <div className="bg-background/80 backdrop-blur-md border-b border-border">
        <Container>
          <div className="py-6">
            <BackButton fallbackPath="/dashboard" className="inline-flex items-center text-muted-foreground hover:text-cyan-600 transition-colors mb-6" />
            
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-3 bg-primary/10 border border-primary/20 text-primary px-6 py-3 rounded-full text-sm font-semibold mb-6"
              >
                <Target className="h-5 w-5" />
                Complétez votre profil pour attirer les recruteurs
              </motion.div>

              <Typography variant="h1" className="text-4xl font-bold mb-4">
                Créons votre profil professionnel
              </Typography>
              <Typography variant="muted" className="text-lg max-w-2xl mx-auto">
                Un profil complet augmente vos chances d'être contacté par les recruteurs de 300%
              </Typography>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <Typography variant="h3" className="text-lg font-semibold">
                Progression : {getCompletionPercentage()}%
              </Typography>
              <Typography variant="muted" className="text-sm">
                Étape {currentStep} sur {steps.length}
              </Typography>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <motion.div 
                className="bg-gradient-to-r from-cyan-500 to-teal-600 h-3 rounded-full transition-all duration-500"
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Steps Navigation */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {steps.map((step) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: step.id * 0.1 }}
                className={`p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                  currentStep === step.id
                    ? "border-primary bg-primary/10"
                    : currentStep > step.id
                    ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                    : "border-border hover:border-muted-foreground"
                }`}
                onClick={() => setCurrentStep(step.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    currentStep === step.id
                      ? "bg-cyan-500 text-white"
                      : currentStep > step.id
                      ? "bg-green-500 text-white"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {currentStep > step.id ? <Check className="h-4 w-4" /> : step.id}
                  </div>
                  <div>
                    <Typography variant="small" className="font-semibold">
                      {step.title}
                    </Typography>
                    <Typography variant="muted" className="text-xs">
                      {step.description}
                    </Typography>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Form Content */}
          <Card className="backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">
                {steps[currentStep - 1].title}
              </CardTitle>
              <CardDescription className="text-center">
                {steps[currentStep - 1].description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Step 1: Photo & Bio */}
                {currentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    {/* Profile Picture */}
                    <div className="text-center">
                      <div className="relative inline-block mb-4">
                        <div className="h-32 w-32 rounded-full overflow-hidden bg-muted flex items-center justify-center">
                          {formData.profile_picture ? (
                            <img 
                              src={formData.profile_picture} 
                              alt="Photo de profil"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <User className="h-16 w-16 text-slate-400" />
                          )}
                        </div>
                        <Button
                          type="button"
                          size="icon"
                          className="absolute -bottom-2 -right-2 h-10 w-10 rounded-full bg-cyan-500 hover:bg-cyan-600"
                        >
                          <Camera className="h-5 w-5 text-white" />
                        </Button>
                      </div>
                      <Typography variant="muted" className="text-sm">
                        Ajoutez une photo professionnelle
                      </Typography>
                    </div>

                    {/* Bio */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Bio professionnelle *
                      </label>
                      <Input
                        type="text"
                        placeholder="Développeur passionné par l'innovation..."
                        value={formData.bio}
                        onChange={(e) => handleInputChange("bio", e.target.value)}
                        maxLength={200}
                        className="text-center"
                      />
                      <div className="text-right text-xs text-slate-500 mt-1">
                        {formData.bio.length}/200 caractères
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Description détaillée
                      </label>
                      <textarea
                        placeholder="Parlez de votre parcours, vos objectifs professionnels, vos passions..."
                        value={formData.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        className="w-full h-32 px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Skills */}
                {currentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Compétences *
                      </label>
                      <div className="flex space-x-2 mb-4">
                        <Input
                          type="text"
                          placeholder="Ajouter une compétence (ex: React, Python, Design...)"
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                        />
                        <Button type="button" onClick={addSkill} className="bg-cyan-500 hover:bg-cyan-600">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {formData.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="flex items-center space-x-2">
                            <span>{skill}</span>
                            <button
                              type="button"
                              onClick={() => removeSkill(skill)}
                              className="ml-1 hover:text-red-500"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                      
                      {formData.skills.length === 0 && (
                        <Typography variant="muted" className="text-sm text-center py-4">
                          Ajoutez au moins une compétence pour continuer
                        </Typography>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Experience */}
                {currentStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Titre professionnel *
                      </label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Développeur Full Stack, Product Manager, Designer UX..."
                          value={formData.job_title}
                          onChange={(e) => handleInputChange("job_title", e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Niveau d'expérience *
                      </label>
                      <select
                        value={formData.experience_level}
                        onChange={(e) => handleInputChange("experience_level", e.target.value)}
                        className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="">Sélectionnez votre niveau</option>
                        <option value="Junior">Junior (0-2 ans)</option>
                        <option value="Intermédiaire">Intermédiaire (3-5 ans)</option>
                        <option value="Senior">Senior (6+ ans)</option>
                      </select>
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="availability"
                        checked={formData.availability}
                        onChange={(e) => handleInputChange("availability", e.target.checked)}
                        className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300 rounded"
                      />
                      <label htmlFor="availability" className="text-sm text-foreground">
                        Je suis disponible pour de nouvelles opportunités
                      </label>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Contact */}
                {currentStep === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Localisation *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Paris, France"
                          value={formData.location}
                          onChange={(e) => handleInputChange("location", e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Portfolio / Site web
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          type="url"
                          placeholder="https://votre-portfolio.com"
                          value={formData.portfolio_link}
                          onChange={(e) => handleInputChange("portfolio_link", e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        LinkedIn
                      </label>
                      <div className="relative">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          type="url"
                          placeholder="https://linkedin.com/in/votre-profil"
                          value={formData.linkedin_link}
                          onChange={(e) => handleInputChange("linkedin_link", e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                    disabled={currentStep === 1}
                  >
                    Précédent
                  </Button>

                  {currentStep < steps.length ? (
                    <Button
                      type="button"
                      onClick={() => setCurrentStep(currentStep + 1)}
                      disabled={!isStepValid(currentStep)}
                      className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700"
                    >
                      Suivant
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Terminer et sauvegarder
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </Container>
      <Toaster />
    </div>
  );
}

export default function CompleteProfilePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <User className="h-6 w-6 text-primary" />
          </div>
          <Typography variant="h3" className="text-xl font-semibold mb-2">
            Chargement...
          </Typography>
          <Typography variant="muted">
            Préparation de votre profil
          </Typography>
        </div>
      </div>
    }>
      <CompleteProfileContent />
    </Suspense>
  );
}
