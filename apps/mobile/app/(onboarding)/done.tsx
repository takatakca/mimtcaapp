import { Redirect, useRouter } from "expo-router";
import { useSyncExternalStore } from "react";
import { useSession } from "../../src/auth/session";
import { Body, Button, Loading, Screen, Title, Wordmark } from "../../src/components/ui";
import { useI18n } from "../../src/i18n";
import { formatPhone } from "../../src/lib/dial";
import { confirmedLine, numberClaims } from "../../src/lib/numberClaim";

export default function Done() {
  const { t } = useI18n();
  const router = useRouter();
  const { status, me, refreshMe } = useSession();
  const ticket = useSyncExternalStore(numberClaims.subscribe, () => numberClaims.get(me), () => undefined);
  if (status === "loading") return <Screen><Loading label={t("common.loading")} /></Screen>;
  if (status !== "signedIn" || !ticket) return <Redirect href="/" />;

  const line = confirmedLine(ticket, me);
  const busy = ticket.phase === "ordering" || ticket.phase === "checking";
  return (
    <Screen>
      <Wordmark by={t("app.by")} />
      {line ? (
        <>
          <Title>{t("done.title")}</Title>
          <Body>{t("done.body", { number: formatPhone(line.e164) })}</Body>
          <Button label={t("done.go")} onPress={() => {
            router.replace("/messages");
            numberClaims.finish(ticket);
          }} style={{ marginTop: 24 }} />
        </>
      ) : (
        <>
          <Title>{t(busy ? "number.processing" : "done.unknown")}</Title>
          <Body>{t("done.pending", { number: formatPhone(ticket.e164) })}</Body>
          <Button label={t("done.check")} loading={busy} icon="refresh"
            onPress={() => void numberClaims.check(ticket, refreshMe)} />
          <Button label={t("tabs.account")} variant="secondary" onPress={() => router.replace("/account")} />
        </>
      )}
      <Button label={t("calls.keypad")} icon="keypad" variant="ghost" onPress={() => router.push("/dialer")} />
    </Screen>
  );
}
