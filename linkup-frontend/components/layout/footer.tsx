/**
 * Composant Footer - Organism
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique du pied de page
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Typography } from "@/components/ui/typography";
import { 
  Linkedin, 
  Twitter, 
  Github, 
  Mail, 
  Phone, 
  MapPin 
} from "lucide-react";

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Entreprise",
      links: [
        { label: "À propos", href: "/about" },
        { label: "Carrières", href: "/careers" },
        { label: "Presse", href: "/press" },
        { label: "Blog", href: "/blog" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "Recrutement", href: "/recruitment" },
        { label: "Formation", href: "/training" },
        { label: "Conseil", href: "/consulting" },
        { label: "Outils", href: "/tools" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Centre d'aide", href: "/help" },
        { label: "Contact", href: "/contact" },
        { label: "Statut", href: "/status" },
        { label: "API", href: "/api" },
      ],
    },
    {
      title: "Légal",
      links: [
        { label: "Confidentialité", href: "/privacy" },
        { label: "Conditions", href: "/terms" },
        { label: "Cookies", href: "/cookies" },
        { label: "RGPD", href: "/gdpr" },
      ],
    },
  ];

  const socialLinks = [
    { icon: Linkedin, href: "https://linkedin.com/company/linkup", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/linkup", label: "Twitter" },
    { icon: Github, href: "https://github.com/linkup", label: "GitHub" },
  ];

  return (
    <footer className={`bg-muted/50 border-t ${className}`}>
      <Container>
        <div className="py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section - Logo uniquement */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-48 w-48 flex items-center justify-center">
                  <img 
                    src="/assets/reallogo.png" 
                    alt="LinkUp Logo" 
                    className="h-42 w-42 object-contain"
                  />
                </div>
              </div>
              <Typography variant="muted" className="mb-4">
                La plateforme qui connecte les talents aux opportunités. 
                Trouvez votre prochain emploi ou recrutez les meilleurs profils.
              </Typography>
              
              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>contact@linkup.com</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>+33 6 95 49 35 23</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Toulouse, France</span>
                </div>
              </div>
            </div>

            {/* Footer Sections */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <Typography variant="h6" className="mb-4">
                  {section.title}
                </Typography>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Footer */}
          <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center">
            <Typography variant="small" className="text-muted-foreground">
              © {currentYear} LinkUp. Tous droits réservés.
            </Typography>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              {socialLinks.map((social) => (
                <Link
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export { Footer };
