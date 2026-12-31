# FLEX SHOP - Backlog de mise en oeuvre V1

## Epic 1 - Validation commerciale

- **P0** Obtenir RCCM, marque/domaine et eligibilite des comptes marchands.
- **P0** Contractualiser un PSP pour Flooz/Mixx.
- **P0** Contractualiser un fournisseur Free Fire direct-topup avec lookup UID.
- **P0** Contractualiser un fournisseur de vouchers Free Fire par e-mail.
- **P0** Valider les regions, taxes, frais, remboursements et SLA.

## Epic 2 - Socle technique

- Initialiser Next.js App Router + TypeScript.
- Installer Tailwind, shadcn/ui, Supabase et le schema de base.
- Implementer Supabase Auth, verification e-mail et reset.
- Implementer roles, RLS, session, MFA admin et middleware.
- Ajouter FR/EN, pays Togo, routes publiques et logs de base.
- Ajouter CI, migrations, tests unitaires et staging.

## Epic 3 - Catalogue et administration

- CRUD jeux, categories, produits, pays, variantes et prix.
- Controle d'etat: brouillon, actif, indisponible, suspendu, archive.
- Validation region/fournisseur/mode de livraison avant publication.
- Snapshots historiques de produits et prix.
- Gestion visuels, recherche, SEO et pages dynamiques.
- Tableau de bord et logs administrateur.

## Epic 4 - Checkout Free Fire

- Filtre dynamique UID/serveur/e-mail selon la fiche.
- Validation UID cote serveur.
- Lookup via adapter partenaire autorise.
- Ecran de confirmation pseudo.
- Blocage du paiement sans lookup exploitable ni confirmation.
- Snapshot UID/pseudo dans la commande.
- Tests AT-06 a AT-08.

## Epic 5 - Paiements Togo

- Payment Engine et adaptateur de prestataire retenu.
- Initiation avec reference unique, montant, devise et idempotence.
- Webhook HMAC, verification S2S et reconciliation.
- Etats pending/success/failure/expired.
- Deduplication webhook et retries.
- Remboursement admin avec confirmation/MFA.
- Tests AT-09 a AT-11.

## Epic 6 - Fulfillment

- File pgmq durable et workers.
- Cle d'idempotence par livraison.
- Acquisition, timeout, lease et retry controle.
- Routing fournisseur avec quote recente.
- Etats unknown/inconnu vers REVIEW_REQUIRED.
- Webhooks fournisseur verifies.
- Polling de reconciliation.
- Alertes et dead-letter.
- Tests AT-12 a AT-14 et AT-20.

## Epic 7 - Support et IA

- Espace tickets avec priorites, affectation et notes internes.
- FAQ FR/EN approuvee.
- Outil de suivi commande limite au client authentifie.
- IA catalogue/prix en lecture seulement.
- Escalade vers ticket humain avec resume.
- Aucun remboursement, livraison ou modification via IA.
- Tests AT-17 a AT-18.

## Epic 8 - Codes cadeaux

- Reservation puis achat du code apres paiement.
- Chiffrement au repos.
- Envoi e-mail une fois.
- Renvoi sans nouvel achat.
- Affichage des restrictions region/plateforme.
- Journalisation redactee.
- Tests AT-14.

## Epic 9 - Expansion

- Ajouter pays, devises, moyens de paiement et frais.
- Generaliser les champs dynamiques.
- Ajouter nouveaux jeux et fournisseurs via configuration.
- PWA puis application mobile si les indicateurs le justifient.

## Ordre de livraison recommande

1. Epic 1
2. Epic 2
3. Epic 3
4. Epic 5
5. Epic 4
6. Epic 6
7. Epic 7
8. Epic 8
9. Epic 9
