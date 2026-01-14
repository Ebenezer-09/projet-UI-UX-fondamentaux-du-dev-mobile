# E-Casier Judiciaire Mobile UI

Interface mobile moderne pour les demandes de casier judiciaire en ligne. Une application React + TypeScript construite avec Vite et déployable sur iOS, Android et Web via Capacitor.

## Vue d'ensemble

E-Casier Judiciaire est une application mobile complète conçue pour faciliter les demandes de casier judiciaire en ligne au Burkina Faso. L'interface utilisateur est intuitive, accessible et offre une expérience utilisateur fluide sur tous les appareils mobiles.

### Caractéristiques principales

- Interface mobile responsive et optimisée
- Demande de casier judiciaire en quelques étapes
- Suivi en temps réel des demandes
- Gestion des documents numériques
- Historique des bulletins téléchargés
- Support multilingue
- Design moderne avec animations fluides
- Compatibilité complète iOS/Android via Capacitor

## Technologies utilisées

### Frontend
- React 18.3.1
- TypeScript
- Vite 6.3.5
- Tailwind CSS 4.1.12
- Motion (animations)
- Lucide React (icônes)

### UI Components
- Radix UI (composants accessibles)
- shadcn/ui (système de design)
- Material-UI

### Native
- Capacitor (React Native alternative)
- Capacitor Android
- Gradle 8.11.1

### Outils et dépendances
- React Hook Form (gestion formulaires)
- Date-fns (manipulation dates)
- Recharts (graphiques)
- React DnD (drag & drop)
- Sonner (notifications toast)

## Installation

### Prérequis

- Node.js 18 ou supérieur
- npm 9 ou supérieur
- Java JDK 21 (pour compilation Android)
- Android SDK (pour builds Android)

### Étapes d'installation

Cloner le repository et installer les dépendances:

```bash
git clone <repository-url>
cd Ecasierjudiciairemobileui-main
npm install
```

## Développement

### Démarrer le serveur de développement

```bash
npm run dev
```

Le serveur sera disponible sur http://localhost:5173

### Structure du projet

```
src/
├── app/
│   ├── App.tsx                 # Composant principal
│   ├── components/
│   │   ├── MobileFrame.tsx     # Cadre mobile (web uniquement)
│   │   ├── ProgressSteps.tsx   # Indicateur de progression
│   │   ├── screens/            # Écrans principaux
│   │   │   ├── SplashScreen.tsx
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── UserFormScreen.tsx
│   │   │   ├── DocumentUploadScreen.tsx
│   │   │   ├── PaymentScreen.tsx
│   │   │   ├── TrackingScreen.tsx
│   │   │   └── DownloadScreen.tsx
│   │   ├── ui/                 # Composants réutilisables
│   │   └── figma/              # Composants Figma
│   └── styles/                 # Styles globaux
├── main.tsx                    # Point d'entrée
└── index.html                  # HTML principal
```

## Build et Déploiement

### Build Web

Créer une version de production pour le web:

```bash
npm run build
```

Les fichiers compilés seront dans le dossier `dist/`

### Build Android APK

#### Configuration initiale

L'application a déjà été configurée avec Capacitor. Pour reconstruire:

```bash
# Reconstruire les assets web
npm run build

# Copier les assets dans Android
cp -r dist/* android/app/src/main/assets/public/

# Builder l'APK debug
cd android
./gradlew assembleDebug

# Pour APK release (signing requis)
./gradlew assembleRelease
```

#### Installer sur un appareil Android

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

### Configuration Capacitor

Le fichier `capacitor.config.json` contient:
- appId: com.example.ecasier
- appName: EcasierJudiciaire
- webDir: dist (où les assets web sont buildés)

## Architecture

### Composants principaux

1. **MobileFrame** - Wrapper visuel pour l'aperçu web (caché en natif)
2. **Screens** - Écrans navigables (Splash, Home, Form, Upload, Payment, Tracking, Download)
3. **UI Components** - Composants réutilisables Radix/shadcn
4. **Styles** - Configuration Tailwind CSS et thème global

### Flux de navigation

```
SplashScreen (3 sec)
    ↓
HomeScreen
    ├─ Nouvelle demande → UserFormScreen → DocumentUploadScreen → PaymentScreen
    ├─ Suivre demande → TrackingScreen
    ├─ Mes documents → DownloadScreen
    └─ Aide & Support → Information
```

## Configuration Tailwind CSS

Tailwind CSS v4 est intégré via @tailwindcss/vite avec configuration automatique. Aucune configuration PostCSS supplémentaire n'est nécessaire.

## Gestion d'état

L'application utilise React Hooks et React Context pour la gestion d'état. Pour les besoins futurs, envisager Redux ou Zustand si la complexité augmente.

## Accessibilité

- Composants Radix UI pour accessibilité WCAG 2.1
- Support complet du clavier
- Contraste des couleurs optimisé
- Labels sémantiques HTML

## Performance

- Code splitting via Vite
- Lazy loading des écrans
- Images optimisées
- Minification CSS/JS en production
- Gestion des dépendances optimisée

## Résolution des problèmes

### Java 21 requis pour Android

Si vous avez une erreur "invalid source release: 21":

```bash
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64
```

### Erreurs de dépendances Kotlin

Si Gradle échoue avec des classes Kotlin dupliquées, le build.gradle est pré-configuré avec une résolution de version forcée pour kotlin-stdlib 1.8.22.

### App-debug.apk introuvable

Les APK buildés sont situés dans:
```
android/app/build/outputs/apk/debug/app-debug.apk
android/app/build/outputs/apk/release/app-release.apk
```

## Contribuer

1. Créer une branche feature (git checkout -b feature/AmazingFeature)
2. Committer les changements (git commit -m 'Add AmazingFeature')
3. Pousser vers la branche (git push origin feature/AmazingFeature)
4. Créer une Pull Request

## Licences

Ce projet utilise:
- Composants shadcn/ui sous licence MIT (voir ATTRIBUTIONS.md)
- Photographies Unsplash sous licence Unsplash (voir ATTRIBUTIONS.md)

Consulter ATTRIBUTIONS.md pour les détails complets.

## Support

Pour les problèmes ou questions:
1. Vérifier la section "Résolution des problèmes"
2. Consulter la documentation officielle Capacitor: https://capacitorjs.com
3. Consulter les docs Tailwind CSS: https://tailwindcss.com
4. Consulter les docs Radix UI: https://www.radix-ui.com

## Statut du projet

En développement actif. Prêt pour les déploiements debug et test sur Android.

## Roadmap

- Support iOS via Capacitor
- Intégration backend API
- Authentification utilisateur
- Push notifications
- Offline support
- Tests unitaires et E2E
- Optimisations performance
- Analytics et monitoring

---

Construit avec React, TypeScript, Vite et Capacitor pour une expérience mobile native optimale.
