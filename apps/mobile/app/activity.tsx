import { Redirect, Stack, useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, View } from "react-native";
import { api } from "../src/api/client";
import { useSession } from "../src/auth/session";
import { useSpamText } from "../src/components/Ai";
import { settingsHeader } from "../src/components/settingsHeader";
import { Body, Checkbox, Field, Notice, Row, Screen } from "../src/components/ui";
import { useI18n } from "../src/i18n";
import { filterActivity, recentActivity, type Activity } from "../src/lib/activity";
import { formatPhone, toDialableVoice } from "../src/lib/dial";
import { formatWhen } from "../src/lib/format";
import { sendingLines, textPeer, threadLink } from "../src/lib/messaging";
import { callService } from "../src/services/call";
import { colors, spacing } from "../src/theme";

export default function ActivityScreen() {
  const { me, status } = useSession();
  if (status === "signedOut") return <Redirect href="/welcome" />;
  return <Recent key={me?.account.id} />;
}

function Recent() {
  const { t, locale } = useI18n();
  const spamText = useSpamText();
  const { me } = useSession();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [followUp, setFollowUp] = useState(false);
  const [items, setItems] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [partial, setPartial] = useState(false);
  const revision = useRef(0);
  const results = useMemo(() => filterActivity(items, query, followUp), [items, query, followUp]);

  const reload = useCallback(async () => {
    const request = ++revision.current;
    setLoading(true);
    const [threads, calls, voicemails] = await Promise.allSettled([api.conversations(), api.calls(), api.voicemails()]);
    if (request !== revision.current) return;
    setPartial([threads, calls, voicemails].some((r) => r.status === "rejected"));
    setItems(recentActivity(
      threads.status === "fulfilled" ? threads.value.conversations : [],
      calls.status === "fulfilled" ? calls.value.calls : [],
      voicemails.status === "fulfilled" ? voicemails.value.voicemails : [],
    ));
    setLoading(false);
  }, []);
  useFocusEffect(useCallback(() => {
    void reload();
    return () => { ++revision.current; };
  }, [reload]));

  function renderItem({ item }: { item: Activity }) {
    const { peer, line } = item;
    const name = peer ? formatPhone(peer) : t("voicemail.unknownCaller");
    const when = formatWhen(item.at, locale, t);
    const spam = item.kind === "missed" ? spamText(item.spamLabel) : null;
    const channel = t(item.kind === "missed" ? "calls.missed" : item.kind === "message" ? "messages.title" : "voicemail.title");
    const subtitle = [spam, channel, when, line && formatPhone(line), item.preview].filter(Boolean).join(" · ");
    const openThread = () => peer && router.push(threadLink(peer, line));
    const lineAvailable = !line || sendingLines(me?.numbers ?? []).includes(line);
    const canText = peer && lineAvailable && textPeer(peer);
    const voice = peer && toDialableVoice(peer);
    const canCall = voice && voice !== "911" && lineAvailable;
    function missedActions() {
      if (!peer) return;
      Alert.alert(name, subtitle, [
        ...(canText ? [{ text: t("messages.new"), onPress: openThread }] : []),
        ...(canCall ? [{ text: t("voicemail.callBack"), onPress: () => void callService.connect(peer, { callerId: line }) }] : []),
        { text: t("common.cancel"), style: "cancel" },
      ]);
    }
    return (
      <Row title={name} subtitle={subtitle}
        icon={item.kind === "message" ? "chatbubble-outline" : item.kind === "missed" ? "call-outline" : "recording-outline"}
        onPress={item.kind === "message" ? openThread : item.kind === "voicemail"
          ? () => router.push({ pathname: "/voicemail", params: { selected: item.voicemailId } })
          : canText || canCall ? missedActions : undefined}
      />
    );
  }

  return (
    <Screen scroll={false} edges={["bottom"]}>
      <Stack.Screen options={{ ...settingsHeader, title: t("activity.title"), headerBackTitle: t("common.back") }} />
      <View style={styles.filters}>
        <Field label={t("contacts.search")} value={query} onChangeText={setQuery} placeholder={t("activity.placeholder")}
          returnKeyType="search" clearButtonMode="while-editing" autoCorrect={false} autoCapitalize="none" />
        <Checkbox checked={followUp} onChange={setFollowUp} label={t("activity.only")} />
      </View>
      <FlatList data={results} keyExtractor={(item) => item.key} renderItem={renderItem} keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} tintColor={colors.electric} />}
        ListHeaderComponent={
          <>
            <Body muted>{t(followUp ? "activity.focus" : "activity.scope")}</Body>
            {partial ? <Notice tone="warning">{t("activity.partial")}</Notice> : null}
          </>
        }
        ListEmptyComponent={!loading && !partial ? <Body muted>{t("activity.empty")}</Body> : null}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: { paddingHorizontal: spacing.md, paddingTop: spacing.sm },
  list: { paddingHorizontal: spacing.md, paddingBottom: spacing.lg },
});
