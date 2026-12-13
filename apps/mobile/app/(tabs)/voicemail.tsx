import { Ionicons } from "@expo/vector-icons";
import { planHas } from "@mimt/shared";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, FlatList, Pressable, RefreshControl, Share, StyleSheet, Text, TextInput, View } from "react-native";
import { api, API_URL, onSignedOut } from "../../src/api/client";
import type { VoicemailDto } from "../../src/api/types";
import { useSession } from "../../src/auth/session";
import { VoicemailAiSummary } from "../../src/components/Ai";
import { Body, Button, Card, ErrorText, Label, Screen, Title } from "../../src/components/ui";
import { useI18n } from "../../src/i18n";
import { textPeer, threadLink } from "../../src/lib/messaging";
import { formatPhone } from "../../src/lib/dial";
import { formatDuration, formatWhen } from "../../src/lib/format";
import { voicemailPlayAction } from "../../src/lib/voicemailPlayback";
import { shareFreshVoicemail } from "../../src/lib/voicemailShare";
import { useAsync } from "../../src/lib/useAsync";
import { callService } from "../../src/services/call";
import { boundedTime, filterVoicemails, nextVmRate, playbackClock, voicemailCallback } from "../../src/lib/inboxVm";
import { colors, radius, spacing, TAP, type } from "../../src/theme";

export default function VoicemailTab() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const list = useAsync(() => api.voicemails().then((r) => r.voicemails));
  const [openId, setOpenId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [onlyNew, setOnlyNew] = useState(false);
  const { setData } = list;
  const markHeard = useCallback((id: string) => {
    setData((rows) => rows?.map((vm) => vm.id === id ? { ...vm, listened: true } : vm) ?? null);
  }, [setData]);
  const { selected } = useLocalSearchParams<{ selected?: string }>();
  const [pinned, setPinned] = useState<string | null>(null);
  const listRef = useRef<FlatList<VoicemailDto>>(null);
  useFocusEffect(useCallback(() => {
    void list.reload();
    if (typeof selected === "string" && selected) {
      setQuery("");
      setOnlyNew(false);
      setPinned(selected);
      setOpenId(selected);
      listRef.current?.scrollToOffset({ offset: 0, animated: false });
      router.setParams({ selected: "" });
    }
  }, [list.reload, selected, router]));
  const matches = filterVoicemails(list.data ?? [], query, false, null);
  const newCount = matches.filter((vm) => !vm.listened).length;
  const rows = onlyNew ? filterVoicemails(matches, "", true, openId) : matches;

  function changeView(text: string, unread: boolean) {
    setOpenId(null);
    setPinned(null);
    setQuery(text);
    setOnlyNew(unread);
  }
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
      <FlatList
        ref={listRef}
        data={first ? [first, ...rows.filter((v) => v.id !== pinned)] : rows}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={{ gap: spacing.sm, marginBottom: spacing.md }}>
            <Title>{t("voicemail.title")}</Title>
            <Button icon="settings" variant="ghost" label={t("voicemail.settings")} onPress={() => router.push("/settings/voicemail")} />
            <View style={styles.search}>
              <TextInput
                value={query}
                accessibilityLabel={t("inboxVm.search")}
                placeholder={t("inboxVm.search")}
                placeholderTextColor={colors.silver}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                onChangeText={(text) => changeView(text, onlyNew)}
                style={[type.body, { flex: 1, paddingHorizontal: spacing.md }]}
              />
              {query ? (
                <Pressable accessibilityRole="button" accessibilityLabel={t("inboxVm.clear")}
                  onPress={() => changeView("", onlyNew)} style={styles.clear}>
                  <Text style={type.heading}>×</Text>
                </Pressable>
              ) : null}
            </View>
            <View style={styles.controls}>
              {[false, true].map((unread) => (
                <Pressable key={String(unread)} accessibilityRole="button"
                  accessibilityState={{ selected: onlyNew === unread }}
                  style={[styles.control, onlyNew === unread && { backgroundColor: colors.brandBlue }]}
                  onPress={() => changeView(query, unread)}>
                  <Text style={type.body}>{unread ? t("inboxVm.new", { count: newCount }) : t("inboxVm.all", { count: matches.length })}</Text>
                </Pressable>
              ))}
            </View>
            {list.errorKey ? <ErrorText>{t(list.errorKey)}</ErrorText> : null}
            {pinned && !first && !list.loading && !list.errorKey ? <Body muted>{t("voicemail.unavailable")}</Body> : null}
          </View>
        }
        keyExtractor={(v) => v.id}
        contentContainerStyle={{ padding: spacing.md }}
        refreshControl={<RefreshControl refreshing={list.loading} onRefresh={list.reload} tintColor={colors.electric} />}
        ListEmptyComponent={!list.loading && !list.errorKey && !pinned ? (
          <Body muted>{t(query.trim() && !matches.length ? "inboxVm.noMatches" : onlyNew ? "inboxVm.noNew" : "voicemail.empty")}</Body>
        ) : null}
        renderItem={({ item }) => (
          <Card>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: openId === item.id }}
              onPress={() => toggle(item)}
              style={({ pressed }) => ({ minHeight: TAP, justifyContent: "center", opacity: pressed ? 0.75 : 1 })}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                <View style={{ flex: 1 }}>
                  <Text style={[type.body, !item.listened && { color: colors.cyan, fontWeight: "700" }]}>
                    {item.from ? formatPhone(item.from) : t("voicemail.unknownCaller")}
                  </Text>
                  <Text style={type.secondary}>
                    {[!item.listened && t("inboxVm.unheard"), formatWhen(item.createdAt, locale, t),
                      item.durationS != null && formatDuration(item.durationS)].filter(Boolean).join(" · ")}
                  </Text>
                </View>
                <Ionicons accessible={false} name={openId === item.id ? "chevron-up" : "chevron-down"} size={20} color={colors.silver} />
              </View>
              {openId !== item.id && item.transcript ? (
                <Text style={[type.secondary, { marginTop: spacing.sm }]} numberOfLines={2}>{item.transcript}</Text>
              ) : null}
            </Pressable>
            {openId === item.id ? <VoicemailDetail vm={item} onHeard={markHeard} onDelete={() => remove(item)} /> : null}
          </Card>
        )}
      />
    </Screen>
  );
}

