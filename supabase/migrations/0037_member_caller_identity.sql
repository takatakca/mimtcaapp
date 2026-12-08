-- Identité d'appel par membre (MIMT-DASHBOARD-SPEC §8-9): afficheur sortant préféré et deuxième identité avec horaire.
-- Additive seulement: sans ligne, le comportement actuel est inchangé (numéro du poste, sinon numéro principal).
-- Le numéro choisi est revalidé à chaque appel (l'entreprise doit le détenir): cette table ne donne aucun droit d'affichage.
-- Écritures par l'API seulement.

create table member_caller_identities (
  member_id            uuid primary key references business_members(id) on delete cascade,
  primary_kind         text not null check (primary_kind in ('business', 'extension', 'number')),
  primary_number       text check (primary_number is null or primary_number ~ '^\+1[2-9][0-9]{2}[2-9][0-9]{6}$'),
  secondary_kind       text check (secondary_kind is null or secondary_kind in ('business', 'extension', 'number')),
  secondary_number     text check (secondary_number is null or secondary_number ~ '^\+1[2-9][0-9]{2}[2-9][0-9]{6}$'),
  secondary_schedule_id uuid references business_schedules(id) on delete set null,
  secondary_when       text check (secondary_when is null or secondary_when in ('open', 'closed')),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  check ((primary_kind = 'number') = (primary_number is not null)),
  check (secondary_kind is null or ((secondary_kind = 'number') = (secondary_number is not null))),
  check (secondary_kind is not null or (secondary_number is null and secondary_when is null))
);

create trigger member_caller_identities_updated_at before update on member_caller_identities
  for each row execute function set_updated_at();

-- Lecture et écriture par l'API (rôle de service) seulement.
alter table member_caller_identities enable row level security;
