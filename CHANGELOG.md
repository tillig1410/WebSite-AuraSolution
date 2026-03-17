# Changelog — Alfred Website

Toutes les modifications notables du projet sont documentées ici.
Format basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/).

---

## [0.3.0] — 2026-03-17

### Ajouté
- **Images réelles** : intégration de deux visuels générés (voyageur + logo Alfred)
- **Logo** dans le header et le footer (remplace l'icône Bot générique)
- **Photo hero** : image d'un voyageur communiquant avec Alfred dans la section hero
- Overlay de chat animé sur l'image hero
- Nouvelles sections : FAQ, Comment ça marche, Témoignages (social proof)
- `public/images/` — dossier d'assets statiques

### Modifié
- **Thème** : conversion complète en mode clair uniquement (suppression du dark mode)
- **Palette de couleurs** : nouvelle charte claire — fond blanc chaud, amber foncé (#primary), violet contrasté (#accent)
- **Header** : fond légèrement opaque au repos, ombre portée au scroll
- **Hero** : remplacement du mockup chat par l'image réelle avec overlay
- Couleurs hardcodées adaptées pour fond clair : `emerald-400` → `emerald-600`, `purple-400` → `purple-600`, `rose-400` → `rose-600`
- Orbs de fond plus subtils pour ne pas surcharger le thème clair

---

## [0.2.0] — 2026-03-17

### Ajouté
- Site Alfred complet avec Next.js 16 + shadcn/ui
- Header sticky avec navigation
- Section Hero avec mockup de chat
- Section Fonctionnalités (features overview)
- Barre des canaux (WhatsApp, Messenger, Telegram, SMS)
- Section Tarifs avec 3 plans (Starter, Essentiel, Pro)
- CTA Banner
- Footer multicolonne
- Pages : `/a-propos`, `/contact`, `/plans/[slug]`
- Thème "luxury dark midnight" (oklch)
- Animations float et pulse-glow

### Modifié
- Correction des séquences Unicode → caractères UTF-8 natifs

---

## [0.1.0] — 2026-03-17

### Ajouté
- Initialisation du projet Next.js avec TypeScript
- Configuration Tailwind CSS + shadcn/ui
- Structure de base du projet
