/**
 * Composant ThemeProvider - Organism
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique du thème
 * - Open/Closed : Extensible via props
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { type ThemeProviderProps } from "next-themes";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
