/**
 * Page de création d'offre d'emploi - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la création d'offres
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { 
  ArrowLeft, 
  Briefcase,
  MapPin,
  DollarSign,
  Clock,
  Users,
  FileText,
  Check,
  Plus,
  X
} from "lucide-react";

export default function CreateJobPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Informations de base
    title: "",
    department: "",
    location: "",
    contractType: "",
    salaryMin: "",
    salaryMax: "",
    experience: "",
    
    // Détails
    description: "",
    requirements: "",
    benefits: "",
    responsibilities: "",
    
    // Options
    remoteWork: false,
    urgent: false,
    featured: false
  });

  const [requirements, setRequirements] = useState<string[]>([]);
  const [benefits, setBenefits] = useState<string[]>([]);
  const [responsibilities, setResponsibilities] = useState<string[]>([]);

  const contractTypes = [
    "CDI",
    "CDD", 
    "Stage",
    "Freelance",
    "Temps partiel"
  ];

  const experienceLevels = [
    "Débutant (0-2 ans)",
    "Intermédiaire (2-5 ans)",
    "Senior (5-10 ans)",
    "Expert (10+ ans)"
  ];

  const departments = [
    "Engineering",
    "Product",
    "Design",
    "Marketing",
    "Sales",
    "HR",
    "Finance",
    "Operations"
  ];

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addListItem = (type: 'requirements' | 'benefits' | 'responsibilities', value: string) => {
    if (value.trim()) {
      if (type === 'requirements') {
        setRequirements(prev => [...prev, value.trim()]);
      } else if (type === 'benefits') {
        setBenefits(prev => [...prev, value.trim()]);
      } else if (type === 'responsibilities') {
        setResponsibilities(prev => [...prev, value.trim()]);
      }
    }
  };

  const removeListItem = (type: 'requirements' | 'benefits' | 'responsibilities', index: number) => {
    if (type === 'requirements') {
      setRequirements(prev => prev.filter((_, i) => i !== index));
    } else if (type === 'benefits') {
      setBenefits(prev => prev.filter((_, i) => i !== index));
    } else if (type === 'responsibilities') {
      setResponsibilities(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation basique
    if (!formData.title || !formData.department || !formData.location) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }

    // Simuler la création de l'offre
    const newJob = {
      id: `job-${Date.now()}`,
      ...formData,
      requirements,
      benefits,
      responsibilities,
      postedDate: new Date().toLocaleDateString('fr-FR'),
      status: 'active',
      applications: 0,
      views: 0
    };

    // Sauvegarder dans localStorage (simulation)
    const existingJobs = JSON.parse(localStorage.getItem('companyJobs') || '[]');
    existingJobs.push(newJob);
    localStorage.setItem('companyJobs', JSON.stringify(existingJobs));

    toast({
      title: "Offre créée avec succès",
      description: "Votre offre d'emploi a été publiée",
      duration: 3000,
    });

    // Redirection vers la liste des offres
    setTimeout(() => {
      router.push('/company-dashboard/jobs');
    }, 2000);
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
        <Container>
          {/* Header */}
          <div className="py-8">
            <div className="flex items-center gap-4 mb-6">
              <Link href="/company-dashboard/jobs">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour aux offres
                </Button>
              </Link>
              <div>
                <Typography variant="h1" className="text-3xl font-bold text-foreground mb-2">
                  Créer une offre d'emploi
                </Typography>
                <Typography variant="muted" className="text-lg">
                  Publiez votre offre et trouvez les meilleurs talents
                </Typography>
              </div>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="flex items-center">
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        currentStep >= step 
                          ? 'bg-cyan-600 text-white' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {currentStep > step ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <span className="text-sm font-medium">{step}</span>
                        )}
                      </div>
                      <div className="ml-3">
                        <Typography variant="h4" className={`text-sm font-medium ${
                          currentStep >= step ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {step === 1 && "Informations de base"}
                          {step === 2 && "Détails de l'offre"}
                          {step === 3 && "Options et publication"}
                        </Typography>
                      </div>
                      {step < 3 && (
                        <div className={`w-16 h-0.5 mx-4 ${
                          currentStep > step ? 'bg-cyan-600' : 'bg-muted'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-cyan-600" />
                  {currentStep === 1 && "Informations de base"}
                  {currentStep === 2 && "Détails de l'offre"}
                  {currentStep === 3 && "Options et publication"}
                </CardTitle>
                <CardDescription>
                  {currentStep === 1 && "Définissez les informations essentielles de votre offre"}
                  {currentStep === 2 && "Décrivez le poste et les exigences"}
                  {currentStep === 3 && "Configurez les options et publiez votre offre"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {currentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Titre du poste *
                      </label>
                      <Input
                        placeholder="Ex: Développeur React Senior"
                        value={formData.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Département *
                        </label>
                        <select
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          value={formData.department}
                          onChange={(e) => handleInputChange("department", e.target.value)}
                          required
                        >
                          <option value="">Sélectionnez un département</option>
                          {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Localisation *
                        </label>
                        <Input
                          placeholder="Ex: Paris, France"
                          value={formData.location}
                          onChange={(e) => handleInputChange("location", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Type de contrat *
                        </label>
                        <select
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          value={formData.contractType}
                          onChange={(e) => handleInputChange("contractType", e.target.value)}
                          required
                        >
                          <option value="">Sélectionnez un type</option>
                          {contractTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Niveau d'expérience
                        </label>
                        <select
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          value={formData.experience}
                          onChange={(e) => handleInputChange("experience", e.target.value)}
                        >
                          <option value="">Sélectionnez un niveau</option>
                          {experienceLevels.map(level => (
                            <option key={level} value={level}>{level}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Salaire minimum (€)
                        </label>
                        <Input
                          type="number"
                          placeholder="Ex: 45000"
                          value={formData.salaryMin}
                          onChange={(e) => handleInputChange("salaryMin", e.target.value)}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Salaire maximum (€)
                        </label>
                        <Input
                          type="number"
                          placeholder="Ex: 65000"
                          value={formData.salaryMax}
                          onChange={(e) => handleInputChange("salaryMax", e.target.value)}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Description du poste *
                      </label>
                      <textarea
                        className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Décrivez le poste, les missions principales, l'environnement de travail..."
                        value={formData.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Responsabilités
                      </label>
                      <div className="space-y-2">
                        {responsibilities.map((item, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Input value={item} readOnly />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeListItem('responsibilities', index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Ajouter une responsabilité"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                addListItem('responsibilities', e.currentTarget.value);
                                e.currentTarget.value = '';
                              }
                            }}
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={(e) => {
                              const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                              addListItem('responsibilities', input.value);
                              input.value = '';
                            }}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Exigences
                      </label>
                      <div className="space-y-2">
                        {requirements.map((item, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Input value={item} readOnly />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeListItem('requirements', index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Ajouter une exigence"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                addListItem('requirements', e.currentTarget.value);
                                e.currentTarget.value = '';
                              }
                            }}
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={(e) => {
                              const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                              addListItem('requirements', input.value);
                              input.value = '';
                            }}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Avantages
                      </label>
                      <div className="space-y-2">
                        {benefits.map((item, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Input value={item} readOnly />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeListItem('benefits', index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Ajouter un avantage"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                addListItem('benefits', e.currentTarget.value);
                                e.currentTarget.value = '';
                              }
                            }}
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={(e) => {
                              const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                              addListItem('benefits', input.value);
                              input.value = '';
                            }}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="remoteWork"
                          checked={formData.remoteWork}
                          onChange={(e) => handleInputChange("remoteWork", e.target.checked)}
                          className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300 rounded"
                        />
                        <label htmlFor="remoteWork" className="text-sm font-medium text-foreground">
                          Télétravail possible
                        </label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="urgent"
                          checked={formData.urgent}
                          onChange={(e) => handleInputChange("urgent", e.target.checked)}
                          className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300 rounded"
                        />
                        <label htmlFor="urgent" className="text-sm font-medium text-foreground">
                          Offre urgente
                        </label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="featured"
                          checked={formData.featured}
                          onChange={(e) => handleInputChange("featured", e.target.checked)}
                          className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300 rounded"
                        />
                        <label htmlFor="featured" className="text-sm font-medium text-foreground">
                          Mettre en avant cette offre
                        </label>
                      </div>
                    </div>

                    {/* Aperçu de l'offre */}
                    <div className="border-t pt-6">
                      <Typography variant="h4" className="font-semibold text-foreground mb-4">
                        Aperçu de votre offre
                      </Typography>
                      <Card className="bg-muted/30">
                        <CardContent className="p-4">
                          <Typography variant="h4" className="font-bold text-foreground mb-2">
                            {formData.title || "Titre du poste"}
                          </Typography>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                            <span className="flex items-center gap-1">
                              <Briefcase className="h-4 w-4" />
                              {formData.department || "Département"}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {formData.location || "Localisation"}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {formData.contractType || "Type de contrat"}
                            </span>
                          </div>
                          {formData.salaryMin && formData.salaryMax && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                              <DollarSign className="h-4 w-4" />
                              {formData.salaryMin}€ - {formData.salaryMax}€
                            </div>
                          )}
                          <Typography variant="muted" className="text-sm">
                            {formData.description || "Description du poste..."}
                          </Typography>
                        </CardContent>
                      </Card>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                  >
                    Précédent
                  </Button>

                  {currentStep < 3 ? (
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white"
                    >
                      Suivant
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Publier l'offre
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </form>
        </Container>
        <Toaster />
      </div>
    </ProtectedRoute>
  );
}