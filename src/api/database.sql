begin;

-- Compatible with the initial custom_frames schema if it already exists.
create table if not exists public.custom_frames (
  id integer generated always as identity (start with 2001) primary key,
  frame jsonb not null check (jsonb_typeof(frame) = 'object'),
  usage_count integer not null default 1 check (usage_count >= 0),
  created_at timestamptz not null default now()
);
create table if not exists public.frame_usage (
  frame_id integer primary key check (frame_id > 0 and frame_id < 2001),
  usage_count integer not null check (usage_count > 0)
);
create table if not exists public.photo_shares (
  token text primary key check (token ~ '^[a-f0-9]{32}$'),
  frame_title text not null,
  content_type text not null check (content_type in ('image/jpeg', 'image/png')),
  created_at timestamptz not null,
  expires_at timestamptz not null check (expires_at > created_at)
);
create index if not exists photo_shares_expires_idx on public.photo_shares (expires_at);
create table if not exists public.checkout_orders (
  order_id text primary key,
  plan_id text not null check (plan_id in ('basic', 'studio', 'enterprise')),
  duration text not null check (duration in ('7d', '30d', '90d')),
  currency text not null check (currency in ('IDR', 'USD')),
  amount numeric(12,2) not null check (amount > 0),
  method text not null,
  email text not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'expired')),
  license_key text unique,
  created_at timestamptz not null,
  paid_at timestamptz
);

alter table public.custom_frames enable row level security;
alter table public.frame_usage enable row level security;
alter table public.photo_shares enable row level security;
alter table public.checkout_orders enable row level security;
revoke all on table public.custom_frames, public.frame_usage, public.photo_shares, public.checkout_orders from public, anon, authenticated;
revoke all on sequence public.custom_frames_id_seq from public, anon, authenticated;
grant usage on sequence public.custom_frames_id_seq to service_role;
grant select, insert, update on table public.custom_frames, public.frame_usage, public.checkout_orders to service_role;
grant select, insert, delete on table public.photo_shares to service_role;

create or replace function public.increment_frame_usage(p_frame_id integer)
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
declare new_count integer;
begin
  if p_frame_id >= 2001 then
    update public.custom_frames set usage_count = usage_count + 1
      where id = p_frame_id returning usage_count into new_count;
  else
    insert into public.frame_usage as counter (frame_id, usage_count) values (p_frame_id, 1)
      on conflict (frame_id) do update set usage_count = counter.usage_count + 1
      returning usage_count into new_count;
  end if;
  return new_count;
end;
$$;
revoke all on function public.increment_frame_usage(integer) from public, anon, authenticated;
grant execute on function public.increment_frame_usage(integer) to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('genzcam-shares', 'genzcam-shares', false, 5242880, array['image/jpeg', 'image/png'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists genzcam_shares_backend_only on storage.objects;
create policy genzcam_shares_backend_only on storage.objects as restrictive for all
  to anon, authenticated using (bucket_id <> 'genzcam-shares') with check (bucket_id <> 'genzcam-shares');

notify pgrst, 'reload schema';
commit;

