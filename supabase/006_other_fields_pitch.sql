-- "Other" free-text answers on the registration form, and the pitch-order draw.
alter table registrations
  add column if not exists skills_other text,
  add column if not exists goals_other text;

-- Pitch order within each track: 1..N where N is the number of submitted teams in that track.
alter table submissions
  add column if not exists pitch_no int;

create unique index if not exists submissions_track_pitch_no
  on submissions (track, pitch_no) where pitch_no is not null;

-- Draws once after the deadline (no-op if a draw already exists, unless reset = true).
-- The advisory lock makes concurrent callers wait, so the draw happens exactly once.
create or replace function draw_pitch_order(reset boolean default false) returns void
language plpgsql as $$
begin
  perform pg_advisory_xact_lock(20270121);
  if not reset and exists (select 1 from submissions where pitch_no is not null) then
    return;
  end if;
  update submissions set pitch_no = null where pitch_no is not null;
  update submissions s set pitch_no = r.n
  from (
    select team_id, row_number() over (partition by track order by random()) as n
    from submissions
    where status = 'submitted' and track is not null
  ) r
  where s.team_id = r.team_id;
end $$;
