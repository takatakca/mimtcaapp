import { Redirect, Stack, useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Alert, Keyboard, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { api } from "../../src/api/client";
import { useSession } from "../../src/auth/session";
import { Body, Button, Card, ErrorText, Field, Heading, Loading, Row, Screen, Title } from "../../src/components/ui";
import { useI18n, type TKey } from "../../src/i18n";
import { formatPhone } from "../../src/lib/dial";
import { areaInput } from "../../src/lib/numberRegion";
import { canClaim, loadInventory, numberClaims } from "../../src/lib/numberClaim";
import { STORE_MODE } from "../../src/services/iap";
import { colors, radius, spacing, TAP } from "../../src/theme";

export default function ChooseNumber() {
  const router = useRouter();
  const { t } = useI18n();
  const { status, me } = useSession();
  const [input, setInput] = useState("");
  const [claiming, setClaiming] = useState(false);
  const { selected, shortcuts, error } = areaInput(input);
  // Direct links and guest search are preview-only. Account eligibility is rechecked by the API at claim time.
  const eligible = status === "signedIn" && canClaim(me);
  const ticket = useSyncExternalStore(numberClaims.subscribe, () => numberClaims.get(me), () => undefined);
  if (!claiming && status === "signedIn" && ticket) return <Redirect href="/done" />;
  return (
    <Screen>
      <Stack.Screen options={{ headerShown: false }} />
      <Button label={t("common.back")} icon="arrow-back" variant="ghost" disabled={claiming}
        onPress={() => router.canGoBack() ? router.back() : router.replace(status === "signedIn" ? "/account" : "/welcome")} />
      {status === "signedIn" ? <Button label={t("calls.keypad")} icon="keypad" variant="ghost"
        onPress={() => router.push("/dialer")} /> : null}
      <Title>{t("number.title")}</Title>
      <Body muted style={{marginBottom:spacing.lg}}>{t("numberRegion.plan")}</Body>
      <Field label={t("numberRegion.query")} value={input} onChangeText={setInput} placeholder="514"
        inputMode="numeric" keyboardType="number-pad" editable={!claiming} autoCorrect={false}
        autoComplete="off" autoCapitalize="none" returnKeyType="done"
        // Android selects on the first focused layout, which may already contain the first digit.
        selectTextOnFocus={Platform.OS !== "android"}
        error={error && error !== "numberRegion.short" ? t(error) : null} />
      {error === "numberRegion.short" ? <Body muted>{t(error)}</Body> : null}
      {shortcuts.length ? <View style={styles.codes}>
        {shortcuts.map(code => (
          <Pressable key={code} accessibilityRole="button" accessibilityLabel={code.split("").join(" ")}
            onPress={() => { Keyboard.dismiss(); setInput(code); }} style={styles.code}>
            <Text style={styles.text}>{code}</Text>
          </Pressable>
        ))}
      </View> : null}
      {input ? <Button variant="ghost" icon="close-circle" label={t("numberRegion.clear")}
        disabled={claiming} onPress={() => { Keyboard.dismiss(); setInput(""); }} /> : null}
      {selected ? <Inventory key={JSON.stringify([selected,eligible,me?.user.id,me?.account.id,me?.account.plan,me?.e911.noticeVersion])} code={selected}
        eligible={eligible} pending={claiming} setPending={setClaiming} /> : null}
    </Screen>
  );
}

// Keying by code and account removes old results immediately, including while editing an incomplete code.
function Inventory({ code, eligible, pending, setPending }: {
  code: string; eligible: boolean; pending: boolean; setPending: (busy: boolean) => void;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const { refreshMe, me, status } = useSession();
  const [rows, setRows] = useState<string[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [claimError, setClaimError] = useState<TKey | null>(null);
  const lock = useRef(false);
  const active = useRef(false);
  const focused = useRef(false);
  useFocusEffect(useCallback(() => {
    focused.current = true;
    return () => { focused.current = false; };
  }, []));

  useEffect(() => {
    let current = true;
    active.current = true;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      Keyboard.dismiss();
      const read = eligible ? api.availableNumbers : api.previewNumbers;
      void loadInventory(code, read, controller).then(numbers => {
        if (current) setRows(numbers);
      }).catch(() => { if (current) setFailed(true); });
    }, 350);
    return () => { current = false; active.current = false; clearTimeout(timer); controller.abort(); };
  }, [code, eligible, attempt]);

  function retry() {
    setRows(null);
    setFailed(false);
    setAttempt(n => n+1);
  }
  async function claim(e164: string) {
    if (!me || !eligible || !active.current || !focused.current || lock.current || !rows?.includes(e164)) return;
    lock.current = true;
    setPending(true);
    setClaimError(null);
    try {
      const reason = await numberClaims.submit(me, code, e164, () => active.current && focused.current, api, refreshMe);
      if (active.current && reason) {
        setClaimError(reason);
        retry();
      }
    } finally {
      lock.current = false;
      setPending(false);
    }
  }
  function confirm(e164: string) {
    if (pending || !eligible) return;
    Alert.alert(t("number.title"), t("number.confirm", { number: formatPhone(e164) }), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("number.authorize"), onPress: () => void claim(e164) },
    ]);
  }

  return (
    <>
      <Heading>{t("number.available")} · {code}</Heading>
      {pending ? <Loading showLabel label={t("number.processing")} /> : null}
      {claimError ? <ErrorText>{t(claimError)}</ErrorText> : null}
      {claimError === "error.numberNeedsPlan" && STORE_MODE === "iap" ? (
        <Button icon="arrow-up-circle" label={t("number.seePlans")} onPress={() => router.replace("/account")} />
      ) : null}
      {failed ? <ErrorText>{t("numberRegion.unavailable")}</ErrorText> :
        !rows ? <Loading showLabel label={t("number.searching", { code })} /> :
        !rows.length ? <Body muted>{t("number.none")}</Body> :
        <>
          {!eligible ? <Body muted>{t("numberRegion.preview")}</Body> : null}
          <Card>
            {rows.map(n => <Row key={n} title={formatPhone(n)} icon="call-outline"
              label={eligible ? t("number.choose")+" "+formatPhone(n) : formatPhone(n)}
              onPress={eligible && !pending ? () => confirm(n) : undefined} />)}
          </Card>
          {status === "signedOut" ? <Button label={t("welcome.start")} icon="arrow-forward"
            onPress={() => router.push("/sign-in")} /> : null}
        </>}
      {failed || rows?.length === 0 ? <Button variant="secondary" label={t("common.retry")} onPress={retry} /> : null}
    </>
  );
}

const styles = StyleSheet.create({
  codes: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.sm },
  code: { minHeight: TAP, flexBasis: "28%", flexGrow: 1, borderRadius: radius.md, borderWidth: 1,
    borderColor: colors.border, backgroundColor: colors.midnight, alignItems: "center", justifyContent: "center", padding: spacing.sm },
  text: { color: colors.cyan, fontSize: 18, fontWeight: "700", letterSpacing: 2 },
});
