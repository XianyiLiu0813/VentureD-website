-- Project submissions (phase 3): extra fields, file paths, and organizer moderation.
alter table submissions
  add column demo_url text,
  add column built_with text,
  add column cover_path text,
  add column deck_path text,
  add column award text,
  add column hidden boolean not null default false,
  add column updated_by uuid references registrations(id) on delete set null;

insert into settings (key, value) values ('submissions_open', 'false') on conflict (key) do nothing;
