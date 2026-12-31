# FLEX SHOP - Architecture technique V1

## 1. Decision d'architecture

- **Modele:** monolithe modulaire Next.js App Router, avec modules separes par domaine.
- **Data:** PostgreSQL/Supabase, avec Row Level Security (RLS).
- **Auth:** Supabase Auth; verification e-mail obligatoire; MFA obligatoire pour l'administrateur.
- **Async:** pgmq/Supabase Queues, Edge Functions ou workers; aucun appel fournisseur synchrone depuis le checkout.
- **Paiements:** Payment Engine avec adaptateurs interchangeables.
- **Fournisseurs:** Provider Aggregator avec adaptateurs, mapping produits, quotes, lookup, purchase et polling/webhooks.
- **Livraison:** machines a etats separees pour paiement, fulfillment, e-mail et support.
- **Hebergement:** Vercel pour Next.js, Supabase pour Auth/PostgreSQL/Storage/Queues.

**Statut:** les fournisseurs et paiements restent [ASSUMPTION: a contractualiser]. Aucun fournisseur reel ni secret n'est configure.

## 2. Frontiere des modules

```mermaid
flowchart LR
  WEB[Next.js Web + Admin] --> AUTH[Identity & Access]
  WEB --> CAT[Catalog]
  WEB --> ORD[Checkout & Orders]
  ORD --> PAY[Payment Engine]
  ORD --> FLF[Fulfillment]
  PAY --> PSP[PSP / Mobile Money]
  FLF --> PRV[Provider Aggregator]
  PRV --> API[APIs Fournisseurs]
  WEB --> SUP[Support & AI]
  ADM[Admin & Audit] --> CAT
  ADM --> PAY
  ADM --> PRV
  ADM --> SUP
  FLF --> MAIL[Email Transactionnel]
  ALL[Tous les modules] --> AUD[Audit / Logs]
```

| Module | Responsabilites principales |
|---|---|
| Identity & Access | Profils, roles, MFA, sessions et controle d'autorisation |
| Catalog | Jeux, categories, produits, variantes, pays, prix et snapshots |
| Checkout & Orders | Commande, validation dynamique, UID/pseudo, devis et creation atomique |
| Payments | Adaptateurs PSP, webhooks verifies, reconciliation, remboursements |
| Provider Aggregator | Catalogue, quotes, lookup UID, achats, polling et webhooks |
| Fulfillment | File durable, idempotence, retries, dead-letter et livraison |
| Support & AI | Tickets, FAQ bilingue, outils IA strictement en lecture |
| Admin & Audit | Console, rapports, journal append-only, alertes et exports |
| Notifications | E-mails transactionnels, recus, notifications in-app |

## 3. Parcours critique: achat direct-topup

```mermaid
sequenceDiagram
  participant C as Client
  participant W as Next.js
  participant DB as Supabase
  participant P as Payment Provider
  participant F as Provider Aggregator

  C->>W: UID + denomination
  W->>F: Lookup UID
  F-->>W: Pseudo
  W-->>C: Confirmation explicite du pseudo
  C->>W: Confirme pseudo
  W->>DB: Creer order PENDING_PAYMENT
  W->>P: Initier paiement
  P-->>W: pending + reference
  P-->>W: Webhook signe
  W->>DB: Verifier signature/ID/montant/devise
  W->>DB: SUCCEEDED atomique + job fulfillable
  DB->>F: Enqueuer livraison
  F-->>DB: pending/success/failed
  DB-->>C: Statut transparent
```

**Invariant:** aucune livraison tant que le paiement n'est pas `SUCCEEDED`; toute tentative fournisseur utilise une cle d'idempotence unique.

## 4. Etats et transitions

### Commande

```mermaid
stateDiagram-v2
  [*] --> DRAFT
  DRAFT --> PENDING_PAYMENT
  PENDING_PAYMENT --> PAYMENT_FAILED
  PENDING_PAYMENT --> PAID
  PAID --> FULFILLMENT_QUEUED
  FULFILLMENT_QUEUED --> PROCESSING
  PROCESSING --> DELIVERED
  PROCESSING --> FULFILLMENT_FAILED
  PROCESSING --> REVIEW_REQUIRED
  FULFILLMENT_FAILED --> REFUND_PENDING
  REFUND_PENDING --> REFUNDED
  DRAFT --> CANCELLED
  PENDING_PAYMENT --> CANCELLED
```

