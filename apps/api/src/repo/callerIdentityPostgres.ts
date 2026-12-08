import type { CallerIdentityChoice } from "@mimt/shared";
import type postgres from "postgres";
import type { CallerIdentityInput, CallerIdentityRepository, CallerIdentityRow } from "./callerIdentity.js";

type Sql = postgres.Sql<{}>;
type Row = Record<string, any>;

const choice = (kind: string, number: string | null): CallerIdentityChoice =>
  kind === "number" ? { kind: "number", e164: number! } : kind === "extension" ? { kind: "extension" } : { kind: "business" };
const parts = (c: CallerIdentityChoice | undefined): [string | null, string | null] => (c ? [c.kind, c.kind === "number" ? c.e164 : null] : [null, null]);

const toRow = (r: Row): CallerIdentityRow => ({
  memberId: r.memberId,
  primary: choice(r.primaryKind, r.primaryNumber),
  secondary: r.secondaryKind
    ? { choice: choice(r.secondaryKind, r.secondaryNumber), scheduleId: r.secondaryScheduleId ?? null, when: r.secondaryWhen }
    : null,
  createdAt: r.createdAt,
  updatedAt: r.updatedAt,
});

export class PostgresCallerIdentityRepository implements CallerIdentityRepository {
  constructor(private readonly sql: Sql) {}

  async get(memberId: string) {
    const rows = await this.sql`select * from member_caller_identities where member_id = ${memberId}`;
    return rows[0] ? toRow(rows[0] as Row) : null;
  }
  async put(memberId: string, i: CallerIdentityInput) {
    const [pk, pn] = parts(i.primary);
    const [sk, sn] = parts(i.secondary?.choice);
    const sid = i.secondary?.scheduleId ?? null;
    const sw = i.secondary?.when ?? null;
    const rows = await this.sql`insert into member_caller_identities
        (member_id, primary_kind, primary_number, secondary_kind, secondary_number, secondary_schedule_id, secondary_when)
      values (${memberId}, ${pk}, ${pn}, ${sk}, ${sn}, ${sid}, ${sw})
      on conflict (member_id) do update set primary_kind = excluded.primary_kind, primary_number = excluded.primary_number,
        secondary_kind = excluded.secondary_kind, secondary_number = excluded.secondary_number,
        secondary_schedule_id = excluded.secondary_schedule_id, secondary_when = excluded.secondary_when
      returning *`;
    return toRow(rows[0] as Row);
  }
  async remove(memberId: string) {
    const rows = await this.sql`delete from member_caller_identities where member_id = ${memberId} returning member_id`;
    return rows.length === 1;
  }
}
