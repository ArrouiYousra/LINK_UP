/**
 * Client API centralisé pour LinkUp
 * Gère toutes les requêtes vers le backend
 */

import Cookies from 'js-cookie';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
const TOKEN_COOKIE_KEY = 'linkup_token';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = null; // Token géré par js-cookie
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    // Récupérer le token depuis cookies
    const token = Cookies.get(TOKEN_COOKIE_KEY);
    
    // Déterminer si c'est un upload de fichier (FormData)
    const isFormData = options.body instanceof FormData;
    
    const config: RequestInit = {
      headers: {
        // Ne pas définir Content-Type pour FormData, laisser le navigateur le faire
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      // Vérifier le Content-Type avant de parser
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error(`[API Error] Non-JSON response from ${url}:`, text);
        
        // Vérifier si c'est une erreur de connexion
        if (response.status === 0 || text.includes('ERR_CONNECTION_REFUSED') || text.includes('ECONNREFUSED')) {
          throw new Error(`Impossible de se connecter au backend sur ${this.baseURL}. Vérifiez que le serveur est démarré avec 'npm run dev' dans le dossier backend.`);
        }
        
        throw new Error(`Le serveur a retourné du HTML au lieu de JSON. Vérifiez que le backend est démarré sur ${this.baseURL}`);
      }
      
      const data = await response.json();

      if (!response.ok) {
        console.error(`[API Error] ${response.status} from ${url}:`, data);
        throw new Error(data.error || data.message || `HTTP error! status: ${response.status}`);
      }

      return {
        success: true,
        data: data,
      };
    } catch (error) {
      console.error(`[API Error] Request failed for ${url}:`, error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Une erreur est survenue',
      };
    }
  }

  // Méthodes utilitaires avec cookies
  setToken(token: string | null) {
    if (token) {
      // Stocker le token dans les cookies avec expiration
      Cookies.set(TOKEN_COOKIE_KEY, token, { expires: 7 }); // 7 jours
    } else {
      // Supprimer le token des cookies
      Cookies.remove(TOKEN_COOKIE_KEY);
    }
    this.token = token;
  }

  clearToken() {
    this.setToken(null);
  }

  getToken() {
    // Récupérer le token depuis les cookies
    return Cookies.get(TOKEN_COOKIE_KEY) || null;
  }

  /**
   * Tester la connectivité du backend
   */
  async testConnection(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseURL}/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return response.ok;
    } catch (error) {
      console.error('Backend non accessible:', error);
      return false;
    }
  }

  // Auth - Users
  async signupUser(userData: {
    email: string;
    password: string;
    phone: string;
    firstname: string;
    lastname: string;
    bio_pro?: string;
    city?: string;
    country?: string;
  }) {
    return this.request('/auth/users/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async loginUser(credentials: { email: string; password: string }) {
    // Tentative de connexion
    const response = await this.request('/auth/users/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    // Login response reçue

    // Gérer le token avec js-cookie
    if (response.success && response.data?.token) {
      this.setToken(response.data.token);
    }

    return response;
  }

  // Auth - Companies
  async signupCompany(companyData: {
    name: string;
    description: string;
    industry: string;
    password: string;
    recruiter_mail: string;
  }) {
    return this.request('/auth/companies/signup', {
      method: 'POST',
      body: JSON.stringify(companyData),
    });
  }

  async loginCompany(credentials: { recruiter_mail: string; password: string }) {
    const response = await this.request('/auth/companies/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    // Gérer le token avec js-cookie
    if (response.success && response.data?.token) {
      this.setToken(response.data.token);
    }

    return response;
  }

  // Users
  async getCurrentUser() {
    return this.request('/users/me');
  }

  // MODIFICATION FRONTEND: Ajout de la méthode pour mettre à jour le profil utilisateur
  async updateUser(userData: {
    firstname?: string;
    lastname?: string;
    phone?: string;
    bio_pro?: string;      // ← NOUVEAU: Bio professionnelle
    website?: string;      // ← NOUVEAU: Site web personnel
    city?: string;         // ← NOUVEAU: Ville
    country?: string;      // ← NOUVEAU: Pays
  }) {
    return this.request('/users/me', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async getCurrentCompany() {
    // Utiliser la route /companies/me qui est plus appropriée
    return this.request('/companies/me');
  }

  async getUsers(params?: { page?: number; limit?: number; search?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);

    const endpoint = queryParams.toString() ? `/users?${queryParams}` : '/users';
    return this.request(endpoint);
  }

  // Companies
  /**
   * Récupère la liste des entreprises avec filtres et pagination
   * 
   * AMÉLIORATION : Ajout du support des filtres industry et city
   * 
   * @param params - Paramètres de filtrage et pagination
   * @param params.page - Numéro de page (optionnel)
   * @param params.limit - Nombre d'éléments par page (optionnel)
   * @param params.search - Recherche textuelle sur nom/description (optionnel)
   * @param params.industry - Filtre par secteur d'activité (optionnel)
   * @param params.city - Filtre par ville (optionnel)
   * @returns Promise<ApiResponse> - Réponse avec les entreprises filtrées
   * 
   * Exemples d'utilisation:
   * - getCompanies({ page: 1, limit: 10 })
   * - getCompanies({ search: 'tech', industry: 'IT', city: 'Paris' })
   * - getCompanies({ industry: 'Finance', city: 'Lyon' })
   */
  async getCompanies(params?: { 
    page?: number; 
    limit?: number; 
    search?: string; 
    industry?: string;  // ✅ NOUVEAU : Filtre par secteur
    city?: string;      // ✅ NOUVEAU : Filtre par ville
  }) {
    const queryParams = new URLSearchParams();
    
    // 📊 PARAMÈTRES DE PAGINATION
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    
    // 🔍 PARAMÈTRES DE FILTRAGE
    if (params?.search) queryParams.append('search', params.search);
    if (params?.industry) queryParams.append('industry', params.industry);  // ✅ NOUVEAU
    if (params?.city) queryParams.append('city', params.city);              // ✅ NOUVEAU

    // 🌐 CONSTRUCTION DE L'ENDPOINT
    const endpoint = queryParams.toString() ? `/companies?${queryParams}` : '/companies';
    
    return this.request(endpoint);
  }

  async getCompany(id: number) {
    return this.request(`/companies/${id}`);
  }

  async getTopCompanies(limit: number = 3) {
    return this.request(`/stats/top-companies?limit=${limit}`);
  }

  async createCompany(companyData: {
    name: string;
    description: string;
    industry?: string;
    website?: string;
    city?: string;
    country?: string;
  }) {
    return this.request('/companies', {
      method: 'POST',
      body: JSON.stringify(companyData),
    });
  }

  async updateCompany(id: number, companyData: Partial<{
    name: string;
    description: string;
    industry: string;
    website: string;
    city: string;
    country: string;
  }>) {
    return this.request(`/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(companyData),
    });
  }

  async uploadCompanyLogo(id: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);
    
    return this.request(`/companies/${id}/logo`, {
      method: 'POST',
      body: formData,
    });
  }

  // Jobs
  async getJobs(params?: {
    page?: number;
    limit?: number;
    search?: string;
    location?: string;
    industry?: string;
    contract_type?: string;
    company?: string;
    minSalary?: string;
    experience?: string;
    workMode?: string;
    education?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('q', params.search);
    if (params?.location) queryParams.append('location', params.location);
    if (params?.industry) queryParams.append('industry', params.industry);
    if (params?.contract_type) queryParams.append('contract_type', params.contract_type);
    if (params?.company) queryParams.append('company', params.company);
    if (params?.minSalary) queryParams.append('minSalary', params.minSalary);
    if (params?.experience) queryParams.append('experience', params.experience);
    if (params?.workMode) queryParams.append('workMode', params.workMode);
    if (params?.education) queryParams.append('education', params.education);

    const endpoint = queryParams.toString() ? `/jobs?${queryParams}` : '/jobs';
    return this.request(endpoint);
  }

  async getJob(jobId: number) {
    return this.request(`/jobs/${jobId}`);
  }

  async updateJob(jobId: number, jobData: any) {
    return this.request(`/jobs/${jobId}`, {
      method: 'PUT',
      body: JSON.stringify(jobData),
    });
  }

  // Jobs CRUD
  async createJob(jobData: {
    title: string;
    description: string;
    location?: string;
    contract_type?: string;
    salary_min?: number;
    salary_max?: number;
    remote?: boolean;
    experience?: string;
    industry?: string;
    contract_duration?: string;
    working_time?: string;
    formation_required?: string;
    id_company?: number;
  }) {
    return this.request('/jobs', {
      method: 'POST',
      body: JSON.stringify(jobData),
    });
  }

  async updateJob(jobId: number, jobData: Partial<{
    title: string;
    description: string;
    location: string;
    contract_type: string;
    salary_min: number;
    salary_max: number;
    remote: boolean;
    experience: string;
    industry: string;
    contract_duration: string;
    working_time: string;
    formation_required: string;
  }>) {
    return this.request(`/jobs/${jobId}`, {
      method: 'PUT',
      body: JSON.stringify(jobData),
    });
  }

  async deleteJob(jobId: number) {
    return this.request(`/jobs/${jobId}`, {
      method: 'DELETE',
    });
  }

  // Applications
  async applyToJob(jobId: number) {
    return this.request('/applications', {
      method: 'POST',
      body: JSON.stringify({ id_job_offer: jobId }),
    });
  }

  async getMyApplications() {
    return this.request('/applications/my');
  }

  async getCompanyApplications(companyId: number, filters?: { status?: string; jobId?: number }) {
    const queryParams = new URLSearchParams();
    if (filters?.status) queryParams.append('status', filters.status);
    if (filters?.jobId) queryParams.append('jobId', filters.jobId.toString());
    
    const queryString = queryParams.toString();
    const url = `/applications/company/${companyId}${queryString ? `?${queryString}` : ''}`;
    
    return this.request(url);
  }

  // getJobApplications supprimé car inutilisé

  async updateApplicationStatus(jobId: number, status: string, additionalData?: any) {
    return this.request(`/applications/${jobId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, ...additionalData }),
    });
  }

  async updateApplicationStatusByCompany(jobId: number, status: string, additionalData?: any) {
    return this.request(`/applications/${jobId}/status/company`, {
      method: 'PUT',
      body: JSON.stringify({ status, ...additionalData }),
    });
  }

  // Nouvelles méthodes pour les actions my-applications
  async withdrawApplication(jobId: number) {
    return this.updateApplicationStatus(jobId, 'withdrawn');
  }

  async archiveApplication(jobId: number, isArchived: boolean = true) {
    // L'archivage ne change pas le statut, seulement le flag is_archived
    // On utilise une requête directe pour ne pas modifier le statut
    return this.request(`/applications/${jobId}/archive`, {
      method: 'PUT',
      body: JSON.stringify({ is_archived: isArchived }),
    });
  }

  async requestApplicationFeedback(jobId: number) {
    return this.request(`/applications/${jobId}/feedback-request`, {
      method: 'POST',
    });
  }

  async toggleApplicationBookmark(jobId: number, isBookmarked: boolean) {
    return this.request(`/applications/${jobId}/bookmark`, {
      method: 'PUT',
      body: JSON.stringify({ is_bookmarked: isBookmarked }),
    });
  }

  // Méthodes pour la gestion des documents
  async getApplicationDocuments(jobId: number) {
    return this.request(`/application-documents/${jobId}`);
  }

  async addApplicationDocument(jobId: number, documentType: string, fileName: string, fileUrl: string) {
    return this.request(`/application-documents/${jobId}`, {
      method: 'POST',
      body: JSON.stringify({
        document_type: documentType,
        file_name: fileName,
        file_url: fileUrl
      }),
    });
  }

  async deleteApplicationDocument(documentId: number) {
    return this.request(`/application-documents/${documentId}`, {
      method: 'DELETE',
    });
  }

  // Méthode pour uploader un fichier
  async uploadFile(file: File, fileType: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('file_type', fileType);

    const token = this.getToken();
    if (!token) {
      throw new Error('Token manquant');
    }

    const response = await fetch(`${this.baseUrl}/user-files/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Erreur lors de l\'upload');
    }

    return response.json();
  }

  async deleteApplication(jobId: number) {
    return this.request(`/applications/${jobId}`, {
      method: 'DELETE',
    });
  }

  async getApplicationStats() {
    return this.request('/applications/stats');
  }

  // Messages
  async sendMessage(messageData: {
    id_receiver: number;
    content: string;
  }) {
    return this.request('/messages', {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
  }

  async getConversations() {
    return this.request('/messages/conversations');
  }

  async getMessagesWithUser(userId: number) {
    return this.request(`/messages/${userId}`);
  }

  async markMessageAsRead(messageId: number) {
    return this.request(`/messages/${messageId}/read`, {
      method: 'PUT',
    });
  }

  async deleteMessage(messageId: number) {
    return this.request(`/messages/${messageId}`, {
      method: 'DELETE',
    });
  }

  // Saved Jobs
  async getSavedJobs() {
    return this.request('/saved-jobs');
  }

  async saveJob(jobId: number) {
    return this.request('/saved-jobs', {
      method: 'POST',
      body: JSON.stringify({ id_job_offer: jobId }),
    });
  }

  async unsaveJob(jobId: number) {
    return this.request(`/saved-jobs/${jobId}`, {
      method: 'DELETE',
    });
  }

  // User Files
  async uploadFile(file: File, fileType: 'pdf' | 'photo' | 'cv' | 'cover_letter') {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('file_type', fileType);

    // Récupérer le token depuis cookies
    const token = Cookies.get(TOKEN_COOKIE_KEY);

    return this.request('/user-files/upload', {
      method: 'POST',
      headers: {
        // Ne pas définir Content-Type pour FormData
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData,
    });
  }

  async getMyFiles() {
    return this.request('/user-files/me');
  }

  async deleteFile(fileId: number) {
    return this.request(`/user-files/${fileId}`, {
      method: 'DELETE',
    });
  }

  // MODIFICATION FRONTEND: Supprimer spécifiquement la photo de profil
  async deleteProfilePicture() {
    return this.request('/user-files/profile-picture', {
      method: 'DELETE',
    });
  }

  // Admin
  async getAdminDashboard() {
    return this.request('/admin/dashboard');
  }

  async getAdminUsers() {
    return this.request('/admin/users');
  }

  async getAdminCompanies() {
    return this.request('/admin/companies');
  }

  async getAdminJobs() {
    return this.request('/admin/jobs');
  }

  async banUser(userId: number, reason: string, duration: string) {
    return this.request(`/admin/users/${userId}/ban`, {
      method: 'POST',
      body: JSON.stringify({ reason, duration }),
    });
  }

  async banCompany(companyId: number, reason: string, duration: string) {
    return this.request(`/admin/companies/${companyId}/ban`, {
      method: 'POST',
      body: JSON.stringify({ reason, duration }),
    });
  }

  // ===== STATISTIQUES ENTREPRISE =====

  /**
   * Récupère les statistiques complètes du dashboard entreprise
   */
  async getCompanyDashboardStats() {
    return this.request('/company-stats/dashboard');
  }

  /**
   * Récupère les statistiques des offres d'emploi de l'entreprise
   */
  async getCompanyJobsStats() {
    return this.request('/company-stats/jobs');
  }

  /**
   * Récupère les statistiques des candidatures de l'entreprise
   */
  async getCompanyApplicationsStats() {
    return this.request('/company-stats/applications');
  }

  /**
   * Récupère les statistiques des entretiens de l'entreprise
   */
  async getCompanyInterviewsStats() {
    return this.request('/company-stats/interviews');
  }

  /**
   * Récupère les statistiques des embauches de l'entreprise
   */
  async getCompanyHiredStats() {
    return this.request('/company-stats/hired');
  }

  /**
   * Récupère les candidatures récentes de l'entreprise
   */
  async getCompanyRecentApplications() {
    return this.request('/company-stats/recent-applications');
  }

  /**
   * Récupère les offres actives de l'entreprise
   */
  async getCompanyActiveJobs() {
    return this.request('/company-stats/active-jobs');
  }

  /**
   * Récupère les entretiens à venir de l'entreprise
   */
  async getCompanyUpcomingInterviews() {
    return this.request('/company-stats/upcoming-interviews');
  }

  /**
   * Récupère toutes les offres d'emploi de l'entreprise (pour le dashboard - limité)
   */
  async getCompanyAllJobs() {
    return this.request('/company-stats/all-jobs');
  }

  /**
   * Récupère toutes les offres d'emploi de l'entreprise pour la page de gestion
   */
  async getCompanyAllJobsManagement() {
    return this.request('/company-stats/all-jobs-management');
  }

  // Logout
  async logout() {
    // Appeler la route de logout du backend
    await this.request('/auth/users/logout', {
      method: 'POST',
    });
    
    // Nettoyer le token côté client
    this.setToken(null);
  }

  async logoutCompany() {
    // Appeler la route de logout du backend pour les entreprises
    await this.request('/auth/companies/logout', {
      method: 'POST',
    });
    
    // Nettoyer le token côté client
    this.setToken(null);
  }

  // Mot de passe oublié
  async forgotPassword(email: string) {
    return this.request('/forgotten-password/request', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token: string, newPassword: string) {
    return this.request('/forgotten-password/reset', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    });
  }

  // Vérification du mot de passe actuel (pour les paramètres)
  async verifyCurrentPassword(currentPassword: string) {
    return this.request('/reset-password/verify', {
      method: 'POST',
      body: JSON.stringify({ currentPassword }),
    });
  }

  // Mise à jour du mot de passe (pour les paramètres)
  async updatePassword(currentPassword: string, newPassword: string) {
    return this.request('/reset-password/update', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  }

  // ========================================
  // MÉTHODES ADMIN
  // ========================================

  // Statistiques admin
  async getAdminStats() {
    return this.request('/admin/stats/dashboard');
  }

  async getAdminActivity() {
    return this.request('/admin/stats/activity');
  }

  // Gestion des utilisateurs
  async getAdminUsers(params?: { page?: number; limit?: number; search?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    
    const endpoint = queryParams.toString() ? `/admin/users?${queryParams}` : '/admin/users';
    return this.request(endpoint);
  }

  async createAdminUser(userData: any) {
    return this.request('/admin/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async updateAdminUser(userId: number, userData: any) {
    return this.request(`/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteAdminUser(userId: number) {
    return this.request(`/admin/users/${userId}`, {
      method: 'DELETE',
    });
  }

  async changeUserPassword(userId: number, newPassword: string) {
    return this.request(`/admin/users/${userId}/password`, {
      method: 'PUT',
      body: JSON.stringify({ newPassword }),
    });
  }

  // Gestion des entreprises
  async getAdminCompanies(params?: { page?: number; limit?: number; search?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    
    const endpoint = queryParams.toString() ? `/admin/companies?${queryParams}` : '/admin/companies';
    return this.request(endpoint);
  }

  async createAdminCompany(companyData: any) {
    return this.request('/admin/companies', {
      method: 'POST',
      body: JSON.stringify(companyData),
    });
  }

  async updateAdminCompany(companyId: number, companyData: any) {
    return this.request(`/admin/companies/${companyId}`, {
      method: 'PUT',
      body: JSON.stringify(companyData),
    });
  }

  async deleteAdminCompany(companyId: number) {
    return this.request(`/admin/companies/${companyId}`, {
      method: 'DELETE',
    });
  }

  // Gestion des offres d'emploi
  async getAdminJobs(params?: { page?: number; limit?: number; search?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    
    const endpoint = queryParams.toString() ? `/admin/jobs?${queryParams}` : '/admin/jobs';
    return this.request(endpoint);
  }

  async createAdminJob(jobData: any) {
    return this.request('/admin/jobs', {
      method: 'POST',
      body: JSON.stringify(jobData),
    });
  }

  async updateAdminJob(jobId: number, jobData: any) {
    return this.request(`/admin/jobs/${jobId}`, {
      method: 'PUT',
      body: JSON.stringify(jobData),
    });
  }

  async deleteAdminJob(jobId: number) {
    return this.request(`/admin/jobs/${jobId}`, {
      method: 'DELETE',
    });
  }

  // Gestion des candidatures
  async getAdminApplications(params?: { page?: number; limit?: number; search?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    
    const endpoint = queryParams.toString() ? `/admin/applications?${queryParams}` : '/admin/applications';
    return this.request(endpoint);
  }

  async updateAdminApplication(applicationId: string, applicationData: any) {
    return this.request(`/admin/applications/${applicationId}`, {
      method: 'PUT',
      body: JSON.stringify(applicationData),
    });
  }

  async deleteAdminApplication(applicationId: string) {
    return this.request(`/admin/applications/${applicationId}`, {
      method: 'DELETE',
    });
  }
}

// Instance singleton
export const apiClient = new ApiClient(API_BASE_URL);

// Types pour les réponses API
export interface User {
  id_user: number;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  bio_pro?: string;
  city?: string;
  website?: string;
  country?: string;
  connexion_index?: number;
  profile_views?: number;
  applies_index?: number;
  private_visibility: boolean;
  created_at: string;
  role: string;
}

export interface Company {
  id_company: number;
  name: string;
  description: string;
  website?: string;
  created_at: string;
  industry?: string;
  employees_number?: string;
  recruiter_firstname?: string;
  recruiter_phone?: string;
  recruiter_mail?: string;
  recruiter_lastname?: string;
  city?: string;
  zip_code?: string;
  country?: string;
}

export interface JobOffer {
  id_job_offer: number;
  title: string;
  description: string;
  location: string;
  contract_type: string;
  published_at: string;
  salary_min?: number;
  salary_max?: number;
  salary?: number;
  remote?: string;
  experience?: string;
  industry?: string;
  contract_duration?: string;
  working_time?: string;
  formation_required?: string;
  id_company: number;
  company?: Company;
}

export interface Application {
  id_user: number;
  id_job_offer: number;
  application_date: string;
  status: string;
  user?: User;
  job_offer?: JobOffer;
}

export interface Message {
  id_message: number;
  content: string;
  send_at: string;
  id_receiver: number;
  id_sender: number;
  sender?: User;
  receiver?: User;
}

export interface UserFile {
  id_user_files: number;
  file_type: string;
  file_url: string;
  uploaded_at: string;
  id_user: number;
}

export interface SavedJob {
  id_user: number;
  id_job_offer: number;
  saved_at: string;
  job_offer?: JobOffer;
}
