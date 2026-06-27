create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  company text,
  service text not null,
  quantity text,
  budget text,
  message text not null,
  status text not null default 'new',
  source text not null default 'contact',
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  image_url text not null,
  description text,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;
alter table public.gallery_images enable row level security;

create policy "Allow inserts for public forms" on public.inquiries for insert with check (true);
create policy "Allow public gallery reads" on public.gallery_images for select using (true);
