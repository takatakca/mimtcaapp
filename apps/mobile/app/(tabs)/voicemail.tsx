import { planHas } from "@mimt/shared";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { Alert, FlatList, RefreshControl, Share, View } from "react-native";
import { api, API_URL, onSignedOut } from "../../src/api/client";
import type { VoicemailDto } from "../../src/api/types";
import { useSession } from "../../src/auth/session";
import { VoicemailAiSummary } from "../../src/components/Ai";
import { Body, Button, Card, ErrorText, Label, Row, Screen, Title } from "../../src/components/ui";
import { useI18n } from "../../src/i18n";
import { textPeer, threadLink } from "../../src/lib/messaging";
import { formatPhone, toDialableVoice } from "../../src/lib/dial";
import { formatDuration, formatWhen } from "../../src/lib/format";
import { voicemailPlayAction } from "../../src/lib/voicemailPlayback";
import { shareFreshVoicemail } from "../../src/lib/voicemailShare";
import { useAsync } from "../../src/lib/useAsync";
import { callService } from "../../src/services/call";
import { colors, spacing } from "../../src/theme";

export default function VoicemailTab() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const list = useAsync(() => api.voicemails().then((r) => r.voicemails));
  const [openId, setOpenId] = useState<string | null>(null);
  const { selected } = useLocalSearchParams<{ selected?: string }>();
  const [pinned, setPinned] = useState<string | null>(null);
  const listRef = useRef<FlatList<VoicemailDto>>(null);
  useFocusEffect(useCallback(() => {
    void list.reload();
    if (typeof selected === "string" && selected) {
      setPinned(selected);
      setOpenId(selected);
      listRef.current?.scrollToOffset({ offset: 0, animated: false });
      router.setParams({ selected: "" });
    }
  }, [list.reload, selected, router]));
  const rows = list.data ?? [];
  const first = rows.find((v) => v.id === pinned);

  function toggle(vm: VoicemailDto) {
    setPinned(null);
    if (openId === vm.id) return setOpenId(null);
    setOpenId(vm.id);
  }

  function remove(vm: VoicemailDto) {
    Alert.alert(t("voicemail.title"), t("voicemail.deleteConfirm"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("common.delete"),
        style: "destructive",
        onPress: async () => {
          try {
            await api.deleteVoicemail(vm.id);
            setPinned(null);
            setOpenId(null);
            list.setData((current) => (current ?? []).filter((v) => v.id !== vm.id));
          } catch {
            Alert.alert(t("voicemail.title"), t("voicemail.deleteFailed"));
          }
        },
      },
    ]);
  }

  return (
    <Screen scroll={false} edges={["top"]}>
      <View style={{ paddingHorizontal: spacing.md, paddingTop: spacing.md }}>
        <Title>{t("voicemail.title")}</Title>
        <Button icon="settings" variant="ghost" label={t("voicemail.settings")} onPress={() => router.push("/settings/voicemail")} />
        {list.errorKey ? <ErrorText>{t(list.errorKey)}</ErrorText> : null}
      </View>
      <FlatList
        ref={listRef}
        data={first ? [first, ...rows.filter((v) => v.id !== pinned)] : rows}
        ListHeaderComponent={pinned && !first && !list.loading && !list.errorKey ? <Body muted>{t("voicemail.unavailable")}</Body> : null}
        keyExtractor={(v) => v.id}
        contentContainerStyle={{ padding: spacing.md }}
        refreshControl={<RefreshControl refreshing={list.loading} onRefresh={list.reload} tintColor={colors.electric} />}
        ListEmptyComponent={!list.loading ? <Body muted>{t("voicemail.empty")}</Body> : null}
        renderItem={({ item }) => (
          <Card>
            <Row
              icon="recording"
              title={item.from ? formatPhone(item.from) : t("voicemail.unknownCaller")}
              subtitle={`${formatWhen(item.createdAt, locale, t)} · ${formatDuration(item.durationS ?? 0)}`}
              onPress={() => void toggle(item)}
            />
            {openId === item.id ? <VoicemailDetail vm={item} onDelete={() => remove(item)} /> : null}
          </Card>
        )}
      />
    </Screen>
  );
}

