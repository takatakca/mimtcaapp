import { Ionicons } from "@expo/vector-icons";
import { getRecordingPermissionsAsync } from "expo-audio";
import { getPermissionsAsync } from "expo-notifications";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { AppState, Linking, Platform, StyleSheet, Text, View } from "react-native";
import { API_URL } from "../src/api/client";
import { useSession } from "../src/auth/session";
import { Body, Button, ErrorText, Screen, Title, type IconName } from "../src/components/ui";
import { useI18n, type TKey } from "../src/i18n";
import { canRegisterPush } from "../src/lib/pushConfig";
import { healthyResponse, inboundLabel, permissionLabel } from "../src/lib/phoneReadiness";
import { useCallState } from "../src/services/call";
import { colors, radius, spacing } from "../src/theme";

type Result = { audio: TKey; alerts: TKey; service: TKey };
const unknown: Result = { audio: "check.unknown", alerts: "check.unknown", service: "check.unknown" };

// No authentication, permission request, message, recording or test call. A healthy public API
// confirms connectivity only. Voice registration is read independently from the native SDK.
export default function DeviceCheck() {
  const { t } = useI18n();
  const { status } = useSession();
  const { registered } = useCallState();
  const router = useRouter();
  const [results, setResults] = useState<Result>(unknown);
  const [busy, setBusy] = useState(true);
  const [failed, setFailed] = useState(false);
  const active = useRef<AbortController | null>(null);
  const refresh = useCallback(async () => {
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    setFailed(false);
    setBusy(true);
    const timer = setTimeout(() => controller.abort(), 5500);
    try {
      const [audio, alerts, connected] = await Promise.all([
        getRecordingPermissionsAsync().then((p) => permissionLabel(p.status)).catch(() => "check.unknown" as const),
        getPermissionsAsync().then((p) => permissionLabel(p.status)).catch(() => "check.unknown" as const),
        fetch(API_URL + "/healthz", { signal: controller.signal, credentials: "omit", headers: { "Cache-Control": "no-cache" } })
          .then(async r => healthyResponse(r.ok, await r.json())).catch(() => false),
      ]);
      if (active.current === controller) setResults({ audio, alerts, service: connected ? "check.online" : "check.offline" });
    } catch {
      if (active.current === controller) setResults(unknown);
    } finally {
      clearTimeout(timer);
      if (active.current === controller) setBusy(false);
    }
  }, []);
  useFocusEffect(useCallback(() => {
    void refresh();
    const listener = AppState.addEventListener("change", s => { if (s === "active") void refresh(); });
    return () => {
      listener.remove();
      active.current?.abort();
      active.current = null;
    };
  }, [refresh]));

  const voice = inboundLabel(canRegisterPush(Platform.OS), status === "signedIn", registered);
  const row = (icon: IconName, label: TKey, value: TKey) => {
    const good = value === "check.allowed" || value === "check.online" || value === "check.registered";
    const warn = value === "check.denied" || value === "check.offline" || value === "check.noPush";
    return (
      <View style={styles.item} accessible>
        <Ionicons name={icon} size={22} color={colors.cyan} />
        <View style={{flex:1}}>
          <Text style={styles.label}>{t(label)}</Text>
          <Text style={[styles.status, {color:busy ? colors.silver : good ? colors.success : warn ? colors.warning : colors.silver}]}>
            {t(busy ? "common.loading" : value)}
          </Text>
        </View>
      </View>
    );
  };
  return (
    <Screen>
      <Button variant="ghost" icon="arrow-back" label={t("common.back")} onPress={() => router.canGoBack() ? router.back() : router.replace("/")} />
      <View style={{marginTop:spacing.md}}>
        <Title>{t("check.title")}</Title>
        <Body muted>{t("check.caption")}</Body>
      </View>
      <View accessibilityLiveRegion="polite" style={styles.card}>
        {row("pulse-outline","check.service",results.service)}
        {row("mic-outline","check.mic",results.audio)}
        {row("notifications-outline","check.alerts",results.alerts)}
        {row("call-outline","check.ring",voice)}
      </View>
      {failed ? <ErrorText>{t("check.settingsError")}</ErrorText> : null}
      <Button label={t("check.refresh")} icon="refresh" loading={busy} onPress={() => void refresh()} />
      <Button label={t("check.settings")} icon="settings-outline" variant="secondary"
        onPress={() => void Linking.openSettings().catch(() => setFailed(true))} />
      <Body muted style={{marginTop:spacing.md}}>{t("check.scope")}</Body>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card:{marginVertical:spacing.md,backgroundColor:colors.midnight,borderRadius:radius.md,paddingHorizontal:spacing.md,borderWidth:1,borderColor:colors.border},
  item:{flexDirection:"row",alignItems:"center",gap:spacing.md,paddingVertical:13,borderBottomColor:colors.border,borderBottomWidth:StyleSheet.hairlineWidth},
  label:{fontWeight:"700",color:colors.white,fontSize:16},
  status:{fontSize:15,lineHeight:21,marginTop:3},
});
