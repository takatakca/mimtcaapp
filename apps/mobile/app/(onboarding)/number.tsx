import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Keyboard, Pressable, StyleSheet, Text, View } from "react-native";
import { api } from "../../src/api/client";
import { toErrorKey } from "../../src/api/errors";
import { useSession } from "../../src/auth/session";
import { Body, Button, Card, ErrorText, Field, Heading, Label, Loading, Notice, Row, Screen, Title } from "../../src/components/ui";
import { useI18n, type TKey } from "../../src/i18n";
import { formatPhone } from "../../src/lib/dial";
import { numberRegionCodes, numberRegions } from "../../src/lib/numberRegion";
import { useAsync } from "../../src/lib/useAsync";
import { STORE_MODE } from "../../src/services/iap";
import { colors, radius, spacing, TAP } from "../../src/theme";

export default function ChooseNumber() {
  const { t, lang } = useI18n();
  const [areaCode, setAreaCode] = useState(numberRegionCodes[0] ?? "514");
  const [query, setQuery] = useState("");
  const { codes, places } = numberRegions(query, lang);
  const visible = codes.includes(areaCode);
  return (
    <Screen>
      <Title>{t("number.title")}</Title>
      <Notice>{t("numberRegion.plan")}</Notice>
      <Field label={t("numberRegion.query")} value={query} onChangeText={setQuery}
        placeholder={t("numberRegion.example")} autoCorrect={false} maxLength={60}
        returnKeyType="search" clearButtonMode="while-editing" />
      {places.length ? <Body>{places.join(" · ")}</Body> : null}
      {codes.length ? <Label>{t("number.areaCode")}</Label> : <Body muted>{t("numberRegion.none")}</Body>}
      <View style={styles.codes} accessibilityRole="radiogroup" accessibilityLabel={t("number.areaCode")}>
        {codes.map((code) => (
          <Pressable
            key={code}
            accessibilityRole="radio"
            accessibilityLabel={code.split("").join(" ")}
            accessibilityState={{ checked: code === areaCode }}
            onPress={() => {
              Keyboard.dismiss();
              setAreaCode(code);
            }}
            style={[styles.code, code === areaCode && styles.codeOn]}
          >
            <Text style={[styles.codeText, code === areaCode && { color: colors.navy }]}>{code}</Text>
          </Pressable>
        ))}
      </View>
      {codes.length > 0 && !visible ? <Body muted>{t("numberRegion.choose")}</Body> : null}
      {query ? <Button variant="ghost" icon="close-circle" label={t("numberRegion.clear")} onPress={() => setQuery("")} /> : null}
      {places.length && visible ? <Body muted>{t("numberRegion.locality")}</Body> : null}
      <Inventory key={areaCode} areaCode={areaCode} visible={visible} />
    </Screen>
  );
}

// Keyed by explicit selection so late responses cannot populate a different region.
// Keep it mounted while typing. Changing or clearing a filter makes no API request.
function Inventory({ areaCode, visible }: { areaCode: string; visible: boolean }) {
  const { t } = useI18n();
  const router = useRouter();
  const { refreshMe } = useSession();
  const [claimError, setClaimError] = useState<TKey | null>(null);
  const available = useAsync(() => api.availableNumbers(areaCode), [areaCode]);

  async function claim(e164: string) {
    setClaimError(null);
    try {
      await api.claimNumber(e164);
      await refreshMe();
      router.replace({ pathname: "/done", params: { number: e164 } });
    } catch (e) {
      setClaimError(toErrorKey(e));
      available.reload();
    }
  }

  function confirm(e164: string) {
    Alert.alert(t("number.title"), t("number.confirm", { number: formatPhone(e164) }), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("number.choose"), onPress: () => claim(e164) },
    ]);
  }

  if (!visible) return null;
  const numbers = available.loading || available.errorKey ? [] : available.data?.numbers ?? [];
  return (
    <>
      <Heading>{t("number.available")} · {areaCode}</Heading>
      {claimError ? <ErrorText>{t(claimError)}</ErrorText> : null}
      {/* Companion builds sell nothing and point nowhere (App Review 3.1.3(f)): the button exists only with in-app purchase. */}
      {claimError === "error.numberNeedsPlan" && STORE_MODE === "iap" ? (
        <Button icon="arrow-up-circle" label={t("number.seePlans")} onPress={() => router.replace("/account")} />
      ) : null}
      {available.loading ? <Loading label={t("common.loading")} /> : null}
      {available.errorKey ? <ErrorText>{t(available.errorKey)}</ErrorText> : null}
      {!available.loading && !available.errorKey && numbers.length === 0 ? <Body muted>{t("number.none")}</Body> : null}
      {numbers.length > 0 ? <Card>
        {numbers.map((n) => (
          <Row
            key={n.e164}
            icon="call"
            title={formatPhone(n.e164)}
            subtitle={n.locality ?? undefined}
            label={[`${t("number.choose")} ${formatPhone(n.e164)}`, n.locality].filter(Boolean).join(", ")}
            onPress={() => confirm(n.e164)}
          />
        ))}
      </Card> : null}
    </>
  );
}

const styles = StyleSheet.create({
  codes: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  code: {
    minHeight: TAP,
    minWidth: 72,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  codeOn: { backgroundColor: colors.electric, borderColor: colors.electric },
  codeText: { color: colors.white, fontSize: 18, fontWeight: "700" },
});
