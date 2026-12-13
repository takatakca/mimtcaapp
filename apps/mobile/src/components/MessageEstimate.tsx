import { messageEstimate } from "@mimt/shared";
import { StyleSheet, Text } from "react-native";
import { useSession } from "../auth/session";
import { useI18n } from "../i18n";
import { colors, spacing } from "../theme";

export function MessageEstimate({ peer, from, body, mms }: {
  peer?: string | null;
  from?: string | null;
  body: string;
  mms?: boolean;
}) {
  const { me } = useSession();
  const { locale } = useI18n();
  const estimate = messageEstimate({ body, peer, from, mms, me, locale });
  if (!estimate) return null;
  return (
    <Text accessibilityLiveRegion="polite" style={[styles.hint, estimate.warn && styles.warn]}>
      {estimate.text}
    </Text>
  );
}

const styles = StyleSheet.create({
  hint: { color: colors.silver, fontSize: 14, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  warn: { color: colors.warning },
});
