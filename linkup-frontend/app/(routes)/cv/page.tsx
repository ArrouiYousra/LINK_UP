/**
 * Page CV - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique du CV de l'utilisateur
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { BackButton } from "@/components/ui/back-button";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import {
  FileText,
  Upload,
  Download,
  Eye,
  Trash2,
  CheckCircle,
  AlertCircle,
  Calendar,
  User,
  Building,
  MapPin,
  Award,
  Star,
  Plus,
  Edit3,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";

function CVContent() {
  const [hasCV, setHasCV] = useState(false);
  const [cvFileName, setCvFileName] = useState("");
  const [cvUploadDate, setCvUploadDate] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  // Vérifier si un CV existe au chargement
  useEffect(() => {
    const storedCV = localStorage.getItem('userCV');
    const storedCVInfo = localStorage.getItem('userCVInfo');
    
    if (storedCV) {
      setHasCV(true);
      if (storedCVInfo) {
        const cvInfo = JSON.parse(storedCVInfo);
        setCvFileName(cvInfo.fileName || "CV.pdf");
        setCvUploadDate(cvInfo.uploadDate || "");
      }
    }
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        toast({
          title: "Fichier requis",
          description: "Veuillez sélectionner un fichier PDF",
          variant: "destructive",
          duration: 4000,
        });
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "Fichier trop volumineux",
          description: "La taille maximale autorisée est de 5MB",
          variant: "destructive",
          duration: 4000,
        });
        return;
      }
      
      setIsUploading(true);
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        // Stocker le CV en base64 dans localStorage
        localStorage.setItem('userCV', result);
        
        // Stocker les informations du CV
        const cvInfo = {
          fileName: file.name,
          uploadDate: new Date().toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
          }),
          fileSize: file.size
        };
        localStorage.setItem('userCVInfo', JSON.stringify(cvInfo));
        
        setHasCV(true);
        setCvFileName(file.name);
        setCvUploadDate(cvInfo.uploadDate);
        setIsUploading(false);
        
        toast({
          title: "CV importé",
          description: "Votre CV a été importé avec succès",
          variant: "default",
          duration: 3000,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownloadCV = () => {
    const storedCV = localStorage.getItem('userCV');
    if (storedCV) {
      const blob = new Blob([storedCV], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = cvFileName || 'CV.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }
  };

  const handleDeleteCV = () => {
    // Confirmation de suppression du CV
    if (true) {
      localStorage.removeItem('userCV');
      localStorage.removeItem('userCVInfo');
      setHasCV(false);
      setCvFileName("");
      setCvUploadDate("");
      toast({
        title: "CV supprimé",
        description: "Votre CV a été supprimé avec succès",
        variant: "default",
        duration: 3000,
      });
    }
  };

  const handleShareCV = () => {
    const profileUrl = `${window.location.origin}/profile/cv`;
    const shareText = `Découvrez mon CV sur LinkUp`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Mon CV LinkUp',
        text: shareText,
        url: profileUrl
      }).catch(() => {
        // Fallback si l'utilisateur annule
        navigator.clipboard.writeText(profileUrl);
        toast({
          title: "Lien copié",
          description: "Le lien de votre CV a été copié dans le presse-papiers",
          variant: "default",
          duration: 3000,
        });
      });
    } else {
      // Fallback : copier le lien
      navigator.clipboard.writeText(profileUrl);
      toast({
        title: "Lien copié",
        description: "Le lien de votre CV a été copié dans le presse-papiers",
        variant: "default",
        duration: 3000,
      });
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
        <Container className="py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <BackButton fallbackPath="/dashboard" />
              <Typography variant="h2" className="text-2xl font-bold text-slate-900 dark:text-white">
                Mon CV
              </Typography>
            </div>
            {hasCV && (
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleShareCV}
                  className="hover:bg-cyan-50 hover:border-cyan-300 hover:text-cyan-700"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Partager
                </Button>
                <Button 
                  size="sm"
                  onClick={handleDownloadCV}
                  className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Télécharger
                </Button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Section principale */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              {!hasCV ? (
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className="h-20 w-20 rounded-full bg-cyan-100 dark:bg-cyan-900/20 flex items-center justify-center mx-auto mb-6">
                      <FileText className="h-10 w-10 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <Typography variant="h4" className="text-xl font-semibold mb-4">
                      Aucun CV importé
                    </Typography>
                    <Typography variant="muted" className="mb-6">
                      Importez votre CV PDF pour le partager avec les recruteurs et augmenter vos chances d'être contacté.
                    </Typography>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        disabled={isUploading}
                      />
                      <Button 
                        size="lg"
                        className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700"
                        disabled={isUploading}
                      >
                        {isUploading ? (
                          <>
                            <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            Import en cours...
                          </>
                        ) : (
                          <>
                            <Upload className="h-4 w-4 mr-2" />
                            Importer mon CV PDF
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                      Formats acceptés : PDF • Taille maximale : 5MB
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="h-12 w-12 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                          <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">CV disponible</CardTitle>
                          <CardDescription>{cvFileName}</CardDescription>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Importé
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-cyan-500" />
                          <span className="text-slate-600 dark:text-slate-300">Importé le : {cvUploadDate}</span>
                        </div>
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-2 text-cyan-500" />
                          <span className="text-slate-600 dark:text-slate-300">Format : PDF</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 pt-4">
                        <Button 
                          variant="outline" 
                          onClick={handleDownloadCV}
                          className="flex-1"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Télécharger
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={handleShareCV}
                          className="flex-1"
                        >
                          <Share2 className="h-4 w-4 mr-2" />
                          Partager
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={handleDeleteCV}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={handleFileUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          disabled={isUploading}
                        />
                        <Button 
                          variant="outline" 
                          className="w-full"
                          disabled={isUploading}
                        >
                          {isUploading ? (
                            <>
                              <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
                              Remplacement en cours...
                            </>
                          ) : (
                            <>
                              <Upload className="h-4 w-4 mr-2" />
                              Remplacer le CV
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-1"
            >
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2 text-cyan-600" />
                    Conseils CV
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Star className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <Typography variant="h5" className="text-sm font-semibold mb-1">
                          Format optimal
                        </Typography>
                        <Typography variant="muted" className="text-xs">
                          Utilisez un PDF pour garantir la compatibilité avec tous les systèmes.
                        </Typography>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Star className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <Typography variant="h5" className="text-sm font-semibold mb-1">
                          Taille recommandée
                        </Typography>
                        <Typography variant="muted" className="text-xs">
                          Maximum 5MB pour un téléchargement rapide.
                        </Typography>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Star className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <Typography variant="h5" className="text-sm font-semibold mb-1">
                          Mise à jour
                        </Typography>
                        <Typography variant="muted" className="text-xs">
                          Gardez votre CV à jour avec vos dernières expériences.
                        </Typography>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </Container>
        <Toaster />
      </div>
    </ProtectedRoute>
  );
}

export default function CVPage() {
  return <CVContent />;
}
