-- Which push service issued a device token (POST /v1/push/register `provider`).
-- fcm = Google, apns = Apple, hms = Huawei Push Kit (AppGallery builds), adm = Amazon Device Messaging (Fire tablets).
-- Backward compatible: existing rows and older clients (no provider) are apns on ios and fcm on android.
-- hms / adm tokens exist only on android; ios is always apns. Idempotent (the standalone runner may replay it).

alter table push_tokens add column if not exists provider text;
update push_tokens set provider = case when platform = 'ios' then 'apns' else 'fcm' end where provider is null;
alter table push_tokens alter column provider set not null;
alter table push_tokens alter column provider set default 'fcm';

alter table push_tokens drop constraint if exists push_tokens_provider_check;
alter table push_tokens add constraint push_tokens_provider_check check (
  (platform = 'ios' and provider = 'apns') or (platform = 'android' and provider in ('fcm', 'hms', 'adm'))
);
