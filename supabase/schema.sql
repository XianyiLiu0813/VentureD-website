-- VentureD Hackathon Shanghai 2026: registration, teams, submissions
-- RLS is enabled with no policies: only the server (secret key) can read or write.

create table registrations (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  wechat text not null,
  phone text not null unique,
  identity text not null check (identity in ('student', 'developer', 'founder')),
  organization text not null,
  major text,
  skills text[] not null default '{}',
  has_team boolean not null default false,
  intro text,
  show_in_square boolean not null default true,
  show_wechat boolean not null default true,
  created_at timestamptz not null default now()
);

create table teams (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  leader_id uuid not null references registrations(id),
  looking_for text,
  created_at timestamptz not null default now()
);

create table team_members (
  team_id uuid not null references teams(id) on delete cascade,
  registration_id uuid not null unique references registrations(id),
  joined_at timestamptz not null default now(),
  primary key (team_id, registration_id)
);

create or replace function enforce_team_size() returns trigger as $$
begin
  if (select count(*) from team_members where team_id = new.team_id) >= 3 then
    raise exception 'TEAM_FULL';
  end if;
  return new;
end;
$$ language plpgsql;

create trigger team_size_limit
  before insert on team_members
  for each row execute function enforce_team_size();

create table submissions (
  team_id uuid primary key references teams(id) on delete cascade,
  title text,
  tagline text,
  track text,
  description text,
  cover_url text,
  video_url text,
  repo_url text,
  deck_url text,
  status text not null default 'draft' check (status in ('draft', 'submitted')),
  submitted_at timestamptz,
  updated_at timestamptz not null default now()
);

create table settings (
  key text primary key,
  value jsonb not null
);

insert into settings (key, value) values ('gallery_open', 'false');

alter table registrations enable row level security;
alter table teams enable row level security;
alter table team_members enable row level security;
alter table submissions enable row level security;
alter table settings enable row level security;
