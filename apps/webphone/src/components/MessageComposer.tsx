import {
  MEDIA_LIMITS, MMS_MAX_ATTACHMENTS, MMS_MAX_TOTAL_BYTES, messageEstimate, normalizeHandle, planHas,
  type MessageDto, type MessageMediaDto,
} from "@mimt/shared";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { api, uploadFile } from "../api/client";
import { ApiClientError, toErrorKey } from "../api/errors";
import { useSession } from "../auth/SessionProvider";
import { env } from "../env";
import { useI18n } from "../i18n/I18nProvider";
import type { TKey } from "../i18n/core";
import { sendingLines } from "../lib/messageLines";
import { toDialable } from "../lib/dial";
import { Icon } from "./Icon";
import { ErrorNote } from "./ui";

export function validPhotos(files: readonly File[]) {
  return files.length <= MMS_MAX_ATTACHMENTS
    && files.every((file) => MEDIA_LIMITS.mms.contentTypes.includes(file.type) && file.size > 0 && file.size <= MEDIA_LIMITS.mms.maxBytes)
    && files.reduce((total, file) => total + file.size, 0) <= MMS_MAX_TOTAL_BYTES;
}

/** Local drafts only. Request an upload and transmit bytes strictly after an explicit send. */
export function useMessageDraft(peer: string, from: string | undefined, onSent: (message: MessageDto) => void) {
  const { me, refreshMe } = useSession();
  const [body, setBody] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<TKey | null>(null);
  const hasLine = Boolean(from && sendingLines(me).includes(from));
  const needsLine = !peer.trim().startsWith("@") && !hasLine;
  const canAttach = Boolean(hasLine && me && planHas(me.account.plan, "mms") && !peer.trim().startsWith("@"));

  async function send(e: FormEvent) {
    e.preventDefault();
    if (busy || (!body.trim() && !files.length)) return;
    const handle = peer.trim().startsWith("@");
    const to = handle ? normalizeHandle(peer) : toDialable(peer);
    if (!to || to === "911") return setError("messages.invalidTo");
    if (needsLine) return setError("messages.chooseLine");
    if (files.length && !canAttach) return setError("messages.photoNumber");
    if (!validPhotos(files)) return setError("messages.photoLimits");
    setBusy(true);
    setError(null);
    try {
      // Check the current account before sending bytes to storage, even if the draft was opened hours ago.
      if (files.length) {
        const latest = await api.me();
        if (!from || latest.account.id !== me?.account.id || !sendingLines(latest).includes(from)) return setError("messages.lineUnavailable");
        if (!planHas(latest.account.plan, "mms")) return setError("messages.photoNumber");
      }
      const mediaIds: string[] = [];
      for (const file of files) {
        const up = await api.createUpload({ purpose: "mms", contentType: file.type, sizeBytes: file.size });
        await uploadFile(up, file);
        mediaIds.push(up.mediaId);
      }
      const message = await api.sendMessage({
        to, body: body.trim(), ...(!handle && { from }), ...(mediaIds.length && { mediaIds }),
      });
      setBody("");
      setFiles([]);
      onSent(message);
      // A stale usage count must never turn a successful send into a retry.
      void refreshMe().catch(() => undefined);
    } catch (err) {
      const invalidPhoto = err instanceof ApiClientError && ["invalid_media", "media_too_large", "unsupported_media_type"].includes(err.code ?? "");
      setError(invalidPhoto ? "messages.photoLimits" : toErrorKey(err));
    } finally {
      setBusy(false);
    }
  }

  return { peer, from, body, setBody, files, setFiles, busy, error, setError, send, canAttach, needsLine };
}

