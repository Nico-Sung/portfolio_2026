# Portfolio 2026

Portfolio créatif moderne construit avec Next.js, TypeScript, Tailwind CSS et Framer Motion.

## 🚀 Technologies

- **Next.js 16** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS utilitaire
- **Framer Motion** - Bibliothèque d'animations
- **Lucide React** - Icônes

## 📁 Structure du projet

```
portfolio_2026/
├── app/                    # App Router Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── globals.css        # Styles globaux
├── components/
│   ├── ui/                # Composants UI réutilisables
│   │   ├── CustomCursor.tsx
│   │   ├── Marquee.tsx
│   │   └── ProjectPreview.tsx
│   └── sections/          # Sections de la page
│       ├── Navigation.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Projects.tsx
│       ├── Experience.tsx
│       ├── Skills.tsx
│       └── Footer.tsx
├── data/                  # Données statiques
│   ├── projects.ts
│   ├── experiences.ts
│   └── skills.ts
├── hooks/                 # Hooks personnalisés
│   ├── useTheme.ts
│   └── useCursor.ts
├── lib/                   # Utilitaires
│   └── theme.ts
└── types/                 # Types TypeScript
    └── index.ts
```

## 🎨 Fonctionnalités

- ✨ Animations fluides avec Framer Motion
- 🌓 Mode sombre/clair avec persistance
- 🖱️ Curseur personnalisé
- 📱 Design responsive
- 🎯 Prévisualisation des projets au survol
- ⚡ Performance optimisée avec Next.js

## 🛠️ Installation

```bash
# Installer les dépendances
pnpm install

# Lancer le serveur de développement
pnpm dev

# Build de production
pnpm build

# Démarrer le serveur de production
pnpm start
```

## 📝 Notes

- Le projet utilise `pnpm` comme gestionnaire de paquets
- Les animations sont optimisées pour les performances
- Le thème est persistant via localStorage
- Le curseur personnalisé est désactivé sur mobile

## 🔧 Configuration

Les thèmes (couleurs) sont configurables dans `lib/theme.ts`. Les données (projets, expériences, compétences) sont modifiables dans le dossier `data/`.
