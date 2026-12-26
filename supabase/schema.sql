-- BEAST AMP™ Global Single-Scan QR Verification Schema (Supabase Postgres)
-- Run this FIRST in Supabase Dashboard -> SQL Editor -> New Query -> Run.
--
-- Security model:
-- * Only salted SHA-256 hashes of 12-digit codes are stored (zero plaintext codes).
-- * RLS is enabled with NO direct anon SELECT/INSERT/UPDATE/DELETE policies.
-- * Public clients can ONLY call the atomic `verify_qr_code(p_code_hash)` RPC.

create table if not exists public.qr_codes (
  code_hash        text primary key,
  batch_label      text not null,
  mfg_date         text not null default 'Dec 2026',
  exp_date         text not null default 'Jun 2028',
  scan_count       integer not null default 0 check (scan_count >= 0),
  first_scanned_at timestamptz,
  last_scanned_at  timestamptz,
  created_at       timestamptz not null default now()
);

-- Enable Row Level Security and deny all direct browser table access
alter table public.qr_codes enable row level security;

revoke all on table public.qr_codes from anon, authenticated;

-- Atomic server-side verification & scan counter
-- Guarantees two simultaneous scans cannot both report "1st Verified Scan".
create or replace function public.verify_qr_code(p_code_hash text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.qr_codes%rowtype;
begin
  if p_code_hash is null or length(p_code_hash) <> 64 then
    return jsonb_build_object('found', false);
  end if;

  update public.qr_codes
  set
    scan_count       = scan_count + 1,
    first_scanned_at = coalesce(first_scanned_at, now()),
    last_scanned_at  = now()
  where code_hash = lower(p_code_hash)
  returning * into v_row;

  if not found then
    return jsonb_build_object('found', false);
  end if;

  return jsonb_build_object(
    'found',            true,
    'batch_label',      v_row.batch_label,
    'mfg_date',         v_row.mfg_date,
    'exp_date',         v_row.exp_date,
    'scan_count',       v_row.scan_count,
    'previous_scans',   greatest(v_row.scan_count - 1, 0),
    'first_scanned_at', v_row.first_scanned_at,
    'last_scanned_at',  v_row.last_scanned_at
  );
end;
$$;

-- Restrict execute permission strictly to the RPC entrypoint
revoke all on function public.verify_qr_code(text) from public;
grant execute on function public.verify_qr_code(text) to anon, authenticated;

-- =====================================================================
-- Helpful Admin Queries (run manually inside Supabase SQL Editor only)
-- =====================================================================
-- View all scanned codes:
--   select batch_label, scan_count, first_scanned_at, last_scanned_at
--   from public.qr_codes where scan_count > 0 order by last_scanned_at desc;
--
-- Reset a test sticker after testing (replace label):
--   update public.qr_codes
--   set scan_count = 0, first_scanned_at = null, last_scanned_at = null
--   where batch_label = 'Preview #001';
