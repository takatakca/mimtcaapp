-- Bibliothèque d'horaires (MIMT-DASHBOARD-SPEC, étape 1): horaires nommés et réutilisables d'une entreprise.
-- Additive seulement: business_hours reste la source de vérité du routage; cette table ne change aucun appel.
-- weekly = WeeklySchedule, holidays = Holiday[] (packages/shared business.ts). Écritures par l'API seulement.

create table business_schedules (
  id               uuid primary key default gen_random_uuid(),
  business_id      uuid not null references businesses(id) on delete cascade,
  name             text not null check (char_length(name) between 1 and 80),
  weekly           jsonb not null,
  holidays         jsonb not null default '[]'::jsonb,
  quebec_holidays  boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  unique (business_id, name)
);

create trigger business_schedules_updated_at before update on business_schedules
  for each row execute function set_updated_at();

alter table business_schedules enable row level security;
create policy business_schedules_member_read on business_schedules for select to authenticated
  using (mimt_business_member(business_id));
