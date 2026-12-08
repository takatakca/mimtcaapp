import type postgres from "postgres";

type Sql = postgres.Sql<{}>;
export type AudioKind = "greeting" | "hold_music";
export type AudioContentType = "audio/mpeg" | "audio/wav";
export interface AudioInput {
  name: string;
  kind: AudioKind;
  contentType: AudioContentType;
  audioBytes: Buffer;
}

/** All asset operations require the authorized business ID, never an asset ID alone. */
export class PostgresAudioRepository {
  constructor(private readonly sql: Sql) {}

  async create(businessId: string, input: AudioInput) {
    const [row] = await this.sql`insert into business_audio_assets
      (business_id, name, kind, content_type, audio_bytes)
      values (${businessId}, ${input.name.trim()}, ${input.kind}, ${input.contentType}, ${input.audioBytes})
      returning id, name, kind, content_type as "contentType", created_at as "createdAt",
        octet_length(audio_bytes) as "sizeBytes"`;
    if (!row) throw new Error("audio insert returned no row");
    return row;
  }

  async list(businessId: string) {
    return this.sql`select id, name, kind, content_type as "contentType",
      created_at as "createdAt", octet_length(audio_bytes) as "sizeBytes"
      from business_audio_assets where business_id = ${businessId}
      order by created_at desc, id`;
  }

  async get(businessId: string, id: string) {
    const [row] = await this.sql`select id, name, kind, content_type as "contentType",
      audio_bytes as "audioBytes" from business_audio_assets
      where business_id = ${businessId} and id = ${id}`;
    return row ?? null;
  }

  async remove(businessId: string, id: string): Promise<boolean> {
    const rows = await this.sql`delete from business_audio_assets
      where business_id = ${businessId} and id = ${id} returning id`;
    return rows.length === 1;
  }
}
