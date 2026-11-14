-- Partnership inquiries (replaces Formspree, which is unreliable from mainland China).
create table inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text,
  wechat text,
  type text,
  message text not null,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
alter table inquiries enable row level security;

-- Fixed-window rate limiting shared across all server instances.
create table rate_limits (
  key text primary key,
  window_start timestamptz not null,
  count int not null
);
alter table rate_limits enable row level security;

create or replace function rate_limit_hit(p_key text, p_window_seconds int) returns int
language plpgsql as $$
declare c int;
begin
  insert into rate_limits as r (key, window_start, count) values (p_key, now(), 1)
  on conflict (key) do update set
    count = case when r.window_start < now() - make_interval(secs => p_window_seconds) then 1 else r.count + 1 end,
    window_start = case when r.window_start < now() - make_interval(secs => p_window_seconds) then now() else r.window_start end
  returning count into c;
  return c;
end $$;

create or replace function rate_limit_peek(p_key text, p_window_seconds int) returns int
language sql stable as $$
  select coalesce((select count from rate_limits where key = p_key and window_start >= now() - make_interval(secs => p_window_seconds)), 0);
$$;

revoke execute on function rate_limit_hit(text, int) from public, anon, authenticated;
revoke execute on function rate_limit_peek(text, int) from public, anon, authenticated;
grant execute on function rate_limit_hit(text, int) to service_role;
grant execute on function rate_limit_peek(text, int) to service_role;
