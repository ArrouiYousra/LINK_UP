/**
 * Composant Upload Logo Entreprise
 * Permet à une entreprise d'uploader son logo
 */

"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";
import { useAuth } from "@/contexts/AuthContext";
import { useCompanyLogoContext } from "@/contexts/CompanyLogoContext";
import { Upload, Camera, X, Check } from "lucide-react";
import { motion } from "framer-motion";

interface CompanyLogoUploadProps {
  companyId: number;
  currentLogo?: string;
  onLogoUpdate?: (logoUrl: string) => void;
  className?: string;
}

export function CompanyLogoUpload({ 
  companyId, 
  currentLogo, 
  onLogoUpdate,
  className 
}: CompanyLogoUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { updateUser } = useAuth();
  const { logo, setLogo } = useCompanyLogoContext();

  // Utiliser le logo du contexte comme preview
  const preview = logo || currentLogo || null;

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Vérifier le type de fichier
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner un fichier image",
        variant: "destructive",
      });
      return;
    }

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Erreur",
        description: "Le fichier ne doit pas dépasser 5MB",
        variant: "destructive",
      });
      return;
    }

    // Créer un aperçu
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const response = await apiClient.uploadCompanyLogo(companyId, file);
      
      if (response.success) {
        const newLogoUrl = response.data.logo_url;
        
        // Mettre à jour le contexte d'authentification
        updateUser({ logo: newLogoUrl });
        
        // Mettre à jour le contexte du logo
        setLogo(newLogoUrl);
        
        // Callback optionnel
        onLogoUpdate?.(newLogoUrl);
        
        toast({
          title: "Succès",
          description: "Logo mis à jour avec succès",
        });
      } else {
        throw new Error(response.error || "Erreur lors de l'upload");
      }
    } catch (error) {
      console.error("Erreur upload logo:", error);
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le logo",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    setLogo(null);
    updateUser({ logo: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Card className={className}>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-primary" />
            <Typography variant="h3" className="font-semibold">
              Logo de l'entreprise
            </Typography>
          </div>

          {/* Aperçu du logo */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center overflow-hidden bg-muted/20">
                {preview ? (
                  <img 
                    src={preview} 
                    alt="Logo entreprise" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Camera className="h-8 w-8 text-muted-foreground" />
                )}
              </div>
              
              {preview && (
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                  onClick={handleRemove}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>

            <div className="flex-1 space-y-2">
              <Typography variant="sm" className="text-muted-foreground">
                Formats acceptés : JPG, PNG, GIF (max 5MB)
              </Typography>
              
              <div className="flex gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {preview ? 'Changer' : 'Sélectionner'}
                </Button>

                {preview && (
                  <Button
                    size="sm"
                    onClick={handleUpload}
                    disabled={isUploading}
                  >
                    {isUploading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="h-4 w-4 mr-2"
                        >
                          <Upload className="h-4 w-4" />
                        </motion.div>
                        Upload...
                      </>
                    ) : (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Uploader
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
