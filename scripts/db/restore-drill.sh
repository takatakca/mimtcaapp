#!/usr/bin/env bash
# Restore drill: proves a MIMT Postgres backup can actually be restored. Restores a dump into a THROWAWAY
# PostgreSQL database, then checks the schema and data look like MIMT production. Never touches production.
#
#   DRILL_DATABASE_URL=postgresql://postgres:pw@127.0.0.1:5432/postgres scripts/db/restore-drill.sh backup.dump
#
# Accepted dumps: pg_dump custom format (.dump / Coolify .dmp), gzip-compressed custom or plain SQL, plain SQL,
# and age-encrypted archives from scripts/db/backup-mimt.sh when MIMT_BACKUP_AGE_IDENTITY_FILE points to the
# private key file. The database host must be local (127.0.0.1, localhost or a socket): drills run on scratch servers.
# DRILL_DATABASE_URL must be a superuser connection to a maintenance database; the drill creates and drops
# its own database (mimt_restore_drill).
set -Eeuo pipefail
umask 077

die() { printf 'restore drill FAILED: %s\n' "$*" >&2; exit 1; }
# Only the generated fixture has an exact known data set and migration list.
fixture=false
if [[ "${1:-}" == "--fixture" ]]; then fixture=true; shift; fi
[[ $# -eq 1 ]] || die "usage: restore-drill.sh [--fixture] <dump-file>"
dump="$1"
[[ -s "$dump" ]] || die "dump file is missing or empty: $dump"
[[ -n "${DRILL_DATABASE_URL:-}" ]] || die "DRILL_DATABASE_URL is required (throwaway server, superuser)"
host="$(printf '%s' "$DRILL_DATABASE_URL" | sed -E 's#^[a-z]+://([^@/]*@)?([^:/?]*).*#\2#')"
[[ "$host" == "127.0.0.1" || "$host" == "localhost" || -z "$host" ]] || die "refusing a non-local database host ($host): drills only run on scratch servers"
for cmd in psql pg_restore createdb dropdb gzip mktemp; do command -v "$cmd" >/dev/null || die "missing $cmd"; done

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
work="$(mktemp -d -t mimt-drill-XXXXXX)"
trap 'rm -rf -- "$work"' EXIT
db="mimt_restore_drill"
admin_url="$DRILL_DATABASE_URL"
drill_url="$(printf '%s' "$DRILL_DATABASE_URL" | sed -E "s#/[^/?]*(\?|$)#/$db\1#")"

# 1. Decrypt / decompress into a plain archive.
src="$dump"
if head -c 22 "$src" | grep -q "age-encryption.org"; then
  [[ -n "${MIMT_BACKUP_AGE_IDENTITY_FILE:-}" ]] || die "dump is age-encrypted: set MIMT_BACKUP_AGE_IDENTITY_FILE"
  command -v age >/dev/null || die "missing age"
  age -d -i "$MIMT_BACKUP_AGE_IDENTITY_FILE" -o "$work/dump" "$src"
  src="$work/dump"
fi
if [[ "$(head -c 2 "$src" | od -An -tx1 | tr -d ' ')" == "1f8b" ]]; then
  gzip -dc "$src" >"$work/dump.unzipped"
  src="$work/dump.unzipped"
fi
format="sql"
[[ "$(head -c 5 "$src")" == "PGDMP" ]] && format="custom"
echo "dump: $(wc -c <"$dump") bytes, format $format"

# 2. Fresh database with the cluster roles production policies refer to (see deploy/coolify/mimt-postgres-bootstrap.sql).
dropdb --if-exists --maintenance-db="$admin_url" "$db"
createdb --maintenance-db="$admin_url" "$db"
psql -v ON_ERROR_STOP=1 -q "$admin_url" <<'SQL'
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN CREATE ROLE anon NOLOGIN; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN CREATE ROLE authenticated NOLOGIN; END IF;
END $$;
SQL

# 3. Restore. Ownership and grants are skipped: the drill only proves the data comes back.
if [[ "$format" == "custom" ]]; then
  pg_restore --no-owner --no-acl --exit-on-error --dbname="$drill_url" "$src" || die "pg_restore failed"
else
  psql -v ON_ERROR_STOP=1 -q "$drill_url" -f "$src" >/dev/null || die "SQL restore failed"
fi

# 4. Sanity checks: every migration recorded, core tables present and readable.
expected="$(sed -n '/MIGRATION_ORDER = \[/,/\]/p' "$root/apps/api/src/jobs/migrateStandalone.ts" | grep -oE '"[0-9]{4}_[a-z0-9_]+\.sql"' | tr -d '"' | sort)"
[[ -n "$expected" ]] || die "could not read MIGRATION_ORDER from apps/api/src/jobs/migrateStandalone.ts"
applied="$(psql -At "$drill_url" -c "select name from mimt_schema_migrations order by name" 2>/dev/null | sort)" || die "mimt_schema_migrations is missing"
if [[ "$fixture" == true ]]; then
  [[ "$applied" == "$expected" ]] || die "fixture migration list differs from MIGRATION_ORDER"
  witness="$(psql -X -At -v ON_ERROR_STOP=1 "$drill_url" -c "select count(*) from public.users where locale = 'fr-CA' and display_name = 'Drill'")"
  [[ "$witness" == 1 ]] || die "fixture witness missing or duplicated"
  # Only exercise the disposable fixture. Compare the migration ledger to the
  # checked-out SQL, then verify both data and behaviour of the unique index.
  expected_hashes="$(while IFS= read -r name; do
    digest="$(sha256sum "$root/supabase/migrations/$name" | cut -d' ' -f1)" || exit 1
    printf '%s|%s\n' "$name" "$digest"
  done <<<"$expected")" || die "cannot hash migration files"
  restored_hashes="$(psql -X -At -v ON_ERROR_STOP=1 "$drill_url" -c 'select name, sha256 from public.mimt_schema_migrations' | sort)"
  [[ "$restored_hashes" == "$expected_hashes" ]] || die "fixture migration digest mismatch"
  holds="$(psql -X -At -v ON_ERROR_STOP=1 "$drill_url" <<'SQL'
SELECT count(*), count(*) FILTER (WHERE
  (e164 = '+15145550101' AND status = 'held' AND ip_hash = 'fixture-a' AND token_hash = repeat('a', 64)
   AND expires_at - created_at = interval '10 minutes')
  OR (e164 = '+14385550102' AND status = 'checkout' AND ip_hash = 'fixture-b' AND token_hash = repeat('b', 64)
   AND expires_at - created_at = interval '30 minutes'))
FROM public.number_holds;
SQL
)"
  [[ "$holds" == '2|2' ]] || die "fixture hold data mismatch"
  # A duplicate must be refused for both states. After release, both slots must reopen.
  result="$(psql -X -qAt -v ON_ERROR_STOP=1 "$drill_url" <<'SQL'
