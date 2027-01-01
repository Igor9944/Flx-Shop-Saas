# 🎨 FLEX SHOP — Design Figma Appliqué

**Thème :** Electric Blue & Carbon Circuit  
**Date :** 2027-01-01  
**Status :** ✅ Appliqué sur tout le site

---

## 🖼️ Identité visuelle (depuis Figma)

### Logo
- **Format :** 3D bleu métallique avec éclair + manette de jeu
- **Texte :** "FLEX SHOP" en dégradé bleu
- **Sous-titre :** "GAMING & DIGITAL MARKETPLACE"
- **Variantes :** Thème clair (fond blanc) + Thème sombre (fond carbone)
- **Fichiers :** `/public/images/flex-shop-logo-light.jpg`, `flex-shop-logo-dark.jpg`

### Palette de couleurs

| Élément | Couleur | Usage |
|---------|---------|-------|
| **Blue Electric** | `#2563eb` (blue-600) | Boutons primaires, accents |
| **Cyan Neon** | `#0ea5e9` (sky-500) | Liens, badges, icônes |
| **Carbon Dark** | `#0a0e14` (slate-950) | Fond sombre, hero |
| **Circuit Blue** | `#3b82f6/0.08` | Lignes de circuit tech |
| **Glow Blue** | `#2563eb/0.3` | Ombres portées néon |
| **White** | `#ffffff` | Thème clair, textes |

---

## 🎯 Design System appliqué

### 1. Variables CSS (`globals.css`)

**Thème sombre (Carbon Circuit) :**
- Fond : `hsl(214 33% 7%)` — Noir carbone profond
- Cartes : `hsl(214 30% 10%)` — Légèrement plus clair
- Bordures : `hsl(215 22% 18%)` — Subtiles
- Texte : `hsl(210 40% 98%)` — Blanc cassé

**Thème clair :**
- Fond : `hsl(210 20% 98%)` — Blanc cassé
- Cartes : `hsl(0 0% 100%)` — Blanc pur
- Primaire : `hsl(221 83% 53%)` — Bleu électrique

### 2. Classes utilitaires FLEX SHOP

| Classe | Effet |
|--------|-------|
| `.fs-gradient-primary` | Dégradé bleu → cyan |
| `.fs-gradient-hero` | Fond hero avec radials bleus |
| `.fs-circuit-bg` | Pattern circuit board |
| `.fs-card-hover` | Lift + glow bleu au hover |
| `.fs-btn-primary` | Bouton bleu avec glow |
| `.fs-btn-secondary` | Bouton bordé avec hover |
| `.fs-card` | Carte arrondie avec bordure |
| `.fs-input` | Input clean avec focus ring |
| `.fs-neon-glow` | Ombre néon intense |
| `.fs-glass` | Glassmorphism (blur + transparence) |
| `.fs-neon-pulse` | Animation pulsation néon |

### 3. Animations

- `fade-in` — Apparition douce
- `slide-up` — Glissement vers le haut
- `scale-in` — Zoom d'entrée
- `neon-pulse` — Pulsation de glow bleu (2s)
- `animate-ping` — Point pulsant (badge statut)

---

## 📄 Pages modifiées

### Navbar (`navbar.tsx`)
- ✅ Fond glassmorphism `bg-background/80 backdrop-blur-lg`
- ✅ Pattern circuit en overlay `fs-circuit-bg opacity-30`
- ✅ Bordure bleue subtile `border-blue-500/10`
- ✅ Bouton login avec glow `shadow-blue-600/30`

### Footer (`footer.tsx`)
- ✅ Fond carbon `bg-slate-950`
- ✅ Pattern circuit `fs-circuit-bg opacity-20`
- ✅ Ligne néon en haut `via-blue-500/40`
- ✅ Textes slate-400 avec hover sky-400
- ✅ Badges colorés (Togo·XOF bleu, FR/EN vert)
- ✅ Sections avec icônes sky-400 (Gamepad2, Headphones, Zap)

### Page d'accueil (`page.tsx`)

