import { useLocalSearchParams, useRouter } from "expo-router";
import { View } from "react-native";
import { useSession } from "../../src/auth/session";
import { PhoneKeypad } from "../../src/components/PhoneKeypad";
import { Button, Screen, Title } from "../../src/components/ui";
import { useI18n } from "../../src/i18n";
import { spacing } from "../../src/theme";

/** Dedicated first-class dialer. The Calls tab opens history and also offers this keypad. */
export default function Dialer() {
  const { t } = useI18n();
  const { me } = useSession();
  const router = useRouter();
  const { prefill } = useLocalSearchParams<{ prefill?: string }>();
  return (
    <Screen scroll={false} edges={["top"]}>
      <View style={{ paddingHorizontal: spacing.md, paddingTop: spacing.sm, flexDirection: "row",
        flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
        <Title>{t("calls.keypad")}</Title>
        <Button variant="secondary" icon="at" label={t("handle.contact")} onPress={() => router.push("/settings/handle")} />
      </View>
      <PhoneKeypad key={me?.account.id} prefill={typeof prefill === "string" ? prefill : undefined}
        consumed={() => router.setParams({ prefill: "" })} />
    </Screen>
  );
}
