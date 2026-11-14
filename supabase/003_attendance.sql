-- How each participant will attend; teams need at least 2 members on-site for the full event.
alter table registrations
  add column attendance text check (attendance in ('full', 'partial', 'remote'));
