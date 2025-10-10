# Composants Spécifiques LinkUp

Ce dossier contient les composants spécifiques au domaine métier de LinkUp, organisés selon les principes de l'Atomic Design.

## 🧩 Composants Disponibles

### PrivacyHero
Composant hero pour la page de préférences de confidentialité.

```tsx
import { PrivacyHero } from "@/components/specific/privacy-hero";

<PrivacyHero 
  title="Préférences de confidentialité"
  subtitle="Contrôlez vos données"
  description="Gérez vos préférences de confidentialité..."
  onSavePreferences={() => console.log('Sauvegarder')}
  onResetToDefaults={() => console.log('Réinitialiser')}
/>
```

### PrivacySection
Section de préférences avec switches et descriptions.

```tsx
import { PrivacySection } from "@/components/specific/privacy-section";

const preferences = [
  {
    id: "analytics",
    title: "Données d'analyse",
    description: "Collecte de données anonymes...",
    enabled: true,
    required: true
  }
];

<PrivacySection
  title="Collecte de données"
  description="Contrôlez quelles données sont collectées..."
  preferences={preferences}
  onPreferenceChange={(id, enabled) => console.log(id, enabled)}
/>
```

### PrivacyNotifications
Hook personnalisé pour les notifications de préférences.

```tsx
import { usePrivacyPreferenceNotifications } from "@/components/specific/privacy-notifications";

const { 
  notifyPreferencesSaved, 
  notifyPreferencesReset,
  notifyPreferenceChanged 
} = usePrivacyPreferenceNotifications();

// Utilisation
notifyPreferencesSaved();
notifyPreferencesReset();
notifyPreferenceChanged("Notifications email", true);
```

## 🎯 Principes Respectés

- **SOLID** : Chaque composant a une responsabilité unique
- **DRY** : Réutilisabilité maximale via props et composition
- **KISS** : Interface simple et intuitive
- **Clean Code** : Code lisible avec JSDoc complet
- **Responsive** : Design mobile-first avec TailwindCSS

## 🔧 Types TypeScript

Tous les composants sont entièrement typés avec des interfaces exportées dans `/types/index.ts` :

```tsx
import type { 
  PrivacyPreference, 
  PrivacyPreferences,
  PrivacySectionProps,
  PrivacyHeroProps 
} from "@/types";
```

## 📱 Responsive Design

Tous les composants sont optimisés pour :
- **Mobile** : < 640px
- **Tablet** : 640px - 1024px  
- **Desktop** : > 1024px

## 🎨 Personnalisation

Les composants acceptent des props `className` pour la personnalisation :

```tsx
<PrivacySection 
  className="border-primary/20 bg-primary/5"
  // ... autres props
/>
```

## 🚀 Prochaines Étapes

- [ ] Composants pour les profils utilisateur
- [ ] Composants pour les offres d'emploi
- [ ] Composants pour le réseau social
- [ ] Composants pour les notifications
- [ ] Composants pour les paramètres
