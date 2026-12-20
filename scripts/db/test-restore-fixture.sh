#!/usr/bin/env bash
# Synthetic data only. Use the same disposable PostgreSQL server as the weekly drill.
set -Eeuo pipefail
umask 077
cd "$(dirname "${BASH_SOURCE[0]}")"
work="$(mktemp -d -t mimt-fixture-XXXXXX)"
trap 'rm -rf -- "$work"' EXIT

bash drill-fixture.sh "$work/fixture.dump"
pg_restore --no-owner --no-acl --file="$work/base.sql" "$work/fixture.dump"

# Change only a copy of the generated SQL. The restore script creates its own scratch DB.
expect_rejection() {
  local sql="$1" reason="$2"
  cp "$work/base.sql" "$work/incomplete.sql"
  printf '\n%s\n' "$sql" >> "$work/incomplete.sql"
  if bash restore-drill.sh --fixture "$work/incomplete.sql" > "$work/check.log" 2>&1; then
    echo "Invalid fixture accepted: $reason" >&2
    exit 1
  fi
  if ! grep -Fxq "restore drill FAILED: $reason" "$work/check.log"; then
    echo "Unexpected fixture failure, expected: $reason" >&2
    tail -n 12 "$work/check.log" >&2
    exit 1
  fi
  echo "PASS: rejected $reason"
}

expect_rejection "UPDATE public.users SET display_name = 'Different' WHERE display_name = 'Drill';" \
  'fixture witness missing or duplicated'
expect_rejection "UPDATE public.mimt_schema_migrations SET name = 'unexpected.sql' WHERE name = (SELECT max(name) FROM public.mimt_schema_migrations);" \
  'fixture migration list differs from MIGRATION_ORDER'

expect_rejection "UPDATE public.mimt_schema_migrations SET sha256 = repeat('0', 64) WHERE name = '0012_number_holds.sql';" \
  'fixture migration digest mismatch'
expect_rejection "UPDATE public.number_holds SET expires_at = expires_at + interval '1 minute' WHERE status = 'checkout';" \
  'fixture hold data mismatch'
expect_rejection "DROP INDEX public.number_holds_live_e164;" \
  'fixture live hold exclusivity mismatch'

# Finish with the original custom archive, proving a fresh restoration and cleanup.
bash restore-drill.sh --fixture "$work/fixture.dump"
