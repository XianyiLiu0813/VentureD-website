-- Pitch draw at submission time: each team draws a unique number from 1..(total number of teams).
-- Within a track, teams pitch in ascending order of their number.
drop function if exists draw_pitch_order(boolean);
drop index if exists submissions_track_pitch_no;
create unique index if not exists submissions_pitch_no on submissions (pitch_no) where pitch_no is not null;

create or replace function draw_pitch_no(p_team uuid) returns int
language plpgsql as $$
declare
  n int;
  total int;
begin
  -- Serialises draws so two teams submitting at the same moment never get the same number.
  perform pg_advisory_xact_lock(20270121);
  select pitch_no into n from submissions where team_id = p_team;
  if n is not null then return n; end if;
  select greatest((select count(*) from teams), (select count(*) from submissions where pitch_no is not null) + 1) into total;
  select g into n from generate_series(1, total) g
    where not exists (select 1 from submissions where pitch_no = g)
    order by random() limit 1;
  update submissions set pitch_no = n where team_id = p_team and status = 'submitted';
  if not found then return null; end if;
  return n;
end $$;

-- Organizer-only reshuffle: all submitted teams get a fresh random order 1..N.
create or replace function redraw_pitch_numbers() returns void
language plpgsql as $$
begin
  perform pg_advisory_xact_lock(20270121);
  update submissions set pitch_no = null where pitch_no is not null;
  update submissions s set pitch_no = r.n
  from (select team_id, row_number() over (order by random()) as n from submissions where status = 'submitted') r
  where s.team_id = r.team_id;
end $$;

revoke execute on function draw_pitch_no(uuid) from public, anon, authenticated;
revoke execute on function redraw_pitch_numbers() from public, anon, authenticated;
grant execute on function draw_pitch_no(uuid) to service_role;
grant execute on function redraw_pitch_numbers() to service_role;
