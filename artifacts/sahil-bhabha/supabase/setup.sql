-- ==============================================
-- 1. Create Tables
-- ==============================================

-- Create site_settings table for dynamic text/images
create table public.site_settings (
  key text primary key,
  value text not null
);

-- Insert default settings
insert into public.site_settings (key, value) values
('hero_title', 'युवा नेतृत्व, नई सोच'),
('hero_subtitle', 'बिलासपुर के युवाओं की आवाज़। विकास, सुशासन और जन सेवा के संकल्प के साथ एक नए छत्तीसगढ़ के निर्माण की ओर कदम।'),
('whatsapp_number', '+91 98765 43210'),
('instagram_link', 'https://instagram.com/sahil_bhabha_bjym'),
('hero_image_url', '/images/sahil-bhabha-hero.png'),
('banner_image_url', '/images/sahil-bhabha-banner.jpeg')
on conflict (key) do nothing;

-- Create posts table (for events/updates)
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text,
  category text not null,
  image_url text,
  posted_at timestamp with time zone default now(),
  link text,
  instagram_id text UNIQUE
);

-- Create gallery table
create table public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text,
  image_url text not null,
  source text default 'manual',
  instagram_id text unique,
  permalink text,
  posted_at timestamp with time zone default now(),
  created_at timestamp with time zone default now()
);

-- Create reels table
create table public.reels (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text,
  video_url text not null,
  thumbnail_url text,
  source text default 'manual',
  instagram_id text unique,
  permalink text,
  posted_at timestamp with time zone default now(),
  created_at timestamp with time zone default now()
);

-- ==============================================
-- 2. Security (Row Level Security)
-- ==============================================

alter table public.site_settings enable row level security;
alter table public.posts enable row level security;

-- Public can read everything
create policy "Public can read site_settings" on public.site_settings for select using (true);
create policy "Public can read posts" on public.posts for select using (true);

-- Authenticated Users (Admins) can edit anything
create policy "Auth can all site_settings" on public.site_settings for all using (auth.role() = 'authenticated');
create policy "Auth can all posts" on public.posts for all using (auth.role() = 'authenticated');

alter table public.gallery enable row level security;
alter table public.reels enable row level security;

create policy "Public can read gallery" on public.gallery for select using (true);
create policy "Public can read reels" on public.reels for select using (true);

create policy "Auth can all gallery" on public.gallery for all using (auth.role() = 'authenticated');
create policy "Auth can all reels" on public.reels for all using (auth.role() = 'authenticated');

-- ==============================================
-- 3. Storage
-- ==============================================

-- Create Media Bucket
insert into storage.buckets (id, name, public) 
values ('media', 'media', true)
on conflict (id) do nothing;

-- Storage Policies
create policy "Public can read media" on storage.objects for select using (bucket_id = 'media');
create policy "Auth can all media" on storage.objects for all using (bucket_id = 'media' and auth.role() = 'authenticated');
