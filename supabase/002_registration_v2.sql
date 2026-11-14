-- Registration form v2: aligned with the Hangzhou 2026 questionnaire.
-- Safe to run once on the existing database; keeps existing rows.

alter table registrations drop constraint if exists registrations_identity_check;

update registrations set identity = case identity
  when 'student' then 'undergrad'
  when 'developer' then 'professional'
  else identity
end;

alter table registrations
  add constraint registrations_identity_check check (identity in
    ('middle_school', 'high_school', 'undergrad', 'master', 'phd', 'gap_year', 'founder', 'professional', 'other')),
  add column identity_other text,
  add column age int check (age between 8 and 99),
  add column role text check (role in ('explorer', 'builder', 'storyteller')),
  add column crew text check (crew in ('solo', 'duo', 'full')),
  add column problem text,
  add column goals text[] not null default '{}',
  add column consented_at timestamptz;

update registrations set crew = case when has_team then 'duo' else 'solo' end where crew is null;
