/**
 * Types pour les entreprises
 * Respect des principes SOLID et DRY
 */

import { ReactNode } from "react";

export interface Company {
  id: string;
  name: string;
  sector: string;
  category: string;
  locations: string;
  employees: string;
  offers: number;
  logo: string;
  logoColor: string;
  image: string;
}

export interface CompanyFilter {
  id: string;
  label: string;
}