function VoicemailDetail({ vm, onDelete, onHeard }: { vm: VoicemailDto; onHeard: (id: string) => void; onDelete: () => void }) {
  const { t, locale } = useI18n();
  const { me, status: sessionStatus } = useSession();
  const router = useRouter();
  const recipient = vm.from && textPeer(vm.from);
  const callTarget = voicemailCallback(vm.from);
  // The audio GET records a listen. Merely opening a transcript must not request the media.
  const player = useAudioPlayer(null);
  const startPlayback = voicemailPlayAction(vm, api.voicemails, player);
  const [preparing, setPreparing] = useState(false);
  const starting = useRef(false);
  const status = useAudioPlayerStatus(player);
  const canTranscribe = !!me && planHas(me.account.plan, "vm_transcription");
  const { current, total, progress } = playbackClock(status.currentTime, status.duration, vm.durationS);
  const ready = status.isLoaded && !status.error && !preparing && sessionStatus === "signedIn";
  const seekable = ready && total > 0 && !status.isLive;
  const trackWidth = useRef(0);
  // iOS can hold the requested rate without sending a status event while paused.
  const [speed, setSpeed] = useState(1);
  const rate = speed.toLocaleString(locale) + "×";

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

  useEffect(() => {
    if (active.current && ready && status.playing && !vm.listened) onHeard(vm.id);
  }, [ready, status.playing, vm.id, vm.listened, onHeard]);

  async function seek(seconds: number) {
    const screen = active.current;
    if (!screen || !seekable) return;
    try {
      await player.seekTo(boundedTime(seconds, total));
    } catch {
      if (screen === active.current) Alert.alert(t("voicemail.title"), t("voicemail.noAudio"));
    }
  }

  function changeRate() {
    if (!active.current || !ready) return;
    try {
      const next = nextVmRate(speed);
      player.setPlaybackRate(next);
      setSpeed(next);
    } catch {
      Alert.alert(t("voicemail.title"), t("voicemail.noAudio"));
    }
  }

  function confirmCall() {
    const screen = active.current;
    if (!callTarget || !screen || sessionStatus !== "signedIn") return;
    Alert.alert(t("voicemail.callBack"), t("inboxVm.confirm", { number: callTarget }), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("voicemail.callBack"), onPress: () => {
        if (active.current !== screen) return;
        if (callTarget.startsWith("@")) void callService.connect(callTarget);
        else router.push({ pathname: "/(tabs)/dialer", params: { prefill: callTarget } });
      } },
    ]);
  }

  async function togglePlayback() {
    const screen = active.current;
    if (!screen || starting.current || sessionStatus !== "signedIn") return;
    try {
      if (status.playing) return player.pause();
      if (ready && !status.didJustFinish && current < total) return player.play();
    } catch {
      Alert.alert(t("voicemail.title"), t("voicemail.noAudio"));
      return;
    }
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
        <>
          <Button icon={status.playing ? "pause" : "play"}
            label={status.playing ? t("voicemail.pause") : t("voicemail.play")}
            loading={preparing} onPress={togglePlayback} />
          {status.error ? <ErrorText>{t("voicemail.noAudio")}</ErrorText> : null}
          <Pressable
            accessibilityRole="adjustable"
            accessibilityLabel={t("inboxVm.progress")}
            accessibilityState={{ disabled: !seekable }}
            accessibilityValue={{ text: formatDuration(current) + " / " + formatDuration(total) }}
            accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
            onAccessibilityAction={(e) => void seek(current + (e.nativeEvent.actionName === "increment" ? 10 : -10))}
            disabled={!seekable}
            onLayout={(e) => { trackWidth.current = e.nativeEvent.layout.width; }}
            onPress={(e) => { if (trackWidth.current) void seek(total * e.nativeEvent.locationX / trackWidth.current); }}
            style={{ minHeight: TAP, justifyContent: "center", gap: spacing.xs }}>
            <View pointerEvents="none" style={{ backgroundColor: colors.border, borderRadius: radius.sm }}>
              <View style={{ height: 6, backgroundColor: colors.cyan, borderRadius: radius.sm, width: `${progress * 100}%` }} />
            </View>
            <Text pointerEvents="none" style={[type.secondary, { textAlign: "center" }]}>{formatDuration(current)} / {formatDuration(total)}</Text>
          </Pressable>
          {ready ? (
            <View style={styles.controls}>
              {[-10, 10].map((offset) => (
                <Pressable key={offset} accessibilityRole="button" disabled={!seekable}
                  accessibilityLabel={t(offset < 0 ? "inboxVm.back" : "inboxVm.forward")}
                  onPress={() => void seek(current + offset)} style={styles.control}>
                  <Text style={type.body}>{offset < 0 ? "−10 s" : "+10 s"}</Text>
                </Pressable>
              ))}
              <Pressable accessibilityRole="button" accessibilityLabel={t("inboxVm.speed", { rate })}
                onPress={changeRate} style={styles.control}>
                <Text style={[type.body, { color: colors.cyan }]}>{rate}</Text>
              </Pressable>
            </View>
          ) : null}
        </>
      ) : (
        <Body muted>{t("voicemail.noAudio")}</Body>
      )}
      <View style={{ marginTop: spacing.md }}><Label>{t("voicemail.transcript")}</Label></View>
      {vm.transcript ? <Text selectable style={type.body}>{vm.transcript}</Text>
        : <Body muted>{canTranscribe ? t("common.empty") : t("voicemail.noTranscript")}</Body>}
      <VoicemailAiSummary vm={vm} />
      <View style={{ flexDirection: "row", gap: spacing.sm, marginTop: spacing.sm, flexWrap: "wrap" }}>
        {callTarget ? (
          <Button icon="call" variant="success" label={t("voicemail.callBack")} onPress={confirmCall} style={{ flexGrow: 1 }} />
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

const styles = StyleSheet.create({
  search: { flexDirection: "row", minHeight: TAP, backgroundColor: colors.midnight, borderRadius: radius.md, borderColor: colors.border, borderWidth: 1 },
  clear: { minWidth: TAP, minHeight: TAP, alignItems: "center", justifyContent: "center" },
  controls: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap" },
  control: {
    flexGrow: 1, minWidth: TAP, minHeight: TAP, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs,
    alignItems: "center", justifyContent: "center", backgroundColor: colors.midnightRaised, borderRadius: radius.md,
  },
});
