-- FLEX SHOP — Seed data: reference data

-- Currencies
insert into currencies (code, name, precision) values
  ('XOF', 'Franc CFA', 0),
  ('USD', 'US Dollar', 2),
  ('EUR', 'Euro', 2)
on conflict (code) do nothing;

-- Countries
insert into countries (code, name, currency_code, timezone, default_language, active) values
  ('TG', 'Togo', 'XOF', 'Africa/Lome', 'fr', true),
  ('BJ', 'Benin', 'XOF', 'Africa/Porto-Novo', 'fr', true),
  ('CI', "Côte d'Ivoire", 'XOF', 'Africa/Abidjan', 'fr', true),
  ('SN', 'Senegal', 'XOF', 'Africa/Dakar', 'fr', true),
  ('ML', 'Mali', 'XOF', 'Africa/Bamako', 'fr', true),
  ('BF', 'Burkina Faso', 'XOF', 'Africa/Ouagadougou', 'fr', true),
  ('NE', 'Niger', 'XOF', 'Africa/Niamey', 'fr', true),
  ('US', 'United States', 'USD', 'America/New_York', 'en', true),
  ('FR', 'France', 'EUR', 'Europe/Paris', 'fr', true)
on conflict (code) do nothing;

-- Games
insert into games (name, slug, publisher, logo_url, status, sort_order) values
  ('Free Fire', 'free-fire', 'Garena', NULL, 'active', 1),
  ('PUBG Mobile', 'pubg-mobile', 'Krafton', NULL, 'active', 2),
  ('Fortnite', 'fortnite', 'Epic Games', NULL, 'active', 3),
  ('Call of Duty', 'call-of-duty', 'Activision', NULL, 'active', 4),
  ('Minecraft', 'minecraft', 'Mojang', NULL, 'active', 5),
  ('League of Legends', 'league-of-legends', 'Riot Games', NULL, 'active', 6)
on conflict (slug) do nothing;

-- Categories
insert into categories (game_id, parent_id, name, slug, sort_order, active)
select g.id, null, 'Rechargement', 'top-up', 1, true from games g where g.slug = 'free-fire'
on conflict (game_id, slug) do nothing;

insert into categories (game_id, parent_id, name, slug, sort_order, active)
select g.id, null, 'Clé de jeu', 'game-key', 2, true from games g where g.slug = 'fortnite'
on conflict (game_id, slug) do nothing;

-- Products (Free Fire)
insert into products (game_id, category_id, type, name, slug, short_description, platform, region, currency_code, delivery_mode, status)
select g.id, c.id, 'DIRECT_TOPUP', 'Free Fire - 319 Diamants', 'free-fire-319-diamants', '319 diamants pour Free Fire', 'Mobile', 'Monde', 'XOF', 'instant', 'active'
from games g
join categories c on c.game_id = g.id and c.slug = 'top-up'
where g.slug = 'free-fire'
on conflict (slug) do nothing;

insert into products (game_id, category_id, type, name, slug, short_description, platform, region, currency_code, delivery_mode, status)
select g.id, c.id, 'DIRECT_TOPUP', 'Free Fire - 520 Diamants', 'free-fire-520-diamants', '520 diamants pour Free Fire', 'Mobile', 'Monde', 'XOF', 'instant', 'active'
from games g
join categories c on c.game_id = g.id and c.slug = 'top-up'
where g.slug = 'free-fire'
on conflict (slug) do nothing;

-- Product countries
insert into product_countries (product_id, country_code, active)
select p.id, 'TG', true from products p where p.slug = 'free-fire-319-diamants'
on conflict (product_id, country_code) do nothing;

insert into product_countries (product_id, country_code, active)
select p.id, 'TG', true from products p where p.slug = 'free-fire-520-diamants'
on conflict (product_id, country_code) do nothing;

-- Price versions
insert into price_versions (product_id, public_amount, provider_cost, payment_fee, currency_code)
select p.id, 2500, 2200, 100, 'XOF' from products p where p.slug = 'free-fire-319-diamants'
on conflict do nothing;

insert into price_versions (product_id, public_amount, provider_cost, payment_fee, currency_code)
select p.id, 4000, 3500, 150, 'XOF' from products p where p.slug = 'free-fire-520-diamants'
on conflict do nothing;

-- Providers (test mode)
insert into providers (name, status, environment, base_url, credential_ref, webhook_secret_ref) values
  ('CinetPay', 'DISABLED', 'sandbox', 'https://api.cinetpay.com', 'cinetpay_test_key', 'cinetpay_test_secret'),
  ('PayGate', 'DISABLED', 'sandbox', 'https://api.paygate.co', 'paygate_test_key', 'paygate_test_secret'),
  ('Mixx', 'DISABLED', 'sandbox', 'https://api.mixx.tg', 'mixx_test_key', 'mixx_test_secret')
on conflict do nothing;

-- FAQ articles
insert into faq_articles (slug, question_fr, answer_fr, question_en, answer_en, approved) values
  ('comment-passer-commande',
   'Comment passer une commande ?',
   'Choisissez un produit, ajoutez-le au panier, renseignez vos informations joueur, sélectionnez un mode de paiement et validez.',
   'How do I place an order?',
   'Choose a product, add it to your cart, enter your player information, select a payment method and confirm.',
   true),
  ('delai-livraison',
   'Quel est le délai de livraison ?',
   'La plupart des produits sont livrés instantanément après confirmation du paiement.',
   'What is the delivery time?',
   'Most products are delivered instantly after payment confirmation.',
   true),
  ('remboursement',
   'Puis-je demander un remboursement ?',
   'Oui, si la livraison n a pas ete effectuee sous 48h, vous pouvez demander un remboursement.',
   'Can I request a refund?',
   'Yes, if delivery is not completed within 48h, you can request a refund.',
   true);
