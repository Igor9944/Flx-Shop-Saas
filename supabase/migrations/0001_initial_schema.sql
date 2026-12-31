-- FLEX SHOP — Initial schema migration
-- Extensions, enums, and core tables

create extension if not exists pgcrypto;

create type app_role as enum ('customer', 'support', 'admin');

create type product_type as enum (
  'DIRECT_TOPUP',
  'EMAIL_CODE',
  'SUBSCRIPTION',
  'PASS_OR_BUNDLE',
  'GAME_KEY',
  'MANUAL_EXCEPTION'
);

create type order_status as enum (
  'DRAFT',
  'PENDING_PAYMENT',
  'PAYMENT_FAILED',
  'PAID',
  'FULFILLMENT_QUEUED',
  'PROCESSING',
  'DELIVERED',
  'FULFILLMENT_FAILED',
  'REVIEW_REQUIRED',
  'REFUND_PENDING',
  'REFUNDED',
  'CANCELLED'
);

create type payment_status as enum (
  'PENDING',
  'SUCCEEDED',
  'FAILED',
  'EXPIRED',
  'REFUND_PENDING',
  'REFUNDED'
);

create type fulfillment_status as enum (
  'QUEUED',
  'PROCESSING',
  'DELIVERED',
  'FAILED',
  'REVIEW_REQUIRED',
  'CANCELLED'
);

create type provider_status as enum ('ACTIVE', 'DISABLED', 'SUSPENDED');

-- Core reference tables

create table countries (
  code char(2) primary key,
  name text not null,
  currency_code char(3) not null,
  timezone text not null,
  default_language char(2) not null,
  active boolean not null default false
);

create table currencies (
  code char(3) primary key,
  name text not null,
  precision integer not null default 0
);

-- Games & catalog

create table games (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  publisher text,
  logo_url text,
  status text not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table categories (
  id uuid primary key default gen_random_uuid(),
  game_id uuid references games(id),
  parent_id uuid references categories(id),
  name text not null,
  slug text not null,
  sort_order integer not null default 0,
  active boolean not null default true,
  unique (game_id, slug)
);

create table products (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references games(id),
  category_id uuid references categories(id),
  type product_type not null,
  name text not null,
  slug text not null unique,
  short_description text,
  full_description text,
  platform text,
  region text,
  currency_code char(3) not null references currencies(code),
  dynamic_fields jsonb not null default '[]',
  delivery_mode text not null,
  activation_instructions text,
  status text not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table product_countries (
  product_id uuid not null references products(id) on delete cascade,
  country_code char(2) not null references countries(code),
  active boolean not null default true,
  primary key (product_id, country_code)
);

create table price_versions (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id),
  public_amount bigint not null,
  provider_cost bigint not null,
  payment_fee bigint not null default 0,
  currency_code char(3) not null references currencies(code),
  valid_from timestamptz not null default now(),
  valid_to timestamptz,
  created_by uuid references profiles(id)
);

-- Providers

create table providers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  status provider_status not null default 'DISABLED',
  environment text not null default 'sandbox',
  base_url text,
  credential_ref text,
  webhook_secret_ref text,
  created_at timestamptz not null default now()
);

create table provider_mappings (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references providers(id),
  product_id uuid not null references products(id),
  external_product_id text not null,
  external_denomination text,
  active boolean not null default true,
  unique (provider_id, product_id, external_product_id)
);

create table provider_quotes (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references providers(id),
  mapping_id uuid not null references provider_mappings(id),
  amount bigint not null,
  currency_code char(3) not null references currencies(code),
  expires_at timestamptz not null,
  obtained_at timestamptz not null default now()
);

-- Player lookups (external UID verification)

create table player_lookups (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references profiles(id),
  provider_id uuid references providers(id),
  game_id uuid not null references games(id),
  uid text not null,
  server text,
  returned_nickname text,
  result text not null,
  confirmed boolean not null default false,
  created_at timestamptz not null default now()
);

-- Orders & payments

create table orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  customer_id uuid not null references profiles(id),
  country_code char(2) not null references countries(code),
  status text not null default 'DRAFT',
  snapshot jsonb not null,
  idempotency_key text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid not null references products(id),
  quantity integer not null default 1,
  price_version_id uuid not null references price_versions(id),
  unit_amount bigint not null,
  currency_code char(3) not null references currencies(code),
  product_snapshot jsonb not null
);

create table order_inputs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  field_name text not null,
  field_value_encrypted text not null,
  confirmed boolean not null default false
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id),
  provider text not null,
  method text,
  amount bigint not null,
  currency_code char(3) not null references currencies(code),
  status payment_status not null default 'PENDING',
  provider_reference text,
  idempotency_key text not null unique,
  initiated_at timestamptz not null default now(),
  succeeded_at timestamptz
);

create table payment_events (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid references payments(id),
  event_id text,
  provider_reference text,
  raw_payload_redacted jsonb,
  signature_valid boolean not null,
  result text not null,
  received_at timestamptz not null default now(),
  unique (provider_reference, event_id)
);

-- Fulfillment

create table fulfillment_jobs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id),
  provider_id uuid references providers(id),
  status fulfillment_status not null default 'QUEUED',
  idempotency_key text not null unique,
  attempt_count integer not null default 0,
  next_attempt_at timestamptz,
  locked_at timestamptz,
  dead_lettered boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table provider_attempts (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references fulfillment_jobs(id),
  provider_reference text,
  request_redacted jsonb,
  response_redacted jsonb,
  status text not null,
  error_code text,
  latency_ms integer,
  created_at timestamptz not null default now()
);

create table gift_codes (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id),
  provider_id uuid not null references providers(id),
  encrypted_code text not null,
  region text,
  status text not null default 'reserved',
  email_sent_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

-- Notifications & support

create table notifications (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references profiles(id),
  type text not null,
  channel text not null,
  language char(2) not null,
  status text not null default 'queued',
  content_version text,
  attempts integer not null default 0,
  created_at timestamptz not null default now()
);

create table support_tickets (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,
  customer_id uuid not null references profiles(id),
  order_id uuid references orders(id),
  category text not null,
  priority text not null default 'normal',
  status text not null default 'OPEN',
  assignee_id uuid references profiles(id),
  language char(2) not null default 'fr',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references support_tickets(id) on delete cascade,
  author_id uuid not null references profiles(id),
  body text not null,
  internal_note boolean not null default false,
  created_at timestamptz not null default now()
);

create table faq_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  question_fr text not null,
  answer_fr text not null,
  question_en text not null,
  answer_en text not null,
  approved boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Audit & idempotency

create table audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references profiles(id),
  action text not null,
  target_type text not null,
  target_id text,
  before_value jsonb,
  after_value jsonb,
  correlation_id text,
  ip text,
  created_at timestamptz not null default now()
);

create table webhook_events (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  event_id text not null,
  signature_valid boolean not null,
  payload_redacted jsonb,
  processed boolean not null default false,
  result text,
  received_at timestamptz not null default now(),
  unique (source, event_id)
);

create table idempotency_keys (
  key text primary key,
  scope text not null,
  resource_id uuid,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

-- Profiles (depends on auth.users)

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  country_code char(2),
  language char(2) not null default 'fr',
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table user_roles (
  user_id uuid not null references profiles(id) on delete cascade,
  role app_role not null,
  granted_at timestamptz not null default now(),
  primary key (user_id, role)
);
