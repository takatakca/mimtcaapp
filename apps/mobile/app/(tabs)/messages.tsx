import { Ionicons } from "@expo/vector-icons";
import type { SpamLabel } from "@mimt/shared";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { FlatList, Pressable, RefreshControl, StyleSheet, Text, TextInput, View } from "react-native";
import { api } from "../../src/api/client";
import { toErrorKey } from "../../src/api/errors";
import type { ConversationDto } from "../../src/api/types";
import { useSession } from "../../src/auth/session";
import { AdBanner } from "../../src/components/Ads";
import { useSpamText } from "../../src/components/Ai";
import { Button, ErrorText, Screen } from "../../src/components/ui";
import { useI18n, type TKey } from "../../src/i18n";
import { formatPhone } from "../../src/lib/dial";
import { formatWhen } from "../../src/lib/format";
import { inboxView, previewMatch } from "../../src/lib/inbox";
import { threadLink } from "../../src/lib/messaging";
import { colors, radius, spacing, TAP, type } from "../../src/theme";

export default function Messages() {
  const { me } = useSession();
  return <Inbox key={me?.account.id} />;
}

function Filter({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress}
      style={({ pressed }) => [styles.filter, selected && styles.selected, pressed && styles.pressed]}>
      <Text style={[styles.filterText, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

function Inbox() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const spamText = useSpamText();
  const [rows, setRows] = useState<ConversationDto[]>([]);
  const [query, setQuery] = useState("");
  const [line, setLine] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [needsReply, setNeedsReply] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<TKey | null>(null);
  const revision = useRef(0);
  const view = useMemo(() => inboxView(rows, query, line, needsReply), [rows, query, line, needsReply]);

  // A slow request from a previous visit must not override a refresh after a reply.
  const reload = useCallback(async () => {
    const request = ++revision.current;
    setLoading(true);
    try {
      const { conversations } = await api.conversations();
      if (request !== revision.current) return;
      setRows(conversations);
      setError(null);
    } catch (e) {
      if (request === revision.current) setError(toErrorKey(e));
    } finally {
      if (request === revision.current) setLoading(false);
    }
  }, []);
  useFocusEffect(useCallback(() => {
    void reload();
    return () => { revision.current++; };
  }, [reload]));

  function chooseLine(value: string | null) {
    setLine(value);
    setExpanded(false);
  }

  const renderItem = ({ item }: { item: ConversationDto & { spamLabel?: SpamLabel } }) => {
    const peer = formatPhone(item.peer);
    const ownLine = t("inbox.line", { line: formatPhone(item.ourNumber) });
    const when = formatWhen(item.lastMessageAt, locale, t);
    const incoming = item.lastMessage.direction === "inbound";
    const spam = spamText(item.spamLabel);
    const preview = item.lastMessage.preview.trim() || t("inbox.noPreview");
    const hit = previewMatch(item.lastMessage.preview.trim(), query);
    const direction = t(incoming ? "inbox.received" : "inbox.outgoing");
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={[peer, when, ownLine, spam, direction, preview].filter(Boolean).join(", ")}
        onPress={() => router.push(threadLink(item.peer, item.ourNumber))}
        style={({ pressed }) => [styles.thread, pressed && styles.pressedThread]}
      >
        <View style={styles.top}>
          <Text style={styles.peer}>{peer}</Text>
          <Text style={styles.when}>{when}</Text>
        </View>
        <View style={styles.meta}>
          <Ionicons name={incoming ? "arrow-down-outline" : "arrow-up-outline"} size={16} color={incoming ? colors.cyan : colors.silver} />
          <Text style={[styles.line, incoming && styles.received]}>{ownLine}</Text>
        </View>
        {spam ? <Text style={styles.warning}>{spam}</Text> : null}
        <Text style={type.body} numberOfLines={hit ? undefined : 2}>
          {!incoming ? <Text style={styles.you}>{direction} · </Text> : null}
          {hit ? <>{hit.before}<Text style={styles.highlight}>{hit.match}</Text>{hit.after}</> : preview}
        </Text>
      </Pressable>
    );
  };

  const header = (
    <View style={styles.header}>
      <View style={styles.top}>
        <Text accessibilityRole="header" style={[type.title, styles.limitWidth]}>{t("messages.title")}</Text>
        <Button icon="create-outline" style={styles.compose} label={t("messages.new")} onPress={() => router.push("/thread/new")} />
      </View>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" accessibilityLabel={t("handle.title")} onPress={() => router.push("/settings/handle")}
          style={({ pressed }) => [styles.shortcut, pressed && styles.pressed]}>
          <Ionicons name="at" size={21} color={colors.cyan} />
          <Text style={styles.actionLabel}>{t("inbox.handle")}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t("activity.title")} accessibilityHint={t("activity.subtitle")}
          onPress={() => router.push("/activity")} style={({ pressed }) => [styles.shortcut, pressed && styles.pressed]}>
          <Ionicons name="pulse-outline" size={21} color={colors.cyan} />
          <Text style={styles.actionLabel}>{t("inbox.activity")}</Text>
        </Pressable>
      </View>
      <View style={styles.search}>
        <Ionicons name="search-outline" size={21} color={colors.silver} />
        <TextInput
          accessibilityRole="search" accessibilityLabel={t("inbox.search")} accessibilityHint={t("inbox.hint")}
          autoCorrect={false} autoCapitalize="none" returnKeyType="search" placeholder={t("inbox.search")}
          placeholderTextColor={colors.silver} value={query} onChangeText={setQuery} style={styles.input}
        />
        {query ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t("inbox.clear")} style={styles.clear} onPress={() => setQuery("")}>
            <Ionicons name="close-circle" size={23} color={colors.silver} />
          </Pressable>
        ) : null}
      </View>
      <View style={styles.filters}>
        <Filter selected={!needsReply} label={t("inbox.all", { count: view.total })} onPress={() => setNeedsReply(false)} />
        <Filter selected={needsReply} label={t("inbox.replies", { count: view.replies })} onPress={() => setNeedsReply(true)} />
      </View>
      {needsReply ? <Text style={type.secondary}>{t("inbox.explain")}</Text> : null}
      {view.lines.length > 1 || line ? (
        <>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded }} onPress={() => setExpanded(!expanded)}
            style={({ pressed }) => [styles.lineMenu, pressed && styles.pressed]}>
            <Ionicons name="options-outline" color={colors.cyan} size={20} />
            <Text style={styles.actionLabel}>{line ? t("inbox.line", { line: formatPhone(line) }) : t("inbox.allLines")}</Text>
            <Ionicons name={expanded ? "chevron-up" : "chevron-down"} color={colors.cyan} size={18} />
          </Pressable>
          {expanded ? (
            <View style={styles.filters}>
              <Filter label={t("inbox.allLines")} selected={!line} onPress={() => chooseLine(null)} />
              {view.lines.map((value) => (
                <Filter key={value} label={formatPhone(value)} selected={line === value} onPress={() => chooseLine(value)} />
              ))}
            </View>
          ) : null}
        </>
      ) : null}
      {error ? (
        <>
          <ErrorText>{t(error)}</ErrorText>
          <Button variant="secondary" icon="refresh" label={t("common.retry")} disabled={loading} onPress={reload} />
        </>
      ) : null}
    </View>
  );

  return (
    <Screen scroll={false} edges={["top"]}>
      <FlatList
        data={view.items}
        keyExtractor={(c) => c.ourNumber + "|" + c.peer}
        renderItem={renderItem}
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} tintColor={colors.electric} />}
        ListHeaderComponent={header}
        ListEmptyComponent={!loading && !error ? (
          <View style={styles.empty}>
            <Ionicons name={rows.length ? "search-outline" : "chatbubbles-outline"} color={colors.cyan} size={34} />
            <Text style={styles.emptyLabel}>{t(rows.length ? "inbox.none" : "messages.empty")}</Text>
            {rows.length ? (
              <Button variant="secondary" style={styles.limitWidth} label={t("inbox.showAll")} onPress={() => { setQuery(""); setNeedsReply(false); chooseLine(null); }} />
            ) : null}
          </View>
        ) : null}
      />
      <AdBanner />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.md, paddingBottom: spacing.lg },
  limitWidth: { maxWidth: "100%" },
  compose: { maxWidth: "100%", paddingHorizontal: spacing.md, minHeight: TAP, borderRadius: radius.pill },
  header: { paddingTop: spacing.sm, paddingBottom: spacing.sm, gap: spacing.xs },
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: spacing.xs },
  actions: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", columnGap: spacing.lg },
  shortcut: { flexDirection: "row", alignItems: "center", gap: spacing.xs, minHeight: TAP, maxWidth: "100%" },
  actionLabel: { fontSize: 16, fontWeight: "600", color: colors.cyan, flexShrink: 1 },
  search: { flexDirection: "row", alignItems: "center", paddingLeft: spacing.md, backgroundColor: colors.midnight,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.xs },
  input: { flex: 1, minWidth: 0, minHeight: TAP, ...type.body, paddingHorizontal: spacing.sm, paddingVertical: spacing.sm },
  clear: { width: TAP, minHeight: TAP, alignItems: "center", justifyContent: "center" },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  filter: { flexGrow: 1, maxWidth: "100%", minHeight: TAP, justifyContent: "center", paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs, backgroundColor: colors.midnightRaised, borderRadius: radius.md },
  selected: { backgroundColor: colors.brandBlue },
  filterText: { fontSize: 15, fontWeight: "600", textAlign: "center", color: colors.silver },
  selectedText: { color: colors.white, fontWeight: "700" },
  lineMenu: { flexDirection: "row", gap: spacing.sm, minHeight: TAP, alignItems: "center" },
  pressed: { opacity: 0.7 },
  thread: { paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.border, gap: spacing.xs, minHeight: TAP },
  pressedThread: { backgroundColor: colors.midnight },
  peer: { ...type.heading, fontSize: 18, maxWidth: "100%" },
  when: { fontSize: 14, color: colors.silver, fontVariant: ["tabular-nums"] },
  meta: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  line: { color: colors.silver, fontSize: 14, flexShrink: 1 },
  received: { color: colors.cyan },
  warning: { color: colors.warning, fontWeight: "600" },
  you: { color: colors.silver },
  highlight: { backgroundColor: colors.cyan, color: colors.navy, fontWeight: "700" },
  empty: { paddingVertical: spacing.lg, gap: spacing.md, alignItems: "center" },
  emptyLabel: { ...type.secondary, textAlign: "center" },
});
