-- এই পুরো SQL কোডটি Supabase SQL Editor-এ পেস্ট করে Run করুন

create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  bio text default '',
  created_at timestamptz default now()
);

create table if not exists posts (
  id bigint generated always as identity primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  content text not null,
  banner_color text,
  created_at timestamptz default now()
);

create table if not exists comments (
  id bigint generated always as identity primary key,
  post_id bigint references posts(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  content text not null,
  created_at timestamptz default now()
);

create table if not exists likes (
  post_id bigint references posts(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  primary key (post_id, user_id)
);

alter table profiles enable row level security;
alter table posts enable row level security;
alter table comments enable row level security;
alter table likes enable row level security;

create policy "Public read profiles" on profiles for select using (true);
create policy "Users insert own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users update own profile" on profiles for update using (auth.uid() = id);

create policy "Public read posts" on posts for select using (true);
create policy "Users insert own posts" on posts for insert with check (auth.uid() = user_id);
create policy "Users delete own posts" on posts for delete using (auth.uid() = user_id);

create policy "Public read comments" on comments for select using (true);
create policy "Users insert own comments" on comments for insert with check (auth.uid() = user_id);

create policy "Public read likes" on likes for select using (true);
create policy "Users manage own likes" on likes for all using (auth.uid() = user_id);
