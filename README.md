# FLEX SHOP — Marketplace Gaming Digital (Togo, XOF)

> Plateforme de marketplace de jeux vidéo / produits digitaux (top-up, achats en jeu, paiements mobiles, exécution de commandes).
> **Marché prioritaire : Togo (Franc CFA — XOF).** Architecture multi-jeu et multi-fournisseur dès la conception (ce n'est pas un projet Free Fire uniquement).

---

## Statut du projet

- **Branche :** `main`
- **Dernier commit :** `4f637ed` — "feat(flex-shop): socle complet de la marketplace gaming — build, tests et adapters en mode test"
- **Build :** `npx next build` — **exit 0 (OK)**
- **Types :** `tsc --noEmit` — **propre**
- **Tests :** `npm test` (vitest) — **37/37 réussis** sur 4 fichiers
- **Dernier push :** en attente (remote GitHub non configuré depuis cette session)

---

## 1. Présentation

FLEX SHOP est une marketplace digitale pour joueurs. Un client choisit un jeu, un produit (diamants, crédits, passes, etc.), saisit son identifiant joueur, paie via un prestataire de paiement (PSP), et la commande passe en exécution (fulfillment) après confirmation serveur du paiement.

**Principes fondateurs (non négociables) :**
- Multi-jeu / multi-fournisseur dès la conception.
- Pas de faux identifiants API en production. Quand les vrais identifiants manquent, une intégration **en mode test clairement identifiée** est créée.
- **Jamais de fausse vérification. Pas de pseudo inventé.** Un UID Free Fire non confirmé par l'API externe retourne `found: false` et `nickname: ""`.
- **Un retour navigateur n'est jamais une preuve de paiement.** Une commande n'est marquée payée que après confirmation serveur valide.
- **Aucun secret dans GitHub ni dans le code frontend** (pas de clés API, pas de service role key côté client).
- Aucune donnée de production détruite. Migrations contrôlées avec sauvegardes.
- Aucune décision irréversible sur données, paiements réels, commandes ou identifiants commerciaux sans validation.

---

## 2. Stack technique

| Couche | Technologie | Version | Rôle |
|--------|-------------|---------|------|
| Framework | Next.js | 16.5.3 | App Router, Turbopack, SSR |
| UI | React | 19.3.1 | Interface utilisateur |
| Styling | Tailwind CSS | 4.3.3 | CSS utility-first |
| Composants | shadcn/ui | — | Boutons, inputs, cartes, dialogs, etc. |
| I18n | next-intl | 4.17.5 | FR (défaut) + EN |
| Auth / DB / Storage | Supabase | — | Auth, PostgreSQL, RLS, helpers `is_admin()` / `is_support()` |
| Formulaires | react-hook-form + zod | 7.94.0 / 4.6.7 | Validation schémas |
| État client | zustand | 5.1.1 | Panier, thème |
| Icônes | lucide-react | 1.97.0 | Icônes UI |
| Notifications | sonner | 2.0.8 | Toasts |
| Requêtes serveur | @tanstack/react-query | 5.109.0 | Cache et synchronisation serveur |
| Tests | vitest + jsdom + testing-library | 5.1.2 | Unitaires et intégration |

**Dépendances de développement :** `vite` ^6 (requis par vitest 5), `@vitejs/plugin-react` ^4, `@testing-library/*`, `eslint`, `eslint-config-next`, `typescript` ^5.

---

## 3. Structure du dépôt

```
flex-shop/
├── README.md                      # Ce fichier — référence du projet
├── next.config.ts                 # Config Next.js (next-intl plugin, pas de cacheComponents/partialPrefetching)
├── tsconfig.json                  # TypeScript strict
├── package.json                   # Dépendances et scripts
├── .env.example                   # Template d'environnement (copier en .env localement, NE JAMAIS commit .env)
├── components.json                # Config shadcn/ui
├── middleware.ts                  # Middleware : refresh cookies Supabase + détection locale i18n + préfixage des chemins
├── src/
│   ├── app/
│   │   ├── [locale]/              # Toutes les pages sont sous préfixe de locale (/fr, /en)
│   │   │   ├── page.tsx           # Accueil (hero, features, produits vedettes, CTA)
│   │   │   ├── not-found.tsx      # 404 résiliente (params peut être undefined)
│   │   │   ├── games/page.tsx     # Liste des jeux (recherche, filtre, grille)
│   │   │   ├── games/[gameSlug]/page.tsx   # Détail d'un jeu (informations, produits sidebar)
│   │   │   ├── games/[gameSlug]/[productSlug]/page.tsx  # Détail produit (galerie, prix, formulaire ID joueur, acheter)
│   │   │   ├── auth/login/page.tsx
│   │   │   ├── auth/signup/page.tsx
│   │   │   ├── auth/reset-password/page.tsx
│   │   │   ├── checkout/page.tsx  # Panier de commande (résumé, infos joueur, moyens de paiement, conditions — bouton désactivé en mode démo)
│   │   │   ├── orders/page.tsx    # Liste des commandes (client)
│   │   │   ├── profile/page.tsx   # Profil (informations personnelles, sécurité)
│   │   │   ├── support/page.tsx   # Support (ouvrir un ticket, chat IA, FAQ)
│   │   │   ├── faq/page.tsx       # FAQ (accordéon client, composant FAQItem)
│   │   │   ├── transactions/page.tsx  # Historique transactions (top-up, paiement, remboursement)
│   │   │   ├── notifications/page.tsx # Liste des notifications
│   │   │   ├── support/tickets/page.tsx # Tickets de support
│   │   │   ├── ai/chat/page.tsx   # Chat IA (TEST MODE — réponses simulées, clé ANTHROPIC_API_KEY requise pour le vrai)
│   │   │   ├── ai/chat/Chat.tsx   # Composant du chat IA
│   │   │   └── admin/
│   │   │       ├── layout.tsx     # Sidebar admin (12 modules), protégée par requireAdmin()
│   │   │       ├── page.tsx       # Dashboard admin (stats, commandes récentes)
│   │   │       ├── orders/page.tsx        # Commandes (données démo)
│   │   │       ├── payments/page.tsx      # Paiements (données démo)
│   │   │       ├── providers/page.tsx     # Fournisseurs (bannière mode test)
│   │   │       └── fulfillment/page.tsx   # Jobs d'exécution (données démo)
│   │   │       (catalog, games, users, support, analytics, notifications, settings = "Bientôt")
│   │   ├── actions/               # Server actions (auth, orders, payments, lookup)
│   │   │   ├── auth.ts            # login, signup, logout
│   │   │   ├── orders.ts          # createOrder
│   │   │   ├── payments.ts        # initiatePayment, confirmPayment
│   │   │   └── lookup.ts          # lookupPlayer
│   │   └── api/
│   │       ├── payments/test-checkout/route.ts   # Checkout de test (mode test uniquement)
│   │       ├── webhooks/cinetpay/route.ts        # Webhook CinetPay (HMAC vérifié)
│   │       ├── webhooks/paygate/route.ts         # Stub PayGate
│   │       └── webhooks/mixx/route.ts            # Stub Mixx
│   ├── i18n/
│   │   ├── request.ts             # Config next-intl request (imports statiques fr.json/en.json, locale depuis cookie/accept-language/fr)
│   │   ├── server.ts              # getTranslations / getTranslationsNamespace (pas de namespace hardcodé — JSON plat à la racine)
│   │   └── routing.ts             # Routing next-intl (locales fr + en, default fr)
│   ├── i18n.ts                    # (fichier racine si présent)
│   ├── lib/
│   │   ├── utils.ts               # cn(), formatAmount(), generateIdempotencyKey(), maskEmail(), maskUid(), slugify()
│   │   ├── supabase/
│   │   │   ├── client.ts          # createBrowserClient() (navigateur uniquement)
│   │   │   ├── server.ts          # createServerClient() (cookies côté serveur, async)
│   │   │   ├── service.ts         # createServiceClient() (clé service role, contourne RLS, serveur uniquement)
│   │   │   ├── auth.ts            # getCurrentUser(), requireAdmin(), requireSupport(), signOut()
│   │   │   └── database.types.ts  # Types complets (30 tables, enums, is_admin / is_support)
│   │   ├── payments/
│   │   │   ├── adapter.ts         # Interface PaymentAdapter + types (Initiate / Verify / Refund / Webhook)
│   │   │   ├── test-adapter.ts    # TestPaymentAdapter — clairement mode test, jamais live
│   │   │   ├── cinetpay-adapter.ts # CinetPayAdapter — live si CINETPAY_SECRET_KEY, sinon test mode
│   │   │   └── factory.ts         # createPaymentAdapter(provider)
│   │   └── providers/
│   │       └── lookup/
│   │           ├── adapter.ts     # Interface LookupAdapter
│   │           ├── freefire-adapter.ts # FreeFireLookupAdapter — API externe, pas de faux pseudos
│   │           └── factory.ts     # createLookupAdapter(provider)
│   ├── hooks/
│   │   ├── use-toast.ts           # Hook sonner
│   │   └── ...                    # Autres hooks
│   ├── stores/
│   │   ├── cart.ts                # État du panier (zustand)
│   │   └── theme.ts               # État du thème (zustand)
│   ├── components/
│   │   ├── ui/                    # shadcn/ui (button, input, card, badge, label, separator, dialog, ...)
│   │   ├── navigation/            # Navbar, locale-switcher
│   │   └── ...
│   ├── messages/
│   │   ├── fr.json                # Dictionnaire français (~830 lignes)
│   │   └── en.json                # Dictionnaire anglais (~830 lignes)
│   └── tests/
│       └── setup.ts               # Importe @testing-library/jest-dom
├── src/tests/                     # Fichiers de test (voir section Tests)
│   ├── lib/utils.test.ts
│   ├── lib/payments/test-adapter.test.ts
│   ├── lib/payments/cinetpay-adapter.test.ts
│   └── lib/providers/lookup/freefire-adapter.test.ts
├── supabase/
│   ├── migrations/
│   │   ├── 0001_initial_schema.sql   # Schéma complet (enums, 30 tables)
│   │   └── 0002_rls_and_helpers.sql  # is_admin()/is_support(), RLS sur 8 tables
│   └── seed/
│       └── 001_reference_data.sql    # Données de référence (devises XOF/USD/EUR, pays, jeux, produits, fournisseurs DÉSACTIVÉS)
├── vitest.config.ts               # Config vitest (jsdom, globals, setupFiles)
├── FLEX_SHOP_ARCHITECTURE.md      # Décisions d'architecture
├── FLEX_SHOP_BACKLOG.md           # Backlog des fonctionnalités
└── FLEX_SHOP_DATABASE.sql         # Schéma SQL de référence
```

> Aucun dossier `node_modules/`, `.next/` ou fichier `.env` réel n'est commit. Seul `.env.example` est versionné.

---

## 4. Scripts disponibles

```bash
npm run dev      # Lance le serveur de développement Next.js (Turbopack)
npm run build    # Build de production Next.js
npm run start    # Lance le serveur de production (après build)
npm run lint     # Vérification ESLint
npm test         # Lance la suite vitest (vitest run)
```

---

## 5. Configuration requise (`.env.example`)

Copier `.env.example` en `.env` à la racine et renseigner les vraies valeurs pour la production. **Ne jamais committer `.env`.**

Variables principales :
- `NEXT_PUBLIC_SUPABASE_URL` — URL du projet Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — clé anonyme publique Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — clé service role (serveur uniquement, contourne RLS)
- `CINETPAY_SECRET_KEY` — clé secrète CinetPay (si absente → mode test)
- `CINETPAY_WEBHOOK_SECRET` — secret de webhook CinetPay
- `ANTHROPIC_API_KEY` — clé Anthropic pour le chat IA (si absente → mode test simulée)
- `NEXT_PUBLIC_APP_URL` — URL publique de l'application

Le middleware protège le démarrage sans credentials : si `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` sont absents, l'application démarre avec un message de configuration au lieu de planter (pas de faux identifiants).

---

## 6. Internationalisation (i18n)

- **Locales :** `fr` (défaut) + `en`
- **Résolution de la locale :** cookie `NEXT_LOCALE` > en-tête `accept-language` > `fr`
- **Fichiers de messages :** `src/messages/fr.json` et `src/messages/en.json` (structure plate à la racine, pas de namespace `common` imbriqué)
- **Utilisation côté serveur :** `getTranslations()` depuis `src/i18n/server.ts`
- **Toutes les pages sous `[locale]/`** ont un `generateStaticParams()` retournant `[{locale:"fr"},{locale:"en"}]` pour le prerendering.

---

## 7. Authentification et autorisation

- **Clients Supabase :**
  - `createBrowserClient()` — navigateur uniquement (`src/lib/supabase/client.ts`)
  - `createServerClient()` — cookies côté serveur (`src/lib/supabase/server.ts`)
  - `createServiceClient()` — clé service role, contourne RLS, **serveur uniquement** (`src/lib/supabase/service.ts`)
- **Helpers auth :** `getCurrentUser()`, `requireAdmin()`, `requireSupport()`, `signOut()` (`src/lib/supabase/auth.ts`)
- **Middleware :** rafraîchit les cookies d'auth Supabase et gère la locale.
- **Routes admin :** protégées par `requireAdmin()`. Les modules non encore implémentés affichent "Bientôt".
- **MFA admin :** prévu dans l'architecture (à implémenter).

---

## 8. Paiements — sécurité et mode test

### Architecture
Trois services distincts : **lookup** (recherche joueur), **purchase** (achat produit), **payment** (paiement). L'interface `PaymentAdapter` (`src/lib/payments/adapter.ts`) définit : `initiate`, `verify`, `refund`, `webhookHandler`, `isTestMode`.

### Adaptateurs
| Adaptateur | Fichier | Comportement |
|------------|---------|--------------|
| `TestPaymentAdapter` | `src/lib/payments/test-adapter.ts` | Toujours en mode test. Génère de faux refs, succès systémique, jamais live. URL de checkout factice `/api/payments/test-checkout?ref=...` |
| `CinetPayAdapter` | `src/lib/payments/cinetpay-adapter.ts` | Live si `CINETPAY_SECRET_KEY` configuré, sinon bascule sur `TestPaymentAdapter`. HMAC webhook à implémenter (placeholder actuel) |
| Factory | `src/lib/payments/factory.ts` | `createPaymentAdapter(provider)` |

### Règles de sécurité (contractuelles)
1. **Aucun faux identifiant API en production.** Quand les vrais identifiants sont indisponibles → intégration mode test clairement identifiée.
2. **Jamais de simulation de vérification réelle.** Ni de pseudo inventé.
3. **Le retour navigateur n'est jamais une preuve de paiement.** Une commande n'est marquée payée qu'après confirmation serveur valide (`verify` côté serveur).
4. **Aucun secret dans GitHub ni dans le frontend.**
5. **Idempotency keys** sur commandes, paiements et jobs de fulfillment (`generateIdempotencyKey()`).
6. **Rate limiting** à prévoir sur les endpoints sensibles.

---

## 9. Lookup fournisseur — Free Fire

- **Adaptateur :** `src/lib/providers/lookup/freefire-adapter.ts` (`FreeFireLookupAdapter`)
- **Interface :** `LookupAdapter` (`lookup`, `isTestMode`)
- **Mode test (pas d'`apiKey`) :** retourne `found: false`, `nickname: ""`, `confirmed: false`. **Jamais de pseudo inventé.**
- **Mode live :** appelle l'API externe de lookup. Retourne le pseudo uniquement si l'API confirme que l'UID existe (`found: true` + `nickname`). En cas d'erreur réseau ou réponse non-ok → `found: false`, ne jette pas d'exception.
- Factory : `createLookupAdapter(provider)`.

---

## 10. Base de données — Supabase

### Schéma
Fichier `supabase/migrations/0001_initial_schema.sql` :
- Enums : `PaymentStatus`, `OrderStatus`, `FulfillmentStatus`, devises, rôles, etc.
- 30 tables (utilisateurs, jeux, produits, commandes, paiements, transactions, notifications, tickets, fulfillment jobs, audit, etc.)
- Idempotency keys, soft delete, append-only audit.

### RLS et helpers
Fichier `supabase/migrations/0002_rls_and_helpers.sql` :
- Fonctions SQL `is_admin()` et `is_support()`
- Policies RLS sur 8 tables

### Seed
Fichier `supabase/seed/001_reference_data.sql` :
- Devises (XOF, USD, EUR), pays, jeux, produits
- Fournisseurs **désactivés** par défaut (à activer avec de vrais identifiants)

### Types TypeScript
Générés dans `src/lib/supabase/database.types.ts` (Database completo, 30 tables + enums).

---

## 11. Tests (vitest)

### Configuration
- `vitest.config.ts` : environnement `jsdom`, `globals: true`, `setupFiles: ./src/tests/setup.ts`, include `**/*.{test,spec}.?(c|m)[jt]s?(x)`, exclude `node_modules`, `dist`, `.next`, `supabase`.
- `src/tests/setup.ts` : importe `@testing-library/jest-dom`.
- Script : `npm test` → `vitest run`.

### Fichiers de test (4 fichiers, 37 tests, tous passés)

| Fichier | Ce qui est testé |
|---------|------------------|
| `src/lib/utils.test.ts` | `cn`, `formatAmount`, `generateIdempotencyKey`, `maskEmail`, `maskUid`, `slugify` |
| `src/lib/payments/test-adapter.test.ts` | Test mode clairement identifié, checkout factice, verify/refund/webhook succès systémique (test flows uniquement) |
| `src/lib/payments/cinetpay-adapter.test.ts` | Fallback test mode sans clé, live mode via `fetch` mocké, statuts non-succès → `PENDING` (jamais `SUCCEEDED`) |
| `src/lib/providers/lookup/freefire-adapter.test.ts` | Pas de faux pseudos, `found: false` en mode test et sur erreurs réseau/API |

### À venir (étape 9 du cahier des charges)
Tests pour les critères d'acceptance AT-01..AT-20 : actions serveur, pages, RLS, flux paiement → fulfillment, idempotency.

---

## 12. Pages et fonctionnalités (état actuel)

### Publiques (client)
- [x] Accueil
- [x] Liste des jeux
- [x] Détail jeu
- [x] Détail produit (formulaire ID joueur, acheter)
- [x] Login / Signup / Reset password
- [x] Checkout (coque mock — bouton "commander" désactivé en l'absence de confirmation serveur réelle)
- [x] Commandes (liste)
- [x] Profil
- [x] Support (ouvrir ticket, chat IA, FAQ)
- [x] FAQ (accordéon)
- [x] Transactions
- [x] Notifications
- [x] Tickets de support
- [x] Chat IA (TEST MODE — documenté, `ANTHROPIC_API_KEY` requise pour le vrai)
- [x] 404

### Admin (protégé par `requireAdmin()`)
- [x] Dashboard
- [x] Commandes (données démo)
- [x] Paiements (données démo)
- [x] Fournisseurs (bannière mode test)
- [x] Fulfillment (données démo)
- [ ] Catalogue (Bientôt)
- [ ] Jeux (Bientôt)
- [ ] Utilisateurs (Bientôt)
- [ ] Support (Bientôt)
- [ ] Analytics (Bientôt)
- [ ] Notifications (Bientôt)
- [ ] Paramètres (Bientôt)

---

## 13. Sécurité — rappel des contraintes utilisateur

Ces règles sont **contractuelles** et doivent être respectées à chaque modification :

> 1. Ne jamais mettre de faux identifiants API en production. Quand les identifiants réels ne sont pas disponibles, créer une intégration en mode test clairement identifiée.
> 2. Ne jamais simuler une vérification réelle. Ne jamais inventer de pseudo.
> 3. Un retour du navigateur ne constitue jamais une preuve suffisante de paiement. Ne jamais marquer une commande comme payée sans confirmation serveur valide.
> 4. Ne jamais inclure de secrets dans GitHub ou dans le code frontend.
> 5. Ne détruire aucune donnée de production. Effectuer les migrations de manière contrôlée et prévoir les sauvegardes nécessaires.
> 6. Ne jamais prendre de décision irréversible concernant les données, les paiements réels, les commandes ou les identifiants commerciaux sans les validations nécessaires.

### Bonnes pratiques à appliquer
- Toujours utiliser `createServerClient()` / `createServiceClient()` côté serveur, jamais la clé service role dans un composant client.
- Vérifier la signature HMAC des webhooks de paiement avant d'agir.
- Utiliser des idempotency keys pour toute mutation financière.
- Valider les schémas avec zod (v4 : utiliser `validated.error.issues`).
- Ne jamais stocker de secrets dans `src/messages/`, `src/components/` ou tout fichier commit.

---

## 14. Comment lancer le projet

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer l'environnement
cp .env.example .env
# Remplir les vraies valeurs (ou laisser en mode test pour le développement)

# 3. Lancer en développement
npm run dev

# 4. Lancer les tests
npm test

# 5. Build de production
npm run build

# 6. Vérifier les types
npx tsc --noEmit
```

---

## 15. Roadmap / suite du travail

| Étape | Contenu | Statut |
|-------|---------|--------|
| 1 | Audit du dépôt | ✅ Terminé |
| 2 | Architecture cible | ✅ Définie |
| 3 | Fondation (Next.js, deps, Supabase, auth, middleware) | ✅ Terminé |
| 4 | Base de données (migrations, seed, RLS) | ✅ Terminé |
| 5 | Refonte UX/UI (pages publiques, client, admin, support) | ✅ Core terminé ; modules restants "Bientôt" |
| 6 | Backend (actions, paiements, providers, fulfillment, support, IA, admin APIs) | ✅ Core terminé |
| 7 | Features commerciaux (catalog, checkout, payments, fulfillment) | ✅ Core terminé |
| 8 | IA (chatbot FR/EN, FAQ, tickets) | ✅ Terminé (mode test documenté) |
| 9 | Tests (unit/intégration/e2e pour AT-01..AT-20) | 🔄 En cours (37 tests unitaires passés) |
| 10 | Documentation (.env.example, docs techniques, rapport ops) | 🔄 Ce README en cours |

### Priorités immédiates pour la suite
1. **Push sur GitHub** : le dépôt distant `https://github.com/Igor9944/Flx-Shop-Saas.git` n'a pas encore reçu le commit `4f637ed` (bloqué par permission auto-mode durant cette session).
2. **Tests supplémentaires** : actions serveur, pages, règles RLS, flux paiement→fulfillment, idempotency.
3. **Modules admin restants** : catalogue, jeux, utilisateurs, support, analytics, notifications, paramètres.
4. **Webhooks CinetPay** : implémenter la vraie vérification HMAC (actuellement placeholder).
5. **Vrais PSP et fournisseurs** : activer les fournisseurs dans le seed avec des identifiants réels (jamais commit).
6. **Documentation technique + rapport d'opérations**.
7. **MFA admin** et **rate limiting** sur les endpoints sensibles.

---

## 16. Convention de commit

Les commits doivent suivre le format :

```
type(scope): description

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
```

Types : `feat`, `fix`, `docs`, `test`, `refactor`, `security`, `chore`.

---

## 17. Auteurs

- **Product Owner :** utilisateur du projet (Togo, marché XOF)
- **Implémentation technique :** Claude Code (Anthropic) — assistant de développement

---

*Ce fichier est la référence vivante du projet. Il doit être mis à jour à chaque changement d'architecture, de stack, ou de contrat de sécurité.*