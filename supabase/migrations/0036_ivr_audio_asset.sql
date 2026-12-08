alter table ivr_menus
  add column greeting_audio_asset_id uuid references business_audio_assets(id) on delete set null;