BEGIN;
INSERT INTO public.number_holds (e164, token_hash, ip_hash, expires_at)
  SELECT e164, repeat('c', 64), 'fixture-other', now() + interval '10 minutes'
  FROM public.number_holds ON CONFLICT DO NOTHING;
SELECT count(*) FROM public.number_holds;
UPDATE public.number_holds SET status = 'released';
INSERT INTO public.number_holds (e164, token_hash, ip_hash, expires_at)
  SELECT DISTINCT e164, repeat('d', 64), 'fixture-next', now() + interval '10 minutes'
  FROM public.number_holds ON CONFLICT DO NOTHING;
SELECT count(*) FROM public.number_holds WHERE status = 'held';
ROLLBACK;
SQL
)"
  [[ "$result" == $'2\n2' ]] || die "fixture live hold exclusivity mismatch"
  echo "fixture: exact migration list, digests, user and number hold checks passed"
fi
missing="$(comm -23 <(printf '%s\n' "$expected") <(printf '%s\n' "$applied"))"
if [[ -n "$missing" ]]; then
  # A backup taken before the newest deploy legitimately lacks the newest migrations; anything older is a failure.
  newest="$(printf '%s\n' "$expected" | tail -n 3)"
  old_missing="$(comm -23 <(printf '%s\n' "$missing") <(printf '%s\n' "$newest"))"
  [[ -z "$old_missing" ]] || die "migrations missing from the backup: $(echo $old_missing)"
  echo "::warning::backup predates the newest migrations: $(echo $missing)"
fi
for t in users telecom_accounts phone_numbers messages; do
  n="$(psql -At "$drill_url" -c "select count(*) from $t")" || die "table $t is missing or unreadable"
  echo "rows in $t: $n"
done
echo "migrations recorded: $(printf '%s\n' "$applied" | grep -c .)"

dropdb --maintenance-db="$admin_url" "$db"
echo "restore drill OK"
