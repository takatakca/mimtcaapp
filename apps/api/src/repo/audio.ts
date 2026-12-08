export type AudioKind = "greeting" | "hold_music";
export type AudioContentType = "audio/mpeg" | "audio/wav";
export interface BusinessAudioAsset {
  id: string; businessId: string; name: string; kind: AudioKind;
  contentType: AudioContentType; audioBytes: Buffer; createdAt: Date;
}
export interface NewBusinessAudioAsset {
  businessId: string; name: string; kind: AudioKind; contentType: AudioContentType; audioBytes: Buffer;
}
export interface AudioRepository {
  create(input: NewBusinessAudioAsset): Promise<Omit<BusinessAudioAsset, "audioBytes">>;
  list(businessId: string): Promise<Array<Omit<BusinessAudioAsset, "audioBytes">>>;
  get(businessId: string, id: string): Promise<BusinessAudioAsset | null>;
  /** Capability-token lookup; callers must verify the asset-scoped signed token first. */
  getById(id: string): Promise<BusinessAudioAsset | null>;
  remove(businessId: string, id: string): Promise<boolean>;
}
