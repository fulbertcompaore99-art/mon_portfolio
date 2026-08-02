-- =========================================================
-- SCHÉMA À EXÉCUTER DANS : Supabase → SQL Editor → New query
-- =========================================================

-- Table du profil (une seule ligne, éditable depuis l'admin)
create table if not exists profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null default 'Votre Nom',
  role_title text not null default 'Développeur Full-Stack & Ingénieur Réseaux',
  intro text not null default 'Développeur passionné et ingénieur en Systèmes d''Information et Réseaux.',
  photo_url text,
  about_title text default 'Disponible pour vos projets',
  about_text text default 'Je vous accompagne de l''idée au déploiement.',
  github_url text,
  linkedin_url text,
  email text,
  created_at timestamptz default now()
);

-- Table des projets
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text,
  description text,
  image_url text,
  tags text[] default '{}',
  link_url text,
  created_at timestamptz default now()
);

-- Table des services
create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  order_index int default 0,
  created_at timestamptz default now()
);

-- Table des articles de blog
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content text,
  tags text[] default '{}',
  published boolean default true,
  created_at timestamptz default now()
);

-- Table des messages reçus via le formulaire de contact
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  content text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

alter table messages enable row level security;

-- N'importe qui peut ENVOYER un message (formulaire public)
create policy "Envoi public messages" on messages for insert
  with check (true);

-- Seul le compte admin connecté peut LIRE, marquer comme lu, ou supprimer
create policy "Lecture admin messages" on messages for select
  using (auth.role() = 'authenticated');
create policy "Modification admin messages" on messages for update
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Suppression admin messages" on messages for delete
  using (auth.role() = 'authenticated');

-- Colonne icône pour les services (nom d'icône Lucide, ex: Globe, ShieldCheck, Code2)
alter table services add column if not exists icon text default 'CheckCircle2';

-- Image de couverture pour les articles de blog
alter table posts add column if not exists cover_image text;

-- =========================================================
-- SÉCURITÉ (RLS) : lecture publique, écriture réservée
-- au compte admin connecté
-- =========================================================

alter table profile enable row level security;
alter table projects enable row level security;
alter table services enable row level security;
alter table posts enable row level security;

create policy "Lecture publique profile" on profile for select using (true);
create policy "Lecture publique projects" on projects for select using (true);
create policy "Lecture publique services" on services for select using (true);
create policy "Lecture publique posts publiés" on posts for select using (published = true);

create policy "Ecriture admin profile" on profile for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Ecriture admin projects" on projects for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Ecriture admin services" on services for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Ecriture admin posts" on posts for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Colonnes de contact supplémentaires (téléphone, whatsapp, localisation)
alter table profile add column if not exists phone text;
alter table profile add column if not exists whatsapp text;
alter table profile add column if not exists location text;

-- Ligne de profil par défaut (à modifier ensuite depuis l'admin)
insert into profile (full_name, role_title, intro)
values ('Votre Nom', 'Développeur Full-Stack & Ingénieur Réseaux',
        'Développeur passionné et diplômé en Systèmes d''Information et Réseaux. Je construis des applications web robustes et je documente mes projets techniques.')
on conflict do nothing;

-- =========================================================
-- STOCKAGE DES IMAGES
-- À faire dans l'interface Supabase (Storage → New bucket) :
--   1. Nom du bucket : media
--   2. Cocher "Public bucket"
-- Puis exécuter ceci pour autoriser l'upload aux comptes connectés :
-- =========================================================

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Lecture publique media" on storage.objects
  for select using (bucket_id = 'media');

create policy "Upload admin media" on storage.objects
  for insert with check (bucket_id = 'media' and auth.role() = 'authenticated');

create policy "Suppression admin media" on storage.objects
  for delete using (bucket_id = 'media' and auth.role() = 'authenticated');
