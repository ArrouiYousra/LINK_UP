/**
 * Types pour les entreprises
 * Respect des principes SOLID et DRY
 */

import { ReactNode } from "react";

export interface Company {
  id_company: string;
  name: string;
  description: string;
  website?: string;
  created_at?: string;
  // Champs optionnels pour l'UI (non fournis par le backend)
  sector?: string;
  category?: string;
  locations?: string;
  employees?: string;
  offers?: number;
  logo?: string;
  logoColor?: string;
  image?: string;
}

export interface CompanyFilter {
  id: string;
  label: string;
}
