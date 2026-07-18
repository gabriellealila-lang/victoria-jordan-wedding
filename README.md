# Victoria & Jordan — Invitation de mariage digitale

Démonstration premium d'un site d'invitation de mariage, construit
avec Next.js (App Router), React, TypeScript, Tailwind CSS v4,
Framer Motion, GSAP et Lenis.

## Site complet

Le site est désormais 100% complet :

- Écran de chargement animé (monogramme, compteur, transition rideau)
- Hero (entrée orchestrée, indicateur de scroll)
- Countdown (compte à rebours animé jusqu'au jour J)
- Notre histoire (mot de bienvenue + frise chronologique du couple)
- Galerie (grille de photos + lightbox)
- Programme (déroulé du jour en timeline)
- Localisation (adresse, carte intégrée, itinéraire)
- Dress code (palette de couleurs suggérée)
- Cadeaux (cagnotte lune de miel, coordonnées bancaires copiables)
- RSVP (formulaire react-hook-form avec validation et état de succès)
- FAQ (accordéon)
- Footer (monogramme, remerciements, hashtag)

## Démarrer en local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Personnaliser pour un autre client

Toutes les informations spécifiques au couple (prénoms, date, lieu,
textes) sont centralisées dans `src/data/wedding.ts`. Modifier ce
fichier suffit à adapter le site sans toucher aux composants.

La palette et les typographies sont définies dans
`src/app/globals.css` (`:root` et `@theme inline`).

## À brancher avant mise en production

- **RSVP** (`src/components/sections/Rsvp.tsx`) : la soumission est
  simulée (`setTimeout`). Remplacer `onSubmit` par un appel à votre
  API (route Next.js, Airtable, Google Sheets, etc.).
- **Galerie** (`src/data/wedding.ts` → `gallery.photos`) : remplacer
  `src: null` par le chemin des photos réelles du client une fois
  disponibles (ex. `/gallery/photo-1.jpg` dans `public/`).
- **Carte** (`src/data/wedding.ts` → `location`) : mettre à jour
  `mapsEmbedSrc` et `mapsDirectionsHref` avec l'adresse exacte du lieu.
