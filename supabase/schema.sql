-- Execute este script no SQL Editor do Supabase.
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  purpose text not null check (purpose in ('venda','aluguel')),
  property_type text not null,
  price numeric(12,2) not null check (price >= 0),
  city text not null,
  state text not null default 'SP',
  neighborhood text,
  bedrooms integer not null default 0,
  bathrooms integer not null default 0,
  parking_spaces integer not null default 0,
  area_m2 numeric(10,2),
  status text not null default 'pending' check (status in ('pending','published','rejected','inactive')),
  created_at timestamptz not null default now()
);

alter table public.properties enable row level security;

create policy "Public can view published properties"
on public.properties for select
using (status = 'published');

create policy "Owners can view their own properties"
on public.properties for select
to authenticated
using (auth.uid() = owner_id);

create policy "Owners can create their own properties"
on public.properties for insert
to authenticated
with check (auth.uid() = owner_id);

create policy "Owners can update their own properties"
on public.properties for update
to authenticated
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

create table if not exists public.property_images (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  storage_path text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.property_images enable row level security;

create policy "Public can view images for published properties"
on public.property_images for select
using (
  exists (
    select 1 from public.properties p
    where p.id = property_id and p.status = 'published'
  )
);

create policy "Owners can manage images of their properties"
on public.property_images for all
to authenticated
using (
  exists (
    select 1 from public.properties p
    where p.id = property_id and p.owner_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.properties p
    where p.id = property_id and p.owner_id = auth.uid()
  )
);
