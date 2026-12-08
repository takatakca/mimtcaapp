-- Private business audio assets. Access is mediated by authenticated API routes.
create table business_audio_assets (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  kind text not null check (kind in ('greeting', 'hold_music')),
  content_type text not null check (content_type in ('audio/mpeg', 'audio/wav')),
  audio_bytes bytea not null check (octet_length(audio_bytes) between 1 and 10485760),
  created_at timestamptz not null default now(),
  unique (business_id, id)
);
create index business_audio_assets_business_idx on business_audio_assets (business_id, created_at desc);
alter table business_audio_assets enable row level security;
revoke all on business_audio_assets from anon, authenticated;
