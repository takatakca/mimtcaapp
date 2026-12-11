-- An API instance from before 0039 omits provider on INSERT, including the
-- INSERT side of ON CONFLICT. A constant 'fcm' default fails the iOS check
-- before the conflict handler can run. Derive the missing value per row.
-- Keep 0039's checksum, NOT NULL and platform/provider constraint intact.
alter table push_tokens alter column provider drop default;

create or replace function mimt_fill_push_token_provider() returns trigger
language plpgsql
set search_path = pg_catalog
as $$
begin
  new.provider := case new.platform when 'ios' then 'apns' when 'android' then 'fcm' end;
  return new;
end;
$$;

drop trigger if exists push_tokens_legacy_provider on push_tokens;
create trigger push_tokens_legacy_provider
  before insert on push_tokens
  for each row when (new.provider is null)
  execute function mimt_fill_push_token_provider();
