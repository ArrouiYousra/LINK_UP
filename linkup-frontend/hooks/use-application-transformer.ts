import { useCallback, useState, useEffect } from 'react';
import { Application, ApplicationDocuments, CompanyInfo, JobOfferInfo, ApplicationMetadata } from '@/types/application';
import { apiClient } from '@/lib/api-client';

/**
 * Hook personnalisé pour transformer les données API en format Application
 * Centralise la logique de transformation des données
 */
export function useApplicationTransformer(savedJobs?: Set<number>) {
  
  // État pour stocker les noms d'entreprises récupérés
  const [companyNames, setCompanyNames] = useState<{ [key: string]: string }>({});
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  
  // Fonction pour récupérer dynamiquement le nom de l'entreprise
  const fetchCompanyName = useCallback(async (companyId: number): Promise<string> => {
    try {
      const response = await apiClient.request(`/companies/${companyId}`);
      
      // Gérer la structure imbriquée des données
      const companyData = response.data?.data || response.data;
      
      if (response.success && companyData?.name) {
        // Mettre à jour l'état avec le nom récupéré
        const companyName = companyData.name;
        setCompanyNames(prev => ({
          ...prev,
          [companyId.toString()]: companyName
        }));
        // Forcer le re-render
        setRefreshTrigger(prev => prev + 1);
        return companyName;
      }
    } catch (error) {
      console.warn(`Erreur récupération entreprise ${companyId}:`, error);
    }
    return `Entreprise ${companyId}`;
  }, []);
  
  // Fonction pour transformer les documents
  const transformDocuments = useCallback((apiDocuments: any[]): ApplicationDocuments => {
    const docs: ApplicationDocuments = {
      cv: null,
      coverLetter: null,
      portfolio: null
    };
    
    apiDocuments?.forEach((doc: any) => {
      const documentData = {
        name: doc.file_name,
        url: doc.file_url,
        uploadedAt: new Date(doc.uploaded_at).toLocaleDateString('fr-FR')
      };
      
      switch (doc.document_type) {
        case 'cv':
          docs.cv = documentData;
          break;
        case 'cover_letter':
          docs.coverLetter = documentData;
          break;
        case 'portfolio':
          docs.portfolio = documentData;
          break;
      }
    });
    
    return docs;
  }, []);

  // Fonction pour transformer les informations de l'entreprise
  const transformCompanyInfo = useCallback((company: any, companyId?: number): CompanyInfo => {
    const finalCompanyId = company?.id_company || companyId || "unknown";
    
    // Si on a les données de l'entreprise depuis le backend, les utiliser
    let companyName = company?.name;
    
    // Si pas de données d'entreprise, essayer de récupérer le nom dynamiquement
    if (!companyName && finalCompanyId !== "unknown") {
      // Vérifier si on a déjà le nom en cache
      if (companyNames[finalCompanyId.toString()]) {
        companyName = companyNames[finalCompanyId.toString()];
      } else {
        // Récupérer le nom de manière asynchrone
        fetchCompanyName(parseInt(finalCompanyId.toString()));
        // En attendant, utiliser un nom générique
        companyName = `Chargement...`;
      }
    }
    
    return {
      id: finalCompanyId.toString(),
      name: companyName || "Entreprise non disponible",
      logo: company?.logo || "https://via.placeholder.com/40/6c757d/ffffff?text=?",
      website: company?.website || undefined,
      industry: company?.industry || undefined,
      city: company?.city || undefined,
      country: company?.country || undefined,
      recruiterName: company?.recruiter_name || undefined,
      recruiterEmail: company?.recruiter_email || undefined
    };
  }, [fetchCompanyName, companyNames, refreshTrigger]);

  // Fonction pour transformer les informations de l'offre d'emploi
  const transformJobOfferInfo = useCallback((jobOffer: any): JobOfferInfo => {
    return {
      id: jobOffer?.id_job_offer?.toString() || "unknown",
      title: jobOffer?.title || "Titre non disponible",
      description: jobOffer?.description || "Description non disponible",
      location: jobOffer?.location || "Localisation non disponible",
      contractType: jobOffer?.contract_type || "Type non spécifié",
      salaryRange: jobOffer?.salary_min && jobOffer?.salary_max 
        ? `${jobOffer.salary_min}-${jobOffer.salary_max}k€`
        : "Salaire non spécifié",
      requirements: jobOffer?.requirements ? (Array.isArray(jobOffer.requirements) ? jobOffer.requirements : JSON.parse(jobOffer.requirements)) : [],
      benefits: jobOffer?.benefits ? (Array.isArray(jobOffer.benefits) ? jobOffer.benefits : JSON.parse(jobOffer.benefits)) : [],
      experience: jobOffer?.experience || "Non spécifié",
      education: jobOffer?.education || jobOffer?.formation_required || "Non spécifié",
      remote: jobOffer?.remote || false,
      urgency: jobOffer?.urgency || "low"
    };
  }, []);

  // Fonction pour transformer les métadonnées
  const transformMetadata = useCallback((apiApp: any, jobOfferId?: number): ApplicationMetadata => {
    // La table apply a une clé primaire composée (id_user, id_job_offer)
    // On utilise id_job_offer comme identifiant unique pour le frontend
    const id = apiApp.id_job_offer?.toString() || `${apiApp.id_user}-${apiApp.id_job_offer}`;
    
    return {
      id: id,
      status: apiApp.status || "pending",
      isArchived: apiApp.is_archived || false,
      isBookmarked: jobOfferId ? (savedJobs?.has(jobOfferId) || false) : false,
      appliedDate: apiApp.application_date 
        ? new Date(apiApp.application_date).toLocaleDateString('fr-FR')
        : "Date non disponible",
      interviewDate: apiApp.interview_date 
        ? new Date(apiApp.interview_date).toLocaleDateString('fr-FR')
        : undefined,
      notes: apiApp.notes || undefined
    };
  }, [savedJobs]);

  // Fonction principale de transformation
  const transformApiApplication = useCallback((apiApp: any): Application => {
    const jobOffer = apiApp.job_offer;
    const company = jobOffer?.company;
    const documents = apiApp.application_documents || [];
    
    return {
      metadata: transformMetadata(apiApp, jobOffer?.id_job_offer),
      company: transformCompanyInfo(company, jobOffer?.id_company),
      jobOffer: transformJobOfferInfo(jobOffer),
      documents: transformDocuments(documents)
    };
  }, [transformMetadata, transformCompanyInfo, transformJobOfferInfo, transformDocuments]);

  // Fonction pour transformer un tableau d'applications
  const transformApiApplications = useCallback((apiApplications: any[]): Application[] => {
    return apiApplications.map(transformApiApplication);
  }, [transformApiApplication]);

  return {
    transformApiApplication,
    transformApiApplications,
    transformDocuments,
    transformCompanyInfo,
    transformJobOfferInfo,
    transformMetadata
  };
}
