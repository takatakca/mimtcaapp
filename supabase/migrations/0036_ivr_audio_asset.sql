alter table ivr_menus
  add column greeting_audio_asset_id uuid;

-- Composite FK enforces tenant equality even for direct SQL writes; deletion clears only the asset reference.
alter table ivr_menus
  add constraint ivr_menus_greeting_audio_asset_business_fk
  foreign key (business_id, greeting_audio_asset_id)
  references business_audio_assets (business_id, id)
  on delete set null (greeting_audio_asset_id);
