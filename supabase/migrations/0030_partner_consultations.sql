-- MIMT Connect: video consultations (issue #97, lot C point 6; docs/MIMT-CONNECT.md « Consultations vidéo »).
--
-- A partner (besoinavocat) books a video consultation for a linked person (the lawyer): a MIMT meeting on the
-- partner's business, hosted by that person, with a guest link the partner hands to its client. Only with the new
-- scope `video.host`, granted by the person on /lier like every other scope (never added to existing links).

-- 1. The scope name joins every scope check (links, required scopes, access log).
do $$
declare c record;
begin
  for c in
    select conrelid::regclass::text as tbl, conname
    from pg_constraint
    where contype = 'c'
      and conrelid in ('partner_member_links'::regclass, 'partner_access_log'::regclass)
      and pg_get_constraintdef(oid) like '%recordings.read%'
  loop
    execute format('alter table %s drop constraint %I', c.tbl, c.conname);
  end loop;
end $$;

alter table partner_member_links
  add constraint partner_member_links_scopes_known
    check (scopes <@ array['calls.read', 'calls.place', 'line.manage', 'subscription.read', 'porting.read', 'availability.manage', 'recordings.read', 'video.host']::text[]),
  add constraint partner_member_links_required_scopes_known
    check (required_scopes <@ array['calls.read', 'calls.place', 'line.manage', 'subscription.read', 'porting.read', 'availability.manage', 'recordings.read', 'video.host']::text[]);

alter table partner_access_log
  add constraint partner_access_log_scope_known
    check (scope in ('calls.read', 'calls.place', 'line.manage', 'subscription.read', 'porting.read', 'availability.manage', 'recordings.read', 'video.host'));

-- 2. Which meeting a partner booked, for which member, under which consent.
create table partner_consultations (
  id          uuid primary key default gen_random_uuid(),
  partner_id  uuid not null references partners(id) on delete cascade,
  member_id   uuid not null references partner_members(id) on delete cascade,
  link_id     uuid not null references partner_member_links(id) on delete cascade,
  meeting_id  uuid not null unique references meetings(id) on delete cascade,
  reference   text check (reference is null or char_length(reference) between 1 and 120),
  created_at  timestamptz not null default now()
);
create index partner_consultations_partner_idx on partner_consultations(partner_id, created_at desc);
create index partner_consultations_member_idx on partner_consultations(member_id, created_at desc);

-- 3. Webhook: the consultation ended (start, end, duration; never what was said).
alter table partner_webhook_events drop constraint partner_webhook_events_event_type_check;
alter table partner_webhook_events add constraint partner_webhook_events_event_type_check check (event_type in (
  'call.ringing', 'call.answered', 'call.completed', 'recording.ready', 'member.linked', 'member.unlinked', 'member.number_changed',
  'member.subscription_changed', 'member.port_in_updated', 'member.availability_changed', 'member.consent_updated',
  'consultation.ended'
));
