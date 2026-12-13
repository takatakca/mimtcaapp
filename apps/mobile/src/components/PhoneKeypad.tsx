import { Ionicons } from "@expo/vector-icons";
import { isEmergencyNumber, type RateResponse } from "@mimt/shared";
import * as Contacts from "expo-contacts/legacy";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { api } from "../api/client";
import { useSession } from "../auth/session";
import { useI18n, type TKey } from "../i18n";
import { formatAsYouType, normalizeDialInput, rateQuoteTarget } from "../lib/dial";
import { rateNotice } from "../lib/rates";
import { sendingLine, sendingLines } from "../lib/messaging";
import { contactChoices, displayNumber, keypadDecision } from "../lib/recentCalls";
import { callService } from "../services/call";
import { colors, radius, spacing } from "../theme";
import { DialPad } from "./DialPad";
import { EmergencyBanner } from "./EmergencyBanner";
import { RoundButton } from "./RoundButton";
import { Body, Button, ErrorText, Notice, Row, Title } from "./ui";

/** A quote belongs to the dialled target. Never briefly show the previous destination's price. */
function RatePreview({ target, domestic }: { target: string; domestic: { current: string | null } }) {
  const { t, lang } = useI18n();
  const { me } = useSession();
  const [rate, setRate] = useState<RateResponse | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useFocusEffect(useCallback(() => {
    let active = true;
    domestic.current = null;
    setRate(null);
    setFailed(false);
    const timer = setTimeout(() => {
      api.rate(target).then(
        (quote) => {
          if (!active) return;
          if (quote.to === target) {
            domestic.current = quote.kind === "domestic" ? target : null;
            setRate(quote);
          }
          else setFailed(true);
        },
        () => { if (active) setFailed(true); },
      );
    }, 400);
    return () => {
      active = false;
      domestic.current = null;
      clearTimeout(timer);
    };
  }, [target, attempt, domestic]));

  if (failed) return (
    <View>
      <Notice tone="warning">{t("recent.rateError")}</Notice>
      <Button variant="ghost" label={t("common.retry")} onPress={() => setAttempt((n) => n + 1)} />
    </View>
  );
  if (!rate) return <Body muted style={styles.hint}>{t("calls.rateLoading")}</Body>;
  const cap = me?.usage.limits?.outboundMinutes;
  if (rate.kind === "domestic" && me && cap !== undefined && cap > 0) {
    return <Body muted style={styles.hint}>{t("recent.usage", { used: me.usage.outboundMinutes, cap })}</Body>;
  }
  const note = rateNotice(rate, lang);
  return note ? (
    <Notice tone={note.tone}>{note.lines.map((line) => t(line.key, line.vars)).join("\n")}</Notice>
  ) : null;
}