**Hero Section :**
- ✅ 3 orbes de glow (bleu, cyan, bleu clair)
- ✅ Pattern circuit `opacity-60`
- ✅ Ligne néon en haut `via-blue-400/50`
- ✅ Badge avec point pulsant animé `animate-ping`
- ✅ Search bar glassmorphism `bg-slate-900/90 backdrop-blur-xl`
- ✅ Chips avec glow au hover

**Category Strip :**
- ✅ Fond carbon `bg-slate-950/50`
- ✅ Cartes avec fond `bg-slate-900/50`
- ✅ Icônes `bg-blue-600/20` → `bg-blue-600` au hover
- ✅ Glow sur les icônes au hover

**Featured Games :**
- ✅ Bordures `border-blue-500/10`
- ✅ Overlay bleu au hover `from-blue-950/90`
- ✅ Badges plateforme `border-blue-500/30 text-sky-300`
- ✅ Ombres `shadow-blue-950/30`

**Featured Products :**
- ✅ Fond `bg-slate-950/30`
- ✅ Bordures `border-blue-500/10`

**How it Works :**
- ✅ Cartes avec glow orb caché qui apparaît au hover
- ✅ Icônes `shadow-blue-600/30`

**Trust Strip :**
- ✅ Fond gradient `from-blue-500/5 to-cyan-500/5`
- ✅ Bordures `border-blue-500/20`
- ✅ Icônes `text-blue-500 dark:text-sky-400`

### ProductCard (`product-card.tsx`)
- ✅ Bordure `border-blue-500/10`
- ✅ Overlay bleu au hover `from-blue-950/70`
- ✅ Badges `border-blue-500/30 bg-slate-950/80`
- ✅ Badge populaire `bg-blue-600 shadow-blue-600/40`
- ✅ Bouton "Choisir" avec glow au hover

---

## 🎮 Style Gaming appliqué

### Effets visuels
- **Circuit board pattern** — Lignes tech bleues sur fond sombre
- **Neon glow** — Ombres bleues/cyan sur les éléments interactifs
- **Glassmorphism** — Blur + transparence sur navbar, search bar
- **Gradient overlays** — Bleu sur les images au hover
- **Pulsing dots** — Indicateurs de statut animés
- **Lift on hover** — Translation Y + glow sur les cartes

### Typographie
- **Titres** : Bold, tracking-tight
- **Labels** : Uppercase, tracking-wider, small
- **Prix** : Bold, tracking-tight, grand
- **Mono** : Pour les références (FLEX-XXXX)

### Interactions
- **Hover sur cartes** : Lift -3px + glow bleu
- **Hover sur boutons** : Glow intensifié + scale 0.98 au clic
- **Hover sur liens** : Couleur sky-400
- **Focus** : Ring bleu 2px

---

## 📱 Responsive

- **Mobile** : Layout vertical, navigation drawer
- **Tablet** : 2 colonnes
- **Desktop** : 3-4 colonnes, sidebar admin

---

## ✅ Checklist Design Figma

- [x] Logo intégré (light + dark variants)
- [x] Palette Electric Blue & Carbon Circuit
- [x] Navbar glassmorphism + circuit
- [x] Footer carbon avec néon
- [x] Hero avec orbes de glow
- [x] Cartes avec effets néon
- [x] Boutons avec glow bleu
- [x] Pattern circuit board
- [x] Animations (pulse, fade, slide)
- [x] Glassmorphism (navbar, search)
- [x] Badges colorés cohérents
- [x] Typographie gaming (bold, tracking)
- [x] Hover effects partout
- [x] Responsive mobile-first
- [x] Thème clair et sombre

---

## 🚀 Résultat

Le site FLEX SHOP arbore maintenant un design **gaming tech professionnel** cohérent avec la maquette Figma :

- **Thème sombre par défaut** : Carbon circuit avec accents néon bleu
- **Thème clair disponible** : Toggle via le bouton dans la navbar
- **Effets visuels** : Glow, glassmorphism, circuit patterns, animations
- **Cohérence** : Mêmes couleurs, effets et animations sur toutes les pages

**Prochaine étape :** Peaufiner les détails visuels selon tes retours ! 🎮