Le paiement, le fulfillment, l'e-mail et le ticket restent des etats distincts.

## 5. Contrats internes principaux

### ProviderAdapter

```ts
interface ProviderAdapter {
  syncCatalog(): Promise<CatalogItem[]>;
  getQuote(mappingId: string, quantity: number): Promise<Quote>;
  lookupPlayer(input: PlayerLookupInput): Promise<PlayerLookupResult>;
  purchaseTopUp(order: FulfillmentRequest): Promise<ProviderAttempt>;
  purchaseCode(order: FulfillmentRequest): Promise<ProviderAttempt>;
  getStatus(providerReference: string): Promise<ProviderStatus>;
  cancelOrRefund?(reference: string): Promise<ProviderRefundResult>;
}
```

### PaymentAdapter

```ts
interface PaymentAdapter {
  initiate(input: PaymentRequest): Promise<PaymentInitiation>;
  verifyWebhook(request: WebhookRequest): Promise<VerifiedPaymentEvent>;
  getStatus(providerReference: string): Promise<PaymentStatus>;
  refund?(input: RefundRequest): Promise<RefundResult>;
}
```

Les reponses externes sont stockees apres redaction; les secrets restent hors du front-end, des logs et de la base applicative visible.

## 6. Base de donnees

Le schema PostgreSQL de reference est fourni dans [FLEX_SHOP_DATABASE.sql](./FLEX_SHOP_DATABASE.sql).

Principes:
- immuabilite des snapshots de commande;
- identifiants UUID;
- references uniques et cles d'idempotence;
- timestamps UTC;
- statut enum ou CHECK explicites;
- RLS sur toutes les donnees client sensibles;
- soft delete pour catalogue;
- append-only pour audit et evenements.

## 7. Securite et conformite

- RLS + verification serveur sur chaque route sensible.
- MFA admin et re-authentification pour remboursement, re-livraison, changement fournisseur et secret.
- HMAC/signature webhook, timestamp, montant, devise, reference et event ID.
- Paiement/server verification avant fulfillment.
- Cles API en coffre a secrets; codes cadeaux chiffres au repos.
- Rate limit sur lookup UID, checkout, connexion et resend e-mail.
- Masque des donnees personnelles et codes dans logs, traces et IA.
- Sauvegardes, restauration teste, journal immuable et exports controles.

## 8. API recommandee

| Domaine | Routes principales |
|---|---|
| Auth | `POST /api/auth/signup`, `/verify`, `/login`, `/reset` |
| Catalog | `GET /api/catalog/...`, `GET /api/products/[slug]` |
| Player | `POST /api/player/lookup`, `POST /api/player/confirm` |
| Checkout | `POST /api/orders`, `GET /api/orders/[id]` |
| Payment | `POST /api/payments/initiate`, `POST /api/webhooks/payments/[provider]` |
| Fulfillment | `POST /api/webhooks/providers/[provider]`, workers internes |
| Support | `POST /api/tickets`, `GET /api/tickets/[id]`, `/messages` |
| Admin | `/api/admin/{games,categories,products,providers,payments,orders}` |

Toutes les mutations sensibles sont server-side avec rate limiting, CSRF/session controls et autorisation explicite.

## 9. Structure de dossiers cible

```text
src/
  app/
  components/
  modules/
    identity/
    catalog/
    checkout/
    payments/
    providers/
    fulfillment/
    support/
    admin/
  lib/
    db/
    auth/
    queues/
    adapters/
  types/
supabase/
  migrations/
  functions/
  seed/
tests/
  unit/
  integration/
  e2e/
```

## 10. Environnements

- **Local:** mocks, fixtures anonymisees, secrets fictifs.
- **Staging:** PSP/fournisseurs sandbox, comptes test et transactions nulles.
- **Production:** secrets distincts, alertes, sauvegardes, debit limite et procedure incident.

## 11. Questions ouvertes avant production

1. Prestation paiement retenue: PayGate, Mixx direct ou CinetPay.
2. Fournisseur contractuel direct-topup/lookup Free Fire.
3. Fournisseur contractuel de vouchers/e-mails Free Fire.
4. Hebergeur e-mail transactionnel et nom de domaine.
5. Grille de marge, frais paiement et politique remboursement.
6. Preuve juridique de distribution des produits.
