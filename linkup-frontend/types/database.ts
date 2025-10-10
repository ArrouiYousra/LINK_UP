/**
 * Types de base de données pour LinkUp
 * Structure simplifiée pour le parcours candidat
 */

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  password_hash: string;
  role_id: string;
  created_at: Date;
  updated_at: Date;
}

export interface Role {
  id: string;
  name: 'candidate' | 'recruiter' | 'admin';
  created_at: Date;
}

export interface UserProfile {
  user_id: string;
  profile_picture?: string;
  banner_picture?: string;
  bio?: string; // max 200 caractères
  description?: string; // description plus longue
  skills: string[]; // array de compétences
  location?: string;
  job_title?: string;
  experience_level?: 'Junior' | 'Intermédiaire' | 'Senior';
  portfolio_link?: string;
  linkedin_link?: string;
  availability: boolean; // disponible pour un emploi ?
  created_at: Date;
  updated_at: Date;
}

// Types pour les formulaires
export interface RegisterFormData {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface ProfileFormData {
  profile_picture?: string;
  banner_picture?: string;
  bio?: string;
  description?: string;
  skills: string[];
  location?: string;
  job_title?: string;
  experience_level?: 'Junior' | 'Intermédiaire' | 'Senior';
  portfolio_link?: string;
  linkedin_link?: string;
  availability: boolean;
}

// Types pour l'état de l'application
export interface AuthState {
  user: User | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Types pour les réponses API
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface LoginResponse {
  user: User;
  profile: UserProfile | null;
  token: string;
}

export interface RegisterResponse {
  user: User;
  message: string;
}
