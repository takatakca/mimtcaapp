import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { api } from "../../src/api/client";
import type { CallRecord } from "../../src/api/types";
import { useSession } from "../../src/auth/session";
import { AdBanner } from "../../src/components/Ads";
import { useSpamText } from "../../src/components/Ai";
import { PhoneKeypad } from "../../src/components/PhoneKeypad";
import { Body, Button, ErrorText, Notice, Screen, Title } from "../../src/components/ui";
import { useI18n, type TKey } from "../../src/i18n";
import { isBlockedPeer } from "../../src/lib/callControls";
import { formatDuration, formatWhen } from "../../src/lib/format";
import { sendingLines, threadLink } from "../../src/lib/messaging";
import {
  callFilters, callHistory, displayNumber, emptyHistory, filterCalls, recentActions, recentStatus, type CallFilter,
} from "../../src/lib/recentCalls";
import { useAsync } from "../../src/lib/useAsync";
import { confirmBlockToggle } from "../../src/services/blocks";
import { callService } from "../../src/services/call";
import { colors, radius, spacing, TAP } from "../../src/theme";

export default function Calls() {
  const { t } = useI18n();
  const { me } = useSession();
  const router = useRouter();
  const [tab, setTab] = useState<"keypad" | "recents">("recents");
  return (
    <Screen scroll={false} edges={["top"]}>
      <View style={styles.top}>
        <View style={styles.title}>
          <Title>{t("calls.title")}</Title>
          <Button variant="secondary" icon="at" label={t("handle.contact")} onPress={() => router.push("/settings/handle")} />
        </View>
        <View style={styles.segment} accessibilityRole="tablist">
          {(["recents", "keypad"] as const).map((key) => (
            <Pressable key={key} accessibilityRole="tab" accessibilityState={{ selected: tab === key }}
              onPress={() => setTab(key)} style={[styles.segmentItem, tab === key && styles.segmentOn]}>
              <Text style={[styles.segmentText, tab === key && styles.on]}>
                {t(key === "keypad" ? "calls.keypad" : "calls.recents")}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
      {tab === "keypad" ? <PhoneKeypad key={me?.account.id} /> : <Recents key={me?.account.id} />}
      {tab === "recents" ? <AdBanner /> : null}
    </Screen>
  );
}

function Recents() {
  const { t, locale } = useI18n();
  const { me } = useSession();
  const router = useRouter();
  const lines = sendingLines(me?.numbers ?? []);
  const [list, setList] = useState(emptyHistory);
  const [history] = useState(() => callHistory(api.calls, setList));
  const blocks = useAsync(api.blocks);
  const [info, setInfo] = useState<TKey | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<CallFilter>("all");
  const visible = useMemo(() => filterCalls(list.calls, filter, query), [list.calls, filter, query]);
  const filtered = filter !== "all" || !!query.trim();
  const spamText = useSpamText();

  useFocusEffect(useCallback(() => {
    void history.refresh();
    return history.cancel;
  }, [history]));

  async function menu(peer: string) {
    if (!blocks.data) return;
    const key = await confirmBlockToggle(t, peer, isBlockedPeer(blocks.data.blocks, peer));
    if (!key) return;
    setInfo(key);
    await blocks.reload();
  }

  function renderItem({ item }: { item: CallRecord }) {
    const actions = recentActions(item, lines);
    const incoming = item.direction === "inbound";
    const blocked = isBlockedPeer(blocks.data?.blocks, item.peer);
    const status = recentStatus(item);
    const title = actions.known ? displayNumber(item.peer) : t("recent.unknown");
    const line = item.ourNumber ? t("recent.line", { number: displayNumber(item.ourNumber) }) : null;
    const detail = [
      spamText(item.spamLabel), status && t(status), t(incoming ? "calls.incoming" : "calls.outgoing"),
      formatWhen(item.startedAt, locale, t), item.durationS ? formatDuration(item.durationS) : null,
    ].filter(Boolean).join(" · ");
    const identity = [item.kind === "app" && t("recent.app"), line, actions.stale && t("recent.retired")].filter(Boolean).join(" · ");
    const callLabel = actions.call ? t("contacts.call", { name: title }) : title;
    const blockable = actions.block && !!blocks.data && !blocks.errorKey;

    return (
      <View style={styles.row}>
        <Pressable
          accessibilityRole={actions.call ? "button" : "text"}
          accessibilityLabel={[callLabel, detail, identity].filter(Boolean).join(". ")}
          disabled={!actions.call && !blockable}
          onPress={actions.call ? () => callService.connect(item.peer, { callerId: actions.callerId }) : undefined}
          onLongPress={blockable ? () => menu(item.peer) : undefined}
          style={({ pressed }) => [styles.record, pressed && styles.pressed]}
        >
          <Ionicons name={blocked ? "ban" : item.missed ? "call-outline" : incoming ? "arrow-down" : "arrow-up"}
            size={20} color={item.missed ? colors.warning : colors.cyan} />
          <View style={styles.column}>
            <Text style={styles.number}>{title}</Text>
            <Text style={[styles.meta, item.missed && styles.missed]}>{detail}</Text>
            {identity ? <Text style={styles.meta}>{identity}</Text> : null}
          </View>
        </Pressable>
        {actions.text ? (
          <Pressable accessibilityRole="button"
            accessibilityLabel={[t("contacts.text", { name: title }), line].filter(Boolean).join(". ")}
            onPress={() => router.push(threadLink(item.peer, item.ourNumber))}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
            <Ionicons name="chatbubble-outline" size={22} color={colors.cyan} />
          </Pressable>
        ) : null}
        {blockable ? (
          <Pressable accessibilityRole="button"
            accessibilityLabel={t(blocked ? "blocks.unblock" : "blocks.block") + " " + title}
            onPress={() => menu(item.peer)}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
            <Ionicons name="ellipsis-vertical" size={22} color={colors.silver} />
          </Pressable>
        ) : null}
      </View>
    );
  }

  return (
    <FlatList
      data={visible}
      keyExtractor={(item) => item.id}
      keyboardShouldPersistTaps="handled"
      onEndReached={!filtered && !list.failure ? history.older : undefined}
      onEndReachedThreshold={0.3}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      refreshControl={<RefreshControl refreshing={list.loading === "refresh"} onRefresh={history.refresh} tintColor={colors.electric} />}
      ListHeaderComponent={
        <>
          <View style={styles.search}>
            <Ionicons name="search" size={20} color={colors.silver} />
            <TextInput accessibilityLabel={t("recent.search")} placeholder={t("recent.search")} placeholderTextColor={colors.silver}
              value={query} onChangeText={setQuery} autoCorrect={false} autoCapitalize="none" returnKeyType="search" style={styles.input} />
            {query ? (
              <Pressable accessibilityRole="button" accessibilityLabel={t("recent.clear")} style={styles.iconButton} onPress={() => setQuery("")}>
                <Ionicons name="close-circle" size={22} color={colors.silver} />
              </Pressable>
            ) : null}
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.filters}>
            {callFilters.map((key) => (
              <Pressable key={key} accessibilityRole="button" accessibilityState={{ selected: key === filter }}
                style={[styles.filter, key === filter && styles.active]} onPress={() => setFilter(key)}>
                <Text style={[styles.filterText, key === filter && styles.selected]}>{t(`recent.${key}`)}</Text>
              </Pressable>
            ))}
          </ScrollView>
          {filtered ? (
            <Text accessibilityLiveRegion="polite" style={styles.meta}>{t("recent.results", { shown: visible.length, total: list.calls.length })}</Text>
          ) : null}
          {list.failure === "refresh" ? (
            <View>
              <ErrorText>{t("recent.refreshFailed")}</ErrorText>
              <Button icon="refresh" label={t("common.retry")} onPress={history.refresh} />
            </View>
          ) : null}
          {blocks.errorKey && !list.failure ? (
            <View>
              <ErrorText>{t("recent.blockUnavailable")}</ErrorText>
              <Button variant="ghost" icon="refresh" label={t("common.retry")} loading={blocks.loading} onPress={blocks.reload} />
            </View>
          ) : null}
          {info ? <Notice tone={info.startsWith("error.") ? "warning" : "success"}>{t(info)}</Notice> : null}
        </>
      }
      ListEmptyComponent={!list.loading && !list.failure ? <Body muted>{t(filtered ? "recent.noMatch" : "calls.empty")}</Body> : null}
      ListFooterComponent={
        list.nextCursor && list.failure !== "refresh" && list.loading !== "refresh" ? (
          <View>
            {list.failure === "older" ? <ErrorText>{t("recent.olderFailed")}</ErrorText> : null}
            {list.loading === "older" ? (
              <Text accessibilityLiveRegion="polite" style={styles.meta}>{t("recent.loadingOlder")}</Text>
            ) : (
              <Button variant="ghost" label={t(list.failure === "older" ? "common.retry" : "recent.older")} onPress={history.older} />
            )}
          </View>
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create({
  top: { paddingHorizontal: spacing.md, paddingTop: spacing.sm },
  title: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center" },
  segment: { flexDirection: "row", backgroundColor: colors.midnight, borderRadius: radius.pill, padding: 4, marginBottom: spacing.sm },
  segmentItem: { flex: 1, minHeight: TAP, borderRadius: radius.pill, alignItems: "center", justifyContent: "center" },
  segmentOn: { backgroundColor: colors.electric },
  segmentText: { color: colors.white, fontWeight: "700", fontSize: 16 },
  on: { color: colors.navy },
  list: { paddingHorizontal: spacing.md, paddingBottom: spacing.lg },
  search: { flexDirection: "row", alignItems: "center", paddingLeft: spacing.md, backgroundColor: colors.midnight, borderRadius: radius.md },
  input: { flex: 1, fontSize: 16, color: colors.white, paddingHorizontal: spacing.sm, minHeight: TAP },
  filters: { gap: spacing.sm, paddingVertical: spacing.sm },
  filter: { minHeight: TAP, borderRadius: radius.pill, paddingHorizontal: spacing.md, justifyContent: "center",
    borderColor: colors.border, borderWidth: 1 },
  active: { borderColor: colors.electric, backgroundColor: colors.midnightRaised },
  filterText: { fontSize: 15, color: colors.silver, fontWeight: "600" },
  selected: { color: colors.cyan },
  row: { flexDirection: "row", alignItems: "center", borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  record: { flex: 1, flexDirection: "row", alignItems: "center", paddingVertical: spacing.md, gap: spacing.sm, minHeight: TAP },
  column: { flex: 1, gap: spacing.xs },
  number: { color: colors.white, fontSize: 17, fontWeight: "700" },
  meta: { color: colors.silver, fontSize: 14 },
  missed: { color: colors.warning },
  pressed: { backgroundColor: colors.midnightRaised },
  iconButton: { width: TAP, minHeight: TAP, alignItems: "center", justifyContent: "center" },
});