function DraftPhoto({ file, disabled, onRemove }: { file: File; disabled: boolean; onRemove: () => void }) {
  const { t } = useI18n();
  const [url, setUrl] = useState("");
  useEffect(() => {
    if (!URL.createObjectURL) return;
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);
  return (
    <button type="button" className="chip" disabled={disabled} onClick={onRemove} aria-label={t("messages.removePhoto", { name: file.name })}>
      {url ? <img width={44} height={44} src={url} style={{ objectFit: "cover" }} alt="" /> : file.name}
      <Icon name="close" size={16} />
    </button>
  );
}

export function MessageComposer({ draft }: { draft: ReturnType<typeof useMessageDraft> }) {
  const { t, locale } = useI18n();
  const { me } = useSession();
  const { peer, from, body, setBody, files, setFiles, busy, error, setError, canAttach, needsLine } = draft;
  const picker = useRef<HTMLInputElement>(null);
  const invalidTarget = files.length > 0 && !canAttach;
  const estimate = messageEstimate({ body, peer, from, mms: files.length > 0, me, locale });
  return (
    <>
      <ErrorNote error={invalidTarget ? "messages.photoNumber" : error} />
      {files.length ? (
        <div className="chips" role="group" aria-label={t("messages.attachments")}>
          {files.map((file, index) => (
            <DraftPhoto key={index} file={file} disabled={busy} onRemove={() => {
              setError(null);
              setFiles(files.filter((_, i) => i !== index));
            }} />
          ))}
        </div>
      ) : null}
      {estimate && !invalidTarget ? (
        <p role="status" className="small" style={{ margin: "0 12px 6px", color: estimate.warn ? "var(--warn)" : "var(--silver)" }}>{estimate.text}</p>
      ) : null}
      <div className="composer">
        {canAttach ? (
          <>
            <input
              ref={picker} hidden multiple type="file" aria-label={t("messages.attachments")} accept={MEDIA_LIMITS.mms.contentTypes.join(",")}
              disabled={busy}
              onChange={(e) => {
                const selected = [...files, ...Array.from(e.target.files ?? [])];
                e.target.value = "";
                if (!validPhotos(selected)) return setError("messages.photoLimits");
                setError(null);
                setFiles(selected);
              }}
            />
            <button type="button" className="btn btn--ghost" disabled={busy || files.length >= MMS_MAX_ATTACHMENTS}
              onClick={() => picker.current?.click()} aria-label={t("messages.addPhoto")} title={t("messages.photoLimits")}>
              <Icon name="plus" />
            </button>
          </>
        ) : null}
        <label htmlFor="composer" className="sr-only">{t("messages.placeholder")}</label>
        <textarea
          id="composer" className="input composer__input" rows={1} maxLength={1600} disabled={busy}
          placeholder={t("messages.placeholder")} value={body} onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
        />
        <button type="submit" className="btn btn--primary" disabled={busy || needsLine || invalidTarget || (!body.trim() && !files.length)} aria-label={t("messages.send")}>
          <Icon name="send" size={18} />
        </button>
      </div>
    </>
  );
}

// The API proxies media through a temporary signed link. Never follow a sender-supplied third-party URL.
export function Photo({ media, reload }: { media: MessageMediaDto; reload: () => void }) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const [show, setShow] = useState(false);
  const { url, urlExpiresAt } = media;
  if (!url || !url.startsWith(`${env.apiUrl}/v1/media/${encodeURIComponent(media.id)}?`) || !MEDIA_LIMITS.mms.contentTypes.includes(media.contentType)) {
    return <span className="small">{t("messages.photoUnavailable")}</span>;
  }
  if (failed || (!show && (!urlExpiresAt || Date.parse(urlExpiresAt) <= Date.now()))) {
    return <button className="btn btn--ghost btn--sm" type="button" onClick={reload}>{t("messages.refreshPhotos")}</button>;
  }
  return show ? (
    <img src={url} alt={t("messages.photo")} referrerPolicy="no-referrer" style={{ display: "block", maxWidth: "100%", maxHeight: 300 }} onError={() => setFailed(true)} />
  ) : (
    <button type="button" className="btn btn--ghost btn--sm" onClick={() => setShow(true)}>{t("messages.showPhoto")}</button>
  );
}
