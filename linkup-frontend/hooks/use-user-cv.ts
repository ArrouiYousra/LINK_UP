import { useState, useEffect } from 'react';
import { useToast } from './use-toast';

interface UserCVInfo {
  fileName: string;
  uploadDate: string;
  fileSize: number;
  url: string;
}

export function useUserCV() {
  const [hasCV, setHasCV] = useState(false);
  const [cvInfo, setCvInfo] = useState<UserCVInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Charger le CV au démarrage
  useEffect(() => {
    loadUserCV();
  }, []);

  const loadUserCV = () => {
    try {
      const storedCV = localStorage.getItem('userCV');
      const storedCVInfo = localStorage.getItem('userCVInfo');
      
      if (storedCV && storedCVInfo) {
        const cvInfoData = JSON.parse(storedCVInfo);
        setHasCV(true);
        setCvInfo({
          fileName: cvInfoData.fileName,
          uploadDate: cvInfoData.uploadDate,
          fileSize: cvInfoData.fileSize,
          url: storedCV
        });
      } else {
        setHasCV(false);
        setCvInfo(null);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du CV:', error);
      setHasCV(false);
      setCvInfo(null);
    } finally {
      setIsLoading(false);
    }
  };

  const uploadCV = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const result = e.target?.result as string;
          
          // Stocker le CV en base64 dans localStorage
          localStorage.setItem('userCV', result);
          
          // Stocker les informations du CV
          const cvInfoData = {
            fileName: file.name,
            uploadDate: new Date().toLocaleDateString('fr-FR'),
            fileSize: file.size,
            url: result
          };
          localStorage.setItem('userCVInfo', JSON.stringify(cvInfoData));
          
          setHasCV(true);
          setCvInfo(cvInfoData);
          
          toast({
            title: "CV uploadé avec succès",
            description: "Votre CV est maintenant disponible pour vos candidatures.",
          });
          
          resolve(true);
        } catch (error) {
          console.error('Erreur lors de l\'upload du CV:', error);
          toast({
            title: "Erreur d'upload",
            description: "Une erreur est survenue lors de l'upload de votre CV.",
            variant: "destructive",
          });
          resolve(false);
        }
      };
      
      reader.readAsDataURL(file);
    });
  };

  const deleteCV = () => {
    try {
      localStorage.removeItem('userCV');
      localStorage.removeItem('userCVInfo');
      setHasCV(false);
      setCvInfo(null);
      
      toast({
        title: "CV supprimé",
        description: "Votre CV a été supprimé avec succès.",
      });
    } catch (error) {
      console.error('Erreur lors de la suppression du CV:', error);
      toast({
        title: "Erreur de suppression",
        description: "Une erreur est survenue lors de la suppression de votre CV.",
        variant: "destructive",
      });
    }
  };

  const downloadCV = () => {
    if (!cvInfo?.url) return;
    
    try {
      const blob = new Blob([cvInfo.url], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = cvInfo.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erreur lors du téléchargement du CV:', error);
      toast({
        title: "Erreur de téléchargement",
        description: "Une erreur est survenue lors du téléchargement de votre CV.",
        variant: "destructive",
      });
    }
  };

  return {
    hasCV,
    cvInfo,
    isLoading,
    uploadCV,
    deleteCV,
    downloadCV,
    loadUserCV
  };
}
