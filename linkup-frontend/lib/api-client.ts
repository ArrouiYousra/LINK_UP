/**
 * Client API centralisé pour LinkUp
 * Gère toutes les requêtes vers le backend
 */

import Cookies from 'js-cookie';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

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
    
    // Récupérer le token depuis localStorage
    const token = localStorage.getItem('token');
    console.log(`🌐 Request to ${endpoint}, token:`, token ? 'présent' : 'manquant');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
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
        console.error('Non-JSON response:', text);
        throw new Error(`Le serveur a retourné du HTML au lieu de JSON. Vérifiez que le backend est démarré sur ${this.baseURL}`);
      }
      
      const data = await response.json();

      if (!response.ok) {
        console.error(`Error response from ${endpoint}:`, data);
        throw new Error(data.error || data.message || `HTTP error! status: ${response.status}`);
      }

      return {
        success: true,
        data: data,
      };
    } catch (error) {
      console.error('API Error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Une erreur est survenue',
      };
    }
  }

  // Méthodes utilitaires avec localStorage (temporaire)
  setToken(token: string | null) {
    console.log('🔧 setToken appelé avec:', token ? 'token présent' : 'token null');
    if (token) {
      // Stocker le token dans localStorage
      localStorage.setItem('token', token);
      console.log('✅ Token stocké dans localStorage');
    } else {
      // Supprimer le token
      localStorage.removeItem('token');
      console.log('🗑️ Token supprimé de localStorage');
    }
    this.token = token;
  }

  getToken() {
    // Récupérer le token depuis localStorage
    const token = localStorage.getItem('token') || null;
    console.log('🔍 getToken retourne:', token ? 'token présent' : 'token null');
    return token;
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
    console.log('🚀 Tentative de connexion avec:', credentials.email);
    const response = await this.request('/auth/users/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    console.log('🔍 Login response complète:', JSON.stringify(response, null, 2));

    // Gérer le token avec js-cookie
    if (response.success && response.data?.token) {
      console.log('🔑 Token reçu:', response.data.token);
      this.setToken(response.data.token);
      console.log('💾 Token stocké, vérification:', this.getToken());
    } else {
      console.log('❌ Pas de token dans la réponse:', response);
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
    // Récupérer l'ID de l'entreprise depuis le token JWT
    const token = this.getToken();
    if (!token) {
      return {
        success: false,
        error: 'Token manquant'
      };
    }
    
    try {
      // Décoder le token JWT pour récupérer l'ID de l'entreprise
      const payload = JSON.parse(atob(token.split('.')[1]));
      const companyId = payload.sub; // Le backend utilise 'sub' pour l'ID de l'entreprise
      
      return this.request(`/companies/${companyId}`);
    } catch (error) {
      return {
        success: false,
        error: 'Token invalide'
      };
    }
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
  async getCompanies(params?: { page?: number; limit?: number; search?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);

    const endpoint = queryParams.toString() ? `/companies?${queryParams}` : '/companies';
    return this.request(endpoint);
  }

  async getCompany(id: number) {
    return this.request(`/companies/${id}`);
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

  // Jobs
  async getJobs(params?: {
    page?: number;
    limit?: number;
    search?: string;
    location?: string;
    industry?: string;
    contract_type?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('q', params.search);
    if (params?.location) queryParams.append('location', params.location);
    if (params?.industry) queryParams.append('industry', params.industry);
    if (params?.contract_type) queryParams.append('contract_type', params.contract_type);

    const endpoint = queryParams.toString() ? `/jobs?${queryParams}` : '/jobs';
    return this.request(endpoint);
  }

  async getJob(id: number) {
    return this.request(`/jobs/${id}`);
  }

  async createJob(jobData: {
    title: string;
    description: string;
    location: string;
    contract_type: string;
    id_company: number;
    salary_min?: number;
    salary_max?: number;
    remote?: string;
    experience?: string;
    industry?: string;
  }) {
    return this.request('/jobs', {
      method: 'POST',
      body: JSON.stringify(jobData),
    });
  }

  async updateJob(id: number, jobData: Partial<{
    title: string;
    description: string;
    location: string;
    contract_type: string;
    salary_min: number;
    salary_max: number;
    remote: string;
    experience: string;
    industry: string;
  }>) {
    return this.request(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(jobData),
    });
  }

  async deleteJob(id: number) {
    return this.request(`/jobs/${id}`, {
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

  async getJobApplications(jobId: number) {
    return this.request(`/applications/job/${jobId}`);
  }

  async updateApplicationStatus(jobId: number, status: string) {
    return this.request(`/applications/${jobId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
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
  async uploadFile(file: File, fileType: 'pdf' | 'photo') {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('file_type', fileType);

    return this.request('/user-files/upload', {
      method: 'POST',
      headers: {
        // Ne pas définir Content-Type pour FormData
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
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

  // Logout
  logout() {
    this.setToken(null);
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
