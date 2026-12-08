import type postgres from "postgres";
import type { AudioRepository, BusinessAudioAsset, NewBusinessAudioAsset } from "./audio.js";
type Sql = postgres.Sql<{}>;
type Summary = Omit<BusinessAudioAsset, "audioBytes">;
/** Every lookup, read and delete is scoped by business_id. */
export class PostgresAudioRepository implements AudioRepository {
  constructor(private readonly sql: Sql) {}
  async create(input: NewBusinessAudioAsset): Promise<Summary> {
    const [row] = await this.sql`insert into business_audio_assets
      (business_id,name,kind,content_type,audio_bytes)
      values (${input.businessId},${input.name},${input.kind},${input.contentType},${input.audioBytes})
      returning id,business_id as "businessId",name,kind,content_type as "contentType",created_at as "createdAt"`;
    if (!row) throw new Error("audio insert returned no row");
    return row as Summary;
  }
  async list(businessId: string): Promise<Summary[]> {
    return await this.sql`select id,business_id as "businessId",name,kind,content_type as "contentType",created_at as "createdAt"
      from business_audio_assets where business_id=${businessId} order by created_at desc,id` as unknown as Summary[];
  }
  async get(businessId: string,id: string): Promise<BusinessAudioAsset|null> {
    const [row] = await this.sql`select id,business_id as "businessId",name,kind,content_type as "contentType",
      audio_bytes as "audioBytes",created_at as "createdAt" from business_audio_assets where business_id=${businessId} and id=${id}`;
    return (row as BusinessAudioAsset|undefined) ?? null;
  }
  async getById(id: string): Promise<BusinessAudioAsset|null> {
    const [row] = await this.sql`select id,business_id as "businessId",name,kind,content_type as "contentType",audio_bytes as "audioBytes",created_at as "createdAt" from business_audio_assets where id=${id}`;
    return (row as BusinessAudioAsset|undefined) ?? null;
  }
  async remove(businessId: string,id: string): Promise<boolean> {
    const rows = await this.sql`delete from business_audio_assets where business_id=${businessId} and id=${id} returning id`;
    return rows.length === 1;
  }
}