function VoicemailDetail({ vm, onDelete }: { vm: VoicemailDto; onDelete: () => void }) {
  const { t } = useI18n();
  const { me, status: sessionStatus } = useSession();
  const router = useRouter();
  const recipient = vm.from && textPeer(vm.from);
  const callTarget = vm.from && toDialableVoice(vm.from);
  // The audio GET records a listen. Merely opening a transcript must not request the media.
  const player = useAudioPlayer(null);
  const startPlayback = voicemailPlayAction(vm, api.voicemails, player);
  const [preparing, setPreparing] = useState(false);
  const starting = useRef(false);
  const status = useAudioPlayerStatus(player);
  const canTranscribe = !!me && planHas(me.account.plan, "vm_transcription");
  const total = vm.durationS ?? status.duration ?? 0;

  const [sharing, setSharing] = useState(false);
  const active = useRef<object | null>(null);
  const pending = useRef(false);
  useFocusEffect(useCallback(() => {
    const invalidate = () => {
      active.current = null;
      starting.current = false;
      pending.current = false;
      // Expo may already have released the native player during unmount.
      try { player.pause(); } catch { /* No active player remains. */ }
    };
    active.current = {};
    setSharing(false);
    setPreparing(false);
    const unsubscribe = onSignedOut(invalidate);
    return () => {
      invalidate();
      unsubscribe();
    };
  }, [vm.id, me?.user.id, me?.account.id, sessionStatus, player]));

  async function togglePlayback() {
    const screen = active.current;
    if (!screen || starting.current || sessionStatus !== "signedIn") return;
    if (status.playing) return player.pause();
    if (status.isLoaded && !status.didJustFinish && status.currentTime < total) return player.play();
    starting.current = true;
    setPreparing(true);
    const result = await startPlayback(() => active.current === screen);
    if (active.current !== screen) return;
    starting.current = false;
    setPreparing(false);
    if (result === "failed") Alert.alert(t("voicemail.title"), t("voicemail.noAudio"));
  }

  function confirmShare() {
    const screen = active.current;
    if (!screen || pending.current || !vm.audioUrl || !me || sessionStatus !== "signedIn") return;
    pending.current = true;
    const isCurrent = () => active.current === screen;
    const cancel = () => {
      if (isCurrent()) pending.current = false;
    };
    Alert.alert(t("voicemail.share"), t("voicemail.shareConfirm"), [
      { text: t("common.cancel"), style: "cancel", onPress: cancel },
      {
        text: t("common.continue"),
        onPress: async () => {
          if (!isCurrent()) return;
          setSharing(true);
          const result = await shareFreshVoicemail({
            id: vm.id,
            apiUrl: API_URL,
            isCurrent,
            refresh: api.voicemails,
            present: (url) => Share.share({
              title: t("voicemail.share"),
              message: t("voicemail.shareMessage") + "\n" + url,
            }),
          });
          if (!isCurrent()) return;
          pending.current = false;
          setSharing(false);
          if (result === "failed") Alert.alert(t("voicemail.share"), t("voicemail.shareError"));
        },
      },
    ], { cancelable: true, onDismiss: cancel });
  }

  return (
    <View style={{ marginTop: spacing.sm }}>
      {vm.audioUrl ? (
        <Button
          icon={status.playing ? "pause" : "play"}
          label={`${status.playing ? t("voicemail.pause") : t("voicemail.play")} · ${formatDuration(status.currentTime)} / ${formatDuration(total)}`}
          loading={preparing}
          onPress={togglePlayback}
        />
      ) : (
        <Body muted>{t("voicemail.noAudio")}</Body>
      )}
      <Label>{t("voicemail.transcript")}</Label>
      <Body muted={!vm.transcript}>{vm.transcript ?? (canTranscribe ? t("common.empty") : t("voicemail.noTranscript"))}</Body>
      <VoicemailAiSummary vm={vm} />
      <View style={{ flexDirection: "row", gap: spacing.sm, marginTop: spacing.sm, flexWrap: "wrap" }}>
        {callTarget && callTarget !== "911" ? (
          <Button icon="call" variant="success" label={t("voicemail.callBack")} onPress={() => callService.connect(callTarget)} style={{ flexGrow: 1 }} />
        ) : null}
        {recipient ? (
          <Button icon="chatbubble-outline" variant="secondary" label={t("messages.new")} onPress={() => router.push(threadLink(recipient))} style={{ flexGrow: 1 }} />
        ) : null}
        <Button
          icon="share-outline"
          variant="secondary"
          label={t("voicemail.share")}
          disabled={!vm.audioUrl || !me || sessionStatus !== "signedIn"}
          loading={sharing}
          onPress={confirmShare}
          style={{ flexGrow: 1 }}
        />
        <Button icon="trash" variant="ghost" label={t("common.delete")} disabled={sharing} onPress={onDelete} style={{ flexGrow: 1 }} />
      </View>
    </View>
  );
}
