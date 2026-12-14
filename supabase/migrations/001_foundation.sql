create extension if not exists pgcrypto;

create type public.valuation_status as enum ('started','identified','priced','completed','abandoned');
create type public.lead_status as enum ('new','qualified','sent','accepted','rejected','completed');

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id),
  brand text,
  model text not null,
  slug text not null unique,
  attributes jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.seo_pages (
  id uuid primary key default gen_random_uuid(),
  page_type text not null check (page_type in ('category','product','valuation','local','guide','comparison')),
  slug text not null unique,
  title text not null,
  h1 text not null,
  meta_description text,
  content jsonb not null default '{}'::jsonb,
  indexable boolean not null default false,
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

create table public.valuations (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id),
  session_id text,
  landing_path text,
  user_description text,
  condition text check (condition in ('new','excellent','good','fair','poor')),
  ai_result jsonb,
  ai_confidence numeric(5,4),
  estimated_market_value numeric(14,2),
  estimated_loan_min numeric(14,2),
  estimated_loan_max numeric(14,2),
  status public.valuation_status not null default 'started',
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  valuation_id uuid not null references public.valuations(id),
  name text not null,
  phone text not null,
  email text,
  city text,
  state text,
  source text,
  medium text,
  campaign text,
  keyword text,
  landing_page text,
  consent_version text not null,
  status public.lead_status not null default 'new',
  created_at timestamptz not null default now()
);

create table public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  active boolean not null default true,
  endpoint_url text,
  created_at timestamptz not null default now()
);

create table public.partner_rules (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.partners(id) on delete cascade,
  category_id uuid references public.categories(id),
  state text,
  min_value numeric(14,2),
  max_value numeric(14,2),
  ltv_min numeric(6,5),
  ltv_max numeric(6,5),
  priority integer not null default 100
);

create table public.partner_offers (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id),
  partner_id uuid not null references public.partners(id),
  amount numeric(14,2),
  status text not null default 'pending',
  external_reference text,
  created_at timestamptz not null default now()
);

create table public.events (
  id bigint generated always as identity primary key,
  session_id text,
  valuation_id uuid references public.valuations(id),
  lead_id uuid references public.leads(id),
  event_name text not null,
  path text,
  referrer text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index products_category_idx on public.products(category_id);
create index valuations_created_idx on public.valuations(created_at desc);
create index leads_created_idx on public.leads(created_at desc);
create index leads_status_idx on public.leads(status);
create index events_name_created_idx on public.events(event_name, created_at desc);
create index events_session_idx on public.events(session_id);

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.seo_pages enable row level security;
alter table public.valuations enable row level security;
alter table public.leads enable row level security;
alter table public.partners enable row level security;
alter table public.partner_rules enable row level security;
alter table public.partner_offers enable row level security;
alter table public.events enable row level security;

create policy "public_read_active_categories" on public.categories for select to anon, authenticated using (is_active = true);
create policy "public_read_active_products" on public.products for select to anon, authenticated using (is_active = true);
create policy "public_read_published_seo" on public.seo_pages for select to anon, authenticated using (indexable = true and published_at is not null);

-- Public write access is deliberately NOT granted to valuation/lead tables.
-- Route handlers should write with a server-only secret client after validation/rate limiting.
