import { GREETING_MAX_S } from "@mimt/shared";
import { requestRecordingPermissionsAsync, useAudioPlayer, useAudioPlayerStatus, useAudioStream } from "expo-audio";
import { randomUUID } from "expo-crypto";
import { File, Paths } from "expo-file-system";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { Alert, AppState } from "react-native";
import { useSession } from "../auth/session";
import { useI18n, type TKey } from "../i18n";
import { GREETING_HZ, GreetingPcm } from "../lib/greetingPcm";
import { useCallState } from "../services/call";
import { Body, Button, ErrorText } from "./ui";

type Props = {
  busy: boolean;
  onEditing: (editing: boolean) => void;
  onSave: (uri: string) => Promise<boolean>;
};

type Draft = { file: File; seconds: number };

function removeDraft(file: File) {
  // Only the private cache file created for this take, never the active greeting.
  try { if (file.exists) file.delete(); } catch { /* Cache may have been evicted. */ }
}

/** Foreground-only voice capture. No network operations until explicit confirmation. */
export function AndroidGreetingRecorder({ busy, onEditing, onSave }: Props) {
  const { t } = useI18n();
  const { status, me } = useSession();
  const { status: call } = useCallState();
  const canRecord = status === "signedIn" && !!me && ["idle", "failed", "ended"].includes(call);
  const [phase, setPhase] = useState<"idle" | "starting" | "recording" | "draft" | "saving">("idle");
  const [seconds, setSeconds] = useState(0);
  const [problem, setProblem] = useState<TKey | null>(null);
  const focused = useRef(false);
  const take = useRef<object | null>(null);
  const capture = useRef<GreetingPcm | null>(null);
  const draft = useRef<Draft | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saving = useRef(false);
  const { stream } = useAudioStream({
    channels: 1, encoding: "int16", sampleRate: GREETING_HZ,
    onBuffer(buffer) {
      const audio = capture.current;
      if (!audio) return;
      try {
        const full = audio.append(buffer);
        setSeconds(Math.floor(audio.seconds));
        if (full) finish();
      } catch {
        discard("vmDraft.failed");
      }
    },
  });

  const stop = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    capture.current = null;
    try { stream.stop(); } catch { /* Expo may already have released it on unmount. */ }
  }, [stream]);

  const discard = useCallback((error: TKey | null = null) => {
    take.current = null;
    stop();
    if (draft.current) removeDraft(draft.current.file);
    draft.current = null;
    saving.current = false;
    setPhase("idle");
    setProblem(error);
    onEditing(false);
  }, [stop, onEditing]);

  useFocusEffect(useCallback(() => {
    focused.current = canRecord;
    const sub = AppState.addEventListener("change", state => {
      if (state !== "active" && take.current && !saving.current) discard("vmDraft.interrupted");
    });
    return () => {
      sub.remove();
      focused.current = false;
      if (take.current) discard();
    };
  }, [canRecord, me?.account.id, me?.user.id, discard]));

  async function begin() {
    if (busy || !focused.current || take.current || AppState.currentState !== "active") return;
    const token = {};
    take.current = token;
    setProblem(null);
    setPhase("starting");
    onEditing(true);
    try {
      const permission = await requestRecordingPermissionsAsync();
      if (take.current !== token) return;
      if (!permission.granted) return discard("vmSettings.micDenied");
      if (AppState.currentState !== "active") return discard("vmDraft.interrupted");
      setSeconds(0);
      capture.current = new GreetingPcm();
      await stream.start();
      if (take.current !== token) {
        if (!take.current) stop();
        return;
      }
      setPhase("recording");
      // Wall-clock backstop if Android stops delivering audio buffers.
      timer.current = setTimeout(finish, GREETING_MAX_S * 1000);
    } catch {
      if (take.current === token) discard("vmDraft.failed");
    }
  }

  function finish() {
    const audio = capture.current;
    if (!audio) return;
    stop();
    if (audio.seconds < 0.5) return discard("vmDraft.short");
    try {
      const file = new File(Paths.cache, `mimt-greeting-${randomUUID()}.wav`);
      file.create();
      draft.current = { file, seconds: Math.ceil(audio.seconds) };
      file.write(audio.wav());
      setPhase("draft");
    } catch {
      discard("vmDraft.failed");
    }
  }

  function confirm() {
    const local = draft.current;
    if (!local || busy || saving.current) return;
    Alert.alert(t("vmDraft.confirmTitle"), t("vmDraft.confirmBody"), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("vmDraft.upload"), onPress: async () => {
        if (draft.current !== local || saving.current || !focused.current || AppState.currentState !== "active") return;
        saving.current = true;
        setPhase("saving");
        const saved = await onSave(local.file.uri);
        if (draft.current !== local) return;
        if (saved) return discard();
        saving.current = false;
        setPhase("draft"); // Keep the same take available for retry.
      } },
    ]);
  }

  if (phase === "draft" && draft.current) {
    return (
      <>
        <Body>{t("vmDraft.ready", { seconds: draft.current.seconds })}</Body>
        <Preview uri={draft.current.file.uri} />
        <Button icon="cloud-upload" label={t("vmDraft.use")} onPress={confirm} disabled={busy} />
        <Button variant="ghost" label={t("vmDraft.discard")} onPress={() => discard()} />
      </>
    );
  }
  if (phase === "recording") {
    return (
      <>
        <Button icon="stop" variant="danger" label={t("vmDraft.stop", { seconds })} onPress={finish} />
        <Button variant="ghost" label={t("common.cancel")} onPress={() => discard()} />
      </>
    );
  }
  return (
    <>
      <Body muted>{t("vmDraft.local", { seconds: GREETING_MAX_S })}</Body>
      <Button icon="mic" label={t("vmSettings.record")} onPress={() => void begin()}
        loading={phase === "starting" || phase === "saving"} disabled={busy || !canRecord} />
      {problem ? <ErrorText>{t(problem)}</ErrorText> : null}
    </>
  );
}

function Preview({ uri }: { uri: string }) {
  const { t } = useI18n();
  const player = useAudioPlayer(uri);
  const status = useAudioPlayerStatus(player);
  return (
    <Button icon={status.playing ? "pause" : "play"} variant="secondary" disabled={!status.isLoaded}
      label={status.playing ? t("voicemail.pause") : t("vmDraft.play")}
      onPress={() => {
        if (status.playing) player.pause();
        else {
          if (status.didJustFinish || status.currentTime >= status.duration) void player.seekTo(0);
          player.play();
        }
      }}
    />
  );
}