/** Both tabs use the same native keyboard, contact chooser and emergency path. */
export function PhoneKeypad({ prefill, consumed }: { prefill?: string; consumed?: () => void } = {}) {
  const { t } = useI18n();
  const { me } = useSession();
  const { width, height } = useWindowDimensions();
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState<string>();
  const [showLines, setShowLines] = useState(false);
  const lines = sendingLines(me?.numbers ?? []);
  const from = sendingLine(lines, selected);
  const [error, setError] = useState<TKey | null>(null);
  const [choices, setChoices] = useState<string[]>([]);
  const active = useRef(0);
  const domestic = useRef<string | null>(null);
  // A voicemail callback only fills this form. No route can place a call.
  useEffect(() => {
    if (!prefill) return;
    if (rateQuoteTarget(prefill) === prefill) {
      setInput(prefill);
      setSelected(undefined);
      setError(null);
    }
    consumed?.();
  }, [prefill, consumed]);
  const emergency = isEmergencyNumber(input);
  const destination = emergency ? null : rateQuoteTarget(input);
  const needsAddress = !emergency && !!input && !!me && !(me.e911.addressRegistered && me.e911.noticeAccepted);
  const compact = height < 800 || width < 300;
  const formatted = input.startsWith("011") ? input : formatAsYouType(input);

  useFocusEffect(useCallback(() => {
    return () => {
      ++active.current;
      setChoices([]);
      setShowLines(false);
    };
  }, []));

  function change(value: string) {
    setError(null);
    setInput(value);
    setChoices([]);
  }

  async function chooseContact() {
    const request = ++active.current;
    setError(null);
    try {
      const { granted } = await Contacts.requestPermissionsAsync();
      if (request !== active.current) return;
      if (!granted) return setError("contacts.denied");
      const contact = await Contacts.presentContactPickerAsync();
      if (!contact || request !== active.current) return;
      const numbers = contactChoices(contact.phoneNumbers);
      if (!numbers.length) setError("calls.noPhone");
      else if (numbers.length === 1) change(numbers[0]!);
      else setChoices(numbers);
    } catch {
      if (request === active.current) setError("error.generic");
    }
  }

  function call() {
    // Price lookup, contact permission, account limits and setup never delay an emergency call.
    const decision = keypadDecision(input, me?.e911, lines, selected);
    if ("error" in decision) {
      if (decision.error === "recent.selectLine" || (decision.error === "recent.retired" && lines.length)) setShowLines(true);
      else if (!needsAddress) setError(decision.error);
      return;
    }
    setError(null);
    void callService.connect(input, { callerId: decision.callerId, domesticTarget: domestic.current });
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        {emergency ? <EmergencyBanner /> : lines.length > 1 || (selected && !from && lines.length > 0) ? (
          <Pressable accessibilityRole="button" onPress={() => setShowLines(true)}
            accessibilityHint={t("recent.selectLine")} style={styles.selector}>
            <Ionicons name="call-outline" size={18} color={colors.cyan} />
            <Text style={styles.line}>{from ? t("recent.from", { number: displayNumber(from) }) : t("recent.selectLine")}</Text>
            <Ionicons name="chevron-down" size={18} color={colors.cyan} />
          </Pressable>
        ) : from ? <Body muted style={styles.hint}>{t("recent.from", { number: displayNumber(from) })}</Body> : null}
        <Text accessibilityLiveRegion="polite" style={styles.display} numberOfLines={1} adjustsFontSizeToFit>
          {formatted || " "}
        </Text>
        {!input ? <Body muted style={styles.hint}>{t("recent.international")}</Body> : null}
        {needsAddress ? <Notice tone="warning">{t("calls.blockedNoE911")}</Notice> : null}
        {destination ? <RatePreview domestic={domestic} key={destination} target={destination} /> : null}
        {error ? <ErrorText>{t(error)}</ErrorText> : null}
        <View style={[styles.pad, compact && styles.compact]}>
          <DialPad compact={compact} onKey={(key) => {
            setError(null);
            setInput((current) => normalizeDialInput(current + key).slice(0, current.startsWith("011") ? 18 : 16));
          }} />
        </View>
      </ScrollView>
      <View style={styles.actions}>
        <RoundButton icon="people" label={t("calls.contacts")} onPress={chooseContact} />
        <Pressable accessibilityRole="button" accessibilityState={{ disabled: !input }} disabled={!input}
          accessibilityLabel={input ? t("calls.callNumber", { number: displayNumber(input) }) : t("calls.call")}
          onPress={call} style={({ pressed }) => [
            styles.call, { backgroundColor: emergency ? colors.danger : colors.success, opacity: !input ? 0.45 : pressed ? 0.8 : 1 },
          ]}>
          <Ionicons name="call" size={32} color={colors.white} />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t("calls.delete")} accessibilityHint={t("recent.clearNumber")}
          disabled={!input} accessibilityState={{ disabled: !input }}
          onPress={() => change(input.slice(0, -1))} onLongPress={() => change("")}
          style={({ pressed }) => [styles.delete, { opacity: !input ? 0.45 : pressed ? 0.8 : 1 }]}>
          <Ionicons name="backspace-outline" size={26} color={colors.white} />
        </Pressable>
      </View>
      <Modal animationType="fade" visible={showLines && !emergency} transparent onRequestClose={() => setShowLines(false)}>
        <View style={styles.scrim}>
          <View style={styles.sheet} accessibilityViewIsModal>
            <Title>{t("recent.selectLine")}</Title>
            {selected && !from ? <ErrorText>{t("recent.retired")}</ErrorText> : null}
            <ScrollView>
              {lines.map((number) => (
                <Row key={number} icon={number === from ? "checkmark-circle" : "radio-button-off"}
                  title={displayNumber(number)} label={number === from ? t("recent.from", { number: displayNumber(number) }) : displayNumber(number)}
                  onPress={() => { setSelected(number); setShowLines(false); setError(null); }} />
              ))}
            </ScrollView>
            <Button variant="ghost" label={t("common.cancel")} onPress={() => setShowLines(false)} />
          </View>
        </View>
      </Modal>
      <Modal animationType="fade" visible={choices.length > 0} transparent onRequestClose={() => setChoices([])}>
        <View style={styles.scrim}>
          <View style={styles.sheet} accessibilityViewIsModal>
            <Title>{t("recent.choose")}</Title>
            <ScrollView>
              {choices.map((number) => (
                <Row key={number} title={displayNumber(number)} onPress={() => change(number)} />
              ))}
            </ScrollView>
            <Button variant="ghost" label={t("common.cancel")} onPress={() => setChoices([])} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  body: { flexGrow: 1, justifyContent: "center", paddingHorizontal: spacing.md, paddingBottom: spacing.sm },
  display: { color: colors.white, fontSize: 36, fontWeight: "600", textAlign: "center", minHeight: 44 },
  hint: { textAlign: "center" },
  selector: { alignSelf: "center", minHeight: 48, paddingHorizontal: spacing.md, flexDirection: "row", alignItems: "center",
    gap: spacing.sm, borderRadius: radius.pill, backgroundColor: colors.midnightRaised },
  line: { color: colors.white, fontSize: 16, fontWeight: "600", flexShrink: 1 },
  pad: { marginTop: spacing.md, alignSelf: "center", width: "100%", maxWidth: 300 },
  // Keep a three-column layout with the 64-pixel compact keys.
  compact: { maxWidth: 248 },
  actions: { width: "100%", maxWidth: 320, alignSelf: "center", flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  call: { width: 76, height: 76, borderRadius: 38, alignItems: "center", justifyContent: "center" },
  delete: { width: 60, height: 60, borderRadius: 30, alignItems: "center", justifyContent: "center", backgroundColor: colors.midnightRaised },
  scrim: { flex: 1, backgroundColor: "#0009", justifyContent: "center", padding: spacing.lg },
  sheet: { maxHeight: "85%", padding: spacing.md, backgroundColor: colors.midnight, borderRadius: radius.lg },
});
