import { GREETING_MAX_S } from "@mimt/shared";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nProvider";
import { convertGreeting } from "../lib/greetingWav";
import { Icon } from "./Icon";
import { usePhone } from "../phone/PhoneProvider";

type Take = { recorder?: MediaRecorder; timer?: number };

function release(take: Take) {
  window.clearTimeout(take.timer);
  const recorder = take.recorder;
  if (!recorder) return;
  if (recorder.state !== "inactive") recorder.stop();
  recorder.stream.getTracks().forEach((track) => track.stop());
}

/** Local draft only. The enclosing form handles upload after explicit confirmation. */
export function GreetingRecorder({ disabled, onSelect }: { disabled: boolean; onSelect: (file: File) => void }) {
  const { t } = useI18n();
  const { state } = usePhone();
  const inCall = !["idle", "ended", "failed"].includes(state.status);
  const current = useRef<Take | null>(null);
  const [phase, setPhase] = useState<"idle" | "request" | "record" | "encode" | "error">("idle");
  const [remaining, setRemaining] = useState(GREETING_MAX_S);

  function cancel() {
    const take = current.current;
    current.current = null;
    if (take) release(take);
  }

  useEffect(() => {
    function interrupt() {
      cancel();
      setPhase("idle");
    }
    const onVisibility = () => { if (document.hidden) interrupt(); };
    if (inCall || disabled) interrupt();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      cancel();
    };
  }, [inCall, disabled]);

  useEffect(() => {
    if (phase !== "record") return;
    const start = Date.now();
    const timer = window.setInterval(() => setRemaining(Math.max(0, GREETING_MAX_S - Math.floor((Date.now() - start) / 1000))), 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder || !window.OfflineAudioContext) return null;

  async function start() {
    if (disabled || inCall || current.current) return;
    const take: Take = {};
    current.current = take;
    setPhase("request");
    const fail = () => {
      if (current.current !== take) return;
      cancel();
      setPhase("error");
    };
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (current.current !== take) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      let recorder: MediaRecorder;
      try { recorder = take.recorder = new MediaRecorder(stream); }
      catch { stream.getTracks().forEach((track) => track.stop()); return fail(); }
      const parts: Blob[] = [];
      recorder.ondataavailable = (event) => { if (event.data.size) parts.push(event.data); };
      recorder.onerror = fail;
      recorder.onstop = async () => {
        if (current.current !== take) return;
        release(take);
        setPhase("encode");
        try {
          const file = await convertGreeting(new Blob(parts, { type: recorder.mimeType }));
          if (current.current !== take) return;
          current.current = null;
          setPhase("idle");
          onSelect(file);
        } catch { fail(); }
      };
      recorder.start();
      setRemaining(GREETING_MAX_S);
      setPhase("record");
      take.timer = window.setTimeout(() => release(take), GREETING_MAX_S * 1000);
    } catch { fail(); }
  }

  return (
    <div className="row row--wrap">
      {phase === "idle" || phase === "error" ? (
        <>
          <button type="button" className="btn btn--ghost btn--sm" disabled={disabled || inCall} onClick={start}><Icon name="mic" size={16} /> {t("rec.start")}</button>
          <span className="muted small">{inCall ? t("rec.inCall") : t("rec.hint", { seconds: GREETING_MAX_S })}</span>
          {phase === "error" ? <span className="field__error" role="alert">{t("rec.error")}</span> : null}
        </>
      ) : (
        <>
          {phase === "record" ? (
            <>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => current.current && release(current.current)}>{t("rec.stop")}</button>
              <span role="timer">{t("rec.time", { seconds: remaining })}</span>
            </>
          ) : <span role="status">{t(phase === "request" ? "rec.request" : "rec.encode")}</span>}
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => { cancel(); setPhase("idle"); }}>{t("common.cancel")}</button>
        </>
      )}
    </div>
  );
}

export function GreetingPreview({ file, disabled, onDiscard }: { file: File; disabled: boolean; onDiscard: () => void }) {
  const { t } = useI18n();
  const [url, setUrl] = useState("");
  useEffect(() => {
    if (!URL.createObjectURL || !file.type.startsWith("audio/")) return;
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);
  return (
    <div className="row row--wrap">
      <span className="small" style={{ overflowWrap: "anywhere" }}>{file.name}</span>
      {url ? <audio style={{ maxWidth: "100%" }} controls src={url} aria-label={t("rec.preview")} /> : null}
      <button type="button" className="btn btn--ghost btn--sm" disabled={disabled} onClick={onDiscard}>{t("rec.discard")}</button>
    </div>
  );
}
