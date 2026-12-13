import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import { api } from "../../src/api/client";
import { ApiClientError, toErrorKey } from "../../src/api/errors";
import { useSession } from "../../src/auth/session";
import { Body, Button, ErrorText, Field, Screen, Title } from "../../src/components/ui";
import { useI18n, type TKey } from "../../src/i18n";
import { formatPhone, toDialable } from "../../src/lib/dial";

/** Fallback sign-in by SMS code (/v1/auth/otp/start|verify). */
export default function SmsSignIn() {
  const { t } = useI18n();
  const router = useRouter();
  const { signIn } = useSession();
  const [phone, setPhone] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [via, setVia] = useState<"sms" | "call">("sms");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorKey, setErrorKey] = useState<TKey | null>(null);

  async function send(channel: "sms" | "call" = "sms") {
    if (busy) return;
    const e164 = /^[+0-9(). -]+$/.test(phone) ? toDialable(phone) : null;
    if (!e164 || e164 === "911") return setErrorKey("otp.invalidPhone");
    setBusy(true);
    setErrorKey(null);
    try {
      await api.otpStart(e164, channel);
      setCode("");
      setVia(channel);
      setSentTo(e164);
    } catch (e) {
      setErrorKey(toErrorKey(e));
    } finally {
      setBusy(false);
    }
  }

  async function verify() {
    if (busy || !sentTo || !/^[0-9]{4,10}$/.test(code)) return;
    setBusy(true);
    setErrorKey(null);
    try {
      const tokens = await api.otpVerify(sentTo, code.trim());
      await signIn(tokens);
      router.replace("/");
    } catch (e) {
      // The API answers 401 for a wrong or expired code: that is not an expired session.
      setErrorKey(e instanceof ApiClientError && e.status === 401 ? "error.invalidCode" : toErrorKey(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <Stack.Screen options={{ headerShown: false }} />
      <Button label={t("common.back")} icon="arrow-back" variant="ghost" disabled={busy}
        onPress={() => router.canGoBack() ? router.back() : router.replace("/sign-in")} />
      <Title>{t("otp.title")}</Title>
      {!sentTo ? (
        <>
          <Body muted style={{ marginBottom: 16 }}>{t("otp.lead")}</Body>
          <Field
            label={t("otp.phoneLabel")}
            placeholder={t("otp.phonePlaceholder")}
            value={phone}
            editable={!busy}
            onChangeText={text => { setPhone(text); setErrorKey(null); }}
            keyboardType="phone-pad"
            autoComplete="tel"
            textContentType="telephoneNumber"
          />
          <Button label={t("otp.send")} onPress={() => void send("sms")} loading={busy} />
          <Button variant="ghost" label={t("otp.callMe")} onPress={() => void send("call")} disabled={busy || !phone} />
          <Body muted>{t("otp.callHint")}</Body>
        </>
      ) : (
        <>
          <Body muted>{t(via === "call" ? "otp.sentCall" : "otp.sentTo", { phone: formatPhone(sentTo) })}</Body>
          <Field
            label={t(via === "call" ? "otp.proofLabel" : "otp.codeLabel")}
            placeholder={t("otp.codePlaceholder")}
            value={code}
            editable={!busy}
            onChangeText={text => setCode(text.replace(/\D/g, ""))}
            keyboardType="number-pad"
            autoComplete="sms-otp"
            textContentType="oneTimeCode"
            maxLength={10}
          />
          <Button label={t("otp.verify")} onPress={verify} loading={busy} disabled={code.trim().length < 4} />
          <Button variant="ghost" label={t("otp.resend")} onPress={() => void send(via)} disabled={busy} />
          <Button variant="ghost" label={t("otp.editPhone")} disabled={busy} onPress={() => {
            setCode(""); setSentTo(null); setErrorKey(null);
          }} />
          {via === "sms" ? <Button variant="ghost" label={t("otp.callMe")} onPress={() => void send("call")} disabled={busy} /> : null}
        </>
      )}
      {errorKey ? <ErrorText>{t(errorKey)}</ErrorText> : null}
    </Screen>
  );
}
