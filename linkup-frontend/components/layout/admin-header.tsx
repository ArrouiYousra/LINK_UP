/**
 * Header Admin - LinkUp
 * Navigation spécifique pour les administrateurs
 * Respect des principes SOLID :
 * - Single Responsibility : Navigation unique pour admin
 * - Open/Closed : Extensible via composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useUserType } from "@/hooks/use-user-type";
import { 
  Shield, 
  Users, 
  Building2, 
  Briefcase, 
  FileText, 
  BarChart3, 
  Settings,
  LogOut,
  Menu,
  X,
  Home,
  Activity,
  Zap
} from "lucide-react";

const adminNavItems = [
  {
    href: "/admin-dashboard",
    label: "Dashboard",
    icon: BarChart3,
    description: "Vue d'ensemble"
  },
  {
    href: "/admin-dashboard/users",
    label: "Utilisateurs",
    icon: Users,
    description: "Gestion des utilisateurs"
  },
  {
    href: "/admin-dashboard/companies",
    label: "Entreprises",
    icon: Building2,
    description: "Gestion des entreprises"
  },
  {
    href: "/admin-dashboard/jobs",
    label: "Offres d'emploi",
    icon: Briefcase,
    description: "Gestion des offres"
  },
  {
    href: "/admin-dashboard/applications",
    label: "Candidatures",
    icon: FileText,
    description: "Gestion des candidatures"
  },
  {
    href: "/admin-dashboard/analytics",
    label: "Analytics",
    icon: Activity,
    description: "Statistiques avancées"
  }
];

export function AdminHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { isAdmin } = useUserType();

  const handleLogout = async () => {
    await logout();
  };

  const isActive = (href: string) => {
    if (href === "/admin-dashboard") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo et titre */}
          <div className="flex items-center gap-4">
            <Link href="/admin-dashboard" className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <img 
                  src="/assets/reallogo.png" 
                  alt="LinkUp" 
                  className="h-8 w-auto"
                />
                <div className="h-6 w-px bg-gray-300"></div>
                <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Shield className="h-5 w-5 text-white" />
                </div>
              </div>
              <div>
                <Typography variant="h3" className="font-bold text-gray-900 text-lg">
                  Administration
                </Typography>
                <Typography variant="xs" className="text-muted-foreground">
                  Panel de contrôle
                </Typography>
              </div>
            </Link>
            
            <Badge className="bg-blue-100 text-blue-800">
              <Shield className="h-3 w-3 mr-1" />
              Admin
            </Badge>
          </div>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={active ? "default" : "ghost"}
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden lg:inline">{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </nav>

          {/* Actions utilisateur */}
          <div className="flex items-center gap-4">
            {/* Retour au site principal */}
            <Link href="/">
              <Button variant="outline" size="sm">
                <Home className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Site principal</span>
              </Button>
            </Link>

            {/* Menu mobile */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>

            {/* Déconnexion */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-red-600 hover:text-red-700"
            >
              <LogOut className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Déconnexion</span>
            </Button>
          </div>
        </div>

        {/* Menu mobile */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="py-4 space-y-1">
              {adminNavItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        active
                          ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <div>
                        <Typography variant="sm" className="font-medium">
                          {item.label}
                        </Typography>
                        <Typography variant="xs" className="text-muted-foreground">
                          {item.description}
                        </Typography>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}

export default AdminHeader;
