# Mon Portfolio — Next.js + Supabase

Portfolio + blog dynamique avec espace admin. Vous gérez tout le contenu
(projets, services, articles, profil) depuis un formulaire web, sans toucher
au code.

## Étape 1 — Configurer Supabase (vous avez déjà un compte)

**⚠️ Si vous avez déjà exécuté une version précédente de `sql/schema.sql`**, n'exécutez pas
tout le fichier à nouveau (ça provoquerait des erreurs de doublons). Exécutez uniquement
ce complément dans le SQL Editor :

```sql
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

create policy "Envoi public messages" on messages for insert
  with check (true);
create policy "Lecture admin messages" on messages for select
  using (auth.role() = 'authenticated');
create policy "Modification admin messages" on messages for update
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Suppression admin messages" on messages for delete
  using (auth.role() = 'authenticated');

alter table services add column if not exists icon text default 'CheckCircle2';
alter table profile add column if not exists phone text;
alter table profile add column if not exists whatsapp text;
alter table profile add column if not exists location text;
```

**Si c'est une toute première installation**, suivez plutôt ces étapes :

1. Ouvrez votre projet sur [supabase.com](https://supabase.com)
2. Allez dans **SQL Editor → New query**
3. Ouvrez le fichier `sql/schema.sql` de ce projet, copiez tout son contenu,
   collez-le dans l'éditeur SQL, puis cliquez **Run**
   → Ça crée les tables `profile`, `projects`, `services`, `posts`, les
   règles de sécurité, et le bucket de stockage `media` pour vos images.
4. Allez dans **Authentication → Users → Add user**
   → Créez votre compte admin (email + mot de passe). C'est ce compte qui
   vous connectera à `/admin` sur votre site.
5. Allez dans **Project Settings → API**
   → Notez votre **Project URL** et votre clé **anon public**

## Étape 2 — Configurer le projet en local

Créez un fichier `.env.local` à la racine (copiez `.env.local.example`) :

```
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon_publique
```

Puis :

```bash
npm install
npm run dev
```

Ouvrez http://localhost:3000 — le site tourne, mais tout est vide (aucun
projet, article, service). Rendez-vous sur **/admin** pour vous connecter
avec le compte créé à l'étape 1, puis remplissez :
- **Profil** : votre nom, titre, photo, bio, contacts
- **Projets**, **Services**, **Articles** : ajoutez votre contenu

## Étape 3 — Publier sur GitHub

```bash
git init
git add .
git commit -m "Premier commit du portfolio"
git remote add origin https://github.com/votre-pseudo/mon-portfolio.git
git branch -M main
git push -u origin main
```

Le fichier `.env.local` n'est **jamais** envoyé sur GitHub (il est dans
`.gitignore`) — c'est normal et voulu, vos clés restent privées.

## Étape 4 — Déployer sur Vercel

1. Sur [vercel.com](https://vercel.com), **Add New → Project**, importez le dépôt
2. Avant de cliquer "Deploy", ouvrez **Environment Variables** et ajoutez les
   deux mêmes variables que dans `.env.local` :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Cliquez **Deploy**

Votre site est en ligne en 1-2 minutes. Chaque `git push` redéploie
automatiquement.

## Utilisation au quotidien

Tout se fait depuis `/admin` sur votre site en ligne — aucun besoin de
recoder ou de repousser sur GitHub pour ajouter un article, un projet ou
modifier votre profil. C'est stocké dans Supabase et affiché en direct.

## Structure du projet

```
app/                     routes du site (App Router Next.js)
  page.js                 accueil
  projets/                liste + détail des projets
  services/                liste des services
  blog/                    liste + détail des articles
  contact/                 page contact
  admin/                   connexion admin
  admin/dashboard/          tableau de bord (CRUD)
components/               composants réutilisables
components/admin/         formulaires de gestion (profil, projets, services, articles)
lib/data.js                lecture des données Supabase
lib/supabaseClient.js      connexion à Supabase
lib/uploadImage.js          upload d'images vers Supabase Storage
sql/schema.sql              script SQL à exécuter dans Supabase
```

## Sécurité

Seul le compte admin créé dans Supabase Authentication peut ajouter,
modifier ou supprimer du contenu (règles RLS définies dans `schema.sql`).
Tout le monde peut lire le contenu publié, personne d'autre ne peut l'écrire.
