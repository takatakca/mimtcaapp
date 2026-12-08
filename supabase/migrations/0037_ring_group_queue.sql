-- Opt-in Twilio FIFO queue for a ring group. Existing groups remain unchanged (disabled).
alter table ring_groups
  add column queue_enabled boolean not null default false,
  add column queue_max_wait_s integer not null default 300
    check (queue_max_wait_s between 30 and 1800),
  add column queue_audio_asset_id uuid;

-- Hold music is private to the same business as the ring group.
alter table ring_groups
  add constraint ring_groups_queue_audio_business_fk
  foreign key (business_id, queue_audio_asset_id)
  references business_audio_assets (business_id, id)
  on delete set null (queue_audio_asset_id);
