import { Ionicons } from "@expo/vector-icons";
import { PLANS } from "@mimt/shared";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Body, Button, Notice, Screen, Title } from "../../src/components/ui";
import { useI18n } from "../../src/i18n";
import { colors, radius, spacing, TAP } from "../../src/theme";

const OPTIONS = ["free", "lock", "premium"] as const;

/** No purchase or external price. Compare base allowances before creating an account. */
export default function Welcome() {
  const { t, lang, setLang } = useI18n();
  const router = useRouter();
  const [plan, setPlan] = useState<typeof OPTIONS[number]>("free");
  const { caps } = PLANS[plan];
  const language = lang === "fr" ? t("account.languageEn") : t("account.languageFr");
  return (
    <Screen>
      <View style={styles.header}>
        <View accessible accessibilityLabel={`MIMT, ${t("app.by")}`}>
          <Text style={styles.wordmark}>MIMT</Text>
          <Text style={styles.by}>{t("app.by").toUpperCase()}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={language} style={styles.language}
          onPress={() => void setLang(lang === "fr" ? "en" : "fr")}>
          <Ionicons name="language" color={colors.cyan} size={19} />
          <Text style={styles.switchText}>{language}</Text>
        </Pressable>
      </View>
      <Title>{t("first.title")}</Title>
      <View style={styles.plans}>
        <View accessibilityRole="tablist" accessibilityLabel={t("first.plans")} style={styles.tabs}>
          {OPTIONS.map(key => (
            <Pressable key={key} accessibilityRole="tab" accessibilityState={{ selected: key === plan }}
              accessibilityLabel={PLANS[key].name[lang]} onPress={() => setPlan(key)}
              style={[styles.tab, plan === key && styles.selected]}>
              <Text style={[styles.switchText,plan === key && styles.selectedText]}>{PLANS[key].name[lang]}</Text>
            </Pressable>
          ))}
        </View>
        <View accessibilityLiveRegion="polite" style={styles.detail}>
          <View style={styles.heading}>
            <Ionicons name={caps.hasNumber ? "call-outline" : "at"} color={colors.cyan} size={25} />
            <Text style={styles.lead}>{t(caps.hasNumber ? "first.number" : "first.handle")}</Text>
          </View>
          {caps.hasNumber ? (
            <>
              <Body>{t("first.calls",{out:caps.outboundMinutes,in:caps.inboundMinutes})}</Body>
              <Body>{t("first.texts",{count:caps.messages})}</Body>
              <Body muted>{caps.mms ? t("first.photos",{mms:caps.mms,voice:caps.transcriptionMinutes}) : t("first.retention")}</Body>
            </>
          ) : <Body>{t("first.free",{minutes:caps.onNetMinutes ?? 0})}</Body>}
          <Text style={styles.scope}>{t("first.scope")}</Text>
        </View>
      </View>
      {/* Show the VoIP emergency limitations before sign-up, whatever plan is being explored. */}
      <Notice tone="warning">{t("welcome.e911")}</Notice>
      <Button label={t("welcome.start")} icon="arrow-forward" onPress={() => router.push("/sign-in")} />
      <Button label={t("numberRegion.find")} icon="search-outline" variant="secondary" onPress={() => router.push("/number")} />
      <Button label={t("check.title")} icon="pulse-outline" variant="ghost" onPress={() => router.push("/device-check")} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: spacing.sm, flexWrap: "wrap", marginTop: spacing.md, marginBottom: spacing.lg },
  wordmark: { color:colors.white, letterSpacing:4, fontSize:38, fontWeight:"900" },
  by: { color:colors.cyan, fontSize:10, fontWeight:"700", letterSpacing:2 },
  language: { minHeight:TAP, paddingHorizontal:spacing.sm, flexDirection:"row", alignItems:"center", gap:spacing.sm },
  switchText: { color:colors.white, fontSize:15, fontWeight:"700", textAlign:"center" },
  plans: { borderWidth:1,borderColor:colors.border,borderRadius:radius.lg,backgroundColor:colors.midnight,marginVertical:spacing.sm,padding:spacing.sm },
  tabs: { flexDirection:"row", flexWrap:"wrap", gap:4 },
  tab: { flexGrow:1,minHeight:TAP,paddingHorizontal:8,paddingVertical:6,borderRadius:radius.md,alignItems:"center",justifyContent:"center" },
  selected: { backgroundColor:colors.cyan },
  selectedText: { color:colors.navy },
  detail: { padding:spacing.sm,gap:5 },
  heading: { flexDirection:"row",alignItems:"center",gap:spacing.sm,marginVertical:spacing.sm },
  lead: { fontWeight:"700",fontSize:18,flex:1,color:colors.white },
  scope: { color:colors.silver,fontSize:13,lineHeight:18,marginVertical:spacing.sm },
});
