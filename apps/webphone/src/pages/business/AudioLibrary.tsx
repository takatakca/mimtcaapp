import { useEffect, useState, type FormEvent } from "react";
import { api } from "../../api/client";
import { GreetingPreview, GreetingRecorder } from "../../components/GreetingRecorder";
import { ErrorNote, Loading } from "../../components/ui";
import { useI18n } from "../../i18n/I18nProvider";
import { useAsync } from "../../lib/useAsync";
import { useBusiness } from "./shared";

const MAX_BYTES = 10 * 1024 * 1024;
type AudioKind = "greeting" | "hold_music";

export function AudioLibrary() {
  const { t } = useI18n();
  const { id, canAdmin } = useBusiness();
  const list = useAsync(() => api.businessAudio(id), [id]);
  const [name, setName] = useState("");
  const [kind, setKind] = useState<AudioKind>("greeting");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 30_000); return () => window.clearInterval(timer); }, []);

  async function upload(event: FormEvent) {
    event.preventDefault();
    if (!file || !name.trim() || !["audio/mpeg", "audio/wav"].includes(file.type) || file.size < 1 || file.size > MAX_BYTES) {
      setError(t("biz.audio.invalid"));
      return;
    }
    setBusy(true); setError(null); setDone(false);
    try {
      await api.uploadBusinessAudio(id, file, name.trim(), kind);
      setFile(null); setName(""); setDone(true); list.reload();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally { setBusy(false); }
  }

  async function remove(assetId: string) {
    if (!window.confirm(t("biz.audio.deleteConfirm"))) return;
    setBusy(true); setError(null);
    try { await api.deleteBusinessAudio(id, assetId); list.reload(); }
    catch (e) { setError(e instanceof Error ? e.message : String(e)); }
    finally { setBusy(false); }
  }

  const assets = list.data?.assets ?? [];
  return (
    <section className="card" aria-labelledby="audio-library-title">
      <h2 id="audio-library-title" className="card__title">{t("biz.nav.audio")}</h2>
      <p className="muted small">{t("biz.audio.intro")}</p>
      {error ? <p className="note note--error" role="alert">{error}</p> : null}
      {done ? <p className="note note--success" role="status">{t("biz.audio.saved")}</p> : null}
      {canAdmin ? (
        <form className="stack" onSubmit={upload}>
          <label className="field">
            <span>{t("biz.audio.name")}</span>
            <input disabled={busy} className="input" value={name} onChange={e => setName(e.target.value)} maxLength={120} required />
          </label>
          <label className="field">
            <span>{t("biz.audio.kind")}</span>
            <select disabled={busy} className="input" value={kind} onChange={e => setKind(e.target.value as AudioKind)}>
              <option value="greeting">{t("biz.audio.greeting")}</option>
              <option value="hold_music">{t("biz.audio.hold")}</option>
            </select>
          </label>
          <label className="field">
            <span>{t("biz.audio.upload")}</span>
            <input className="input" type="file" disabled={busy} accept="audio/mpeg,audio/wav,.mp3,.wav" onChange={e => {
              setDone(false); setError(null); setFile(e.target.files?.[0] ?? null); e.target.value = "";
            }} />
          </label>
          {file ? (
            <GreetingPreview file={file} disabled={busy} onDiscard={() => { setFile(null); setError(null); }} />
          ) : kind === "greeting" ? (
            <GreetingRecorder disabled={busy} onSelect={(draft) => { setDone(false); setError(null); setFile(draft); }} />
          ) : null}
          <button className="btn btn--primary" type="submit" disabled={busy || !file || !name.trim()}>{t("biz.audio.upload")}</button>
        </form>
      ) : null}
      <ErrorNote error={list.error} onRetry={list.reload} />
      {list.loading ? <Loading /> : null}
      {!list.loading && assets.length === 0 ? <p className="muted">{t("biz.audio.empty")}</p> : null}
      {assets.some(asset => Date.parse(asset.audioUrlExpiresAt) - 30_000 <= now) && !list.loading ? <button type="button" className="btn btn--ghost btn--sm" onClick={list.reload}>{t("biz.audio.refresh")}</button> : null}
      <ul className="stack">
        {assets.map(asset => (
          <li key={asset.id} className="card">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <div><strong>{asset.name}</strong><p className="muted small">{t(asset.kind === "greeting" ? "biz.audio.greeting" : "biz.audio.hold")} · {asset.contentType}</p></div>
              {canAdmin ? <button type="button" className="btn btn--ghost btn--sm" disabled={busy} onClick={() => remove(asset.id)}>{t("biz.audio.delete")}</button> : null}
            </div>
            {Date.parse(asset.audioUrlExpiresAt) - 30_000 > now ? <audio controls preload="none" src={asset.audioUrl} /> : <p className="muted small">{t("biz.audio.refresh")}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
