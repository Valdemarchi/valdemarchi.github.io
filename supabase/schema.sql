-- Схема Supabase для сайта «Дизель Сервис Капиталка86».
-- Выполните этот файл в Supabase Dashboard → SQL Editor → New query.

create extension if not exists pgcrypto;

-- Заявки с сайта
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  message text,
  status text not null default 'new'
    check (status in ('new', 'processing', 'done', 'cancel')),
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

alter table public.leads enable row level security;

-- Читать заявки может только авторизованный администратор.
-- Создание заявок идёт через API с service role key, поэтому отдельная
-- политика для анонимных пользователей не нужна.
drop policy if exists "Authenticated can read leads" on public.leads;
create policy "Authenticated can read leads"
  on public.leads for select
  to authenticated
  using (true);

-- Галерея работ
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text,
  comment text,
  media_url text not null,
  media_type text not null default 'image'
    check (media_type in ('image', 'video')),
  file_path text,
  created_at timestamptz not null default now()
);

create index if not exists gallery_created_at_idx on public.gallery (created_at desc);

alter table public.gallery enable row level security;

drop policy if exists "Public can view gallery" on public.gallery;
create policy "Public can view gallery"
  on public.gallery for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated can manage gallery" on public.gallery;
create policy "Authenticated can manage gallery"
  on public.gallery for all
  to authenticated
  using (true)
  with check (true);

-- Публичный bucket для фото и видео
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read gallery files" on storage.objects;
create policy "Public can read gallery files"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'gallery');

drop policy if exists "Authenticated can upload gallery files" on storage.objects;
create policy "Authenticated can upload gallery files"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'gallery');

drop policy if exists "Authenticated can update gallery files" on storage.objects;
create policy "Authenticated can update gallery files"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'gallery')
  with check (bucket_id = 'gallery');

drop policy if exists "Authenticated can delete gallery files" on storage.objects;
create policy "Authenticated can delete gallery files"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'gallery');
