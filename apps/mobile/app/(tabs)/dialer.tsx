import { Ionicons } from "@expo/vector-icons";
import { isEmergencyNumber } from "@mimt/shared";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { DialPad } from "../../src/components/DialPad";
import { EmergencyBanner } from "../../src/components/EmergencyBanner";
import { ErrorText, Notice, Screen, Title } from "../../src/components/ui";
import { useSession } from "../../src/auth/session";
import { useI18n, type TKey } from "../../src/i18n";
import { canPlaceCall, formatAsYouType, formatPhone, normalizeDialInput } from "../../src/lib/dial";
import { callService } from "../../src/services/call";
import { colors, spacing, TAP } from "../../src/theme";

/**
 * Dedicated Dialer tab (Matt, 2026-12-04): the keypad as a first-class tab, next to Calls
 * (history + the same keypad in a segment). Reuses the exact same pieces as the Calls tab —
 * DialPad, the dial helpers, the E911 gate and CallService — so behaviour never diverges:
 * 9-1-1 is never blocked, other calls need the E911 address + notice on file.
 */
export default function Dialer() {
  const { t } = useI18n();
  const { me } = useSession();
  const [input, setInput] = useState("");
  const [errorKey, setErrorKey] = useState<TKey | null>(null);
  const emergency = isEmergencyNumber(input);
  const allowed = canPlaceCall(input, me?.e911);
  const blockedByE911 = !emergency && !!input && !!me && !(me.e911.addressRegistered && me.e911.noticeAccepted);

  async function call() {
    setErrorKey(null);
    // 9-1-1 is never blocked: canPlaceCall() returns true for it whatever the plan or onboarding state.
    if (!allowed) return setErrorKey(blockedByE911 ? "calls.blockedNoE911" : "messages.invalidTo");
    await callService.connect(input);
  }

  return (
    <Screen scroll={false} edges={["top"]}>
      <View style={{ paddingHorizontal: spacing.md, paddingTop: spacing.md }}>
        <Title>{t("calls.keypad")}</Title>
      </View>
      <View style={styles.body}>
        {emergency ? <EmergencyBanner /> : null}
        <Text
          accessibilityRole="text"
          accessibilityLiveRegion="polite"
          style={styles.display}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {formatAsYouType(input) || " "}
        </Text>
        {blockedByE911 ? <Notice tone="warning">{t("calls.blockedNoE911")}</Notice> : null}
        {errorKey ? <ErrorText>{t(errorKey)}</ErrorText> : null}
        <DialPad onKey={(k) => setInput((v) => normalizeDialInput(v + k).slice(0, 16))} />
        <View style={styles.actions}>
          <View style={styles.sideSlot} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={input ? t("calls.callNumber", { number: formatPhone(input) }) : t("calls.call")}
            accessibilityState={{ disabled: !input }}
            disabled={!input}
            onPress={call}
            style={({ pressed }) => [
              styles.callButton,
              { backgroundColor: emergency ? colors.danger : colors.success },
              !input && styles.callButtonDisabled,
              pressed && { opacity: 0.85 },
            ]}
          >
            <Ionicons name="call" size={30} color={colors.white} />
          </Pressable>
          <View style={styles.sideSlot}>
            {input ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t("calls.delete")}
                onPress={() => setInput((v) => v.slice(0, -1))}
                onLongPress={() => setInput("")}
                style={({ pressed }) => [styles.deleteButton, pressed && { backgroundColor: colors.midnightRaised }]}
              >
                <Ionicons name="backspace-outline" size={26} color={colors.silver} />
              </Pressable>
            ) : null}
          </View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, paddingHorizontal: spacing.md, justifyContent: "flex-end", paddingBottom: spacing.xl, rowGap: spacing.md },
  display: { color: colors.white, fontSize: 36, fontWeight: "600", textAlign: "center", minHeight: 44 },
  actions: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", maxWidth: 300, width: "100%", alignSelf: "center" },
  sideSlot: { width: 64, alignItems: "center", justifyContent: "center" },
  callButton: { width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center", minHeight: TAP },
  callButtonDisabled: { opacity: 0.4 },
  deleteButton: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center", minHeight: TAP },
});
