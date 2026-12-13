import { normalizeHandle, RESERVED_HANDLES } from "@mimt/shared";
import { Redirect, Stack, useRouter } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { api } from "../../src/api/client";
import { toErrorKey } from "../../src/api/errors";
import { useSession } from "../../src/auth/session";
import { settingsHeader } from "../../src/components/settingsHeader";
import { Body, Button, Card, ErrorText, Field, Loading, Screen, Title } from "../../src/components/ui";
import { useI18n, type TKey } from "../../src/i18n";
import { toDialableVoice } from "../../src/lib/dial";
import { threadLink } from "../../src/lib/messaging";
import { callService } from "../../src/services/call";
import { useAsync } from "../../src/lib/useAsync";

export default function Handle() {
  const { me, status } = useSession();
  if (status === "signedOut") return <Redirect href="/welcome" />;
  return <HandleForm key={me?.user.id} />;
}

function HandleForm() {
  const { t } = useI18n();
  const router = useRouter();
  const saved = useAsync(api.handle);
  const [target, setTarget] = useState("");
  const peer = normalizeHandle(target);
  const valid = !!peer && peer !== saved.data?.handle;
  const dialable = peer && toDialableVoice(peer);
  const [candidate, setCandidate] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<TKey | null>(null);
  const handle = normalizeHandle(candidate);
  const issue = !handle ? "handle.invalid" : RESERVED_HANDLES.has(handle) ? "handle.taken" : null;

  function confirm() {
    if (!handle || issue || busy || saved.data?.handle !== null) return;
    Alert.alert(t("handle.confirm", { handle }), t("handle.permanent"), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("common.confirm"), onPress: async () => {
        setBusy(true);
        setError(null);
        try {
          saved.setData(await api.chooseHandle(handle));
        } catch (e) {
          const reason = toErrorKey(e);
          if (reason === "handle.alreadySet") await saved.reload();
          else setError(reason);
        } finally {
          setBusy(false);
        }
      } },
    ]);
  }

  return (
    <Screen edges={["bottom"]}>
      <Stack.Screen options={{ ...settingsHeader, title: t("handle.title"), headerBackTitle: t("common.back") }} />
      <Body>{t("handle.about")}</Body>
      <Card>
        {saved.loading ? <Loading label={t("common.loading")} /> : saved.errorKey ? (
          <>
            <ErrorText>{t(saved.errorKey)}</ErrorText>
            <Button label={t("common.retry")} onPress={saved.reload} />
          </>
        ) : saved.data?.handle ? (
          <>
            <Title>{saved.data.handle}</Title>
            <Body muted>{t("handle.share")}</Body>
          </>
        ) : (
          <>
            <Field label={t("handle.choose")} placeholder="@camille" autoCapitalize="none" autoCorrect={false}
              maxLength={21} editable={!busy} value={candidate} onChangeText={(s) => { setCandidate(s); setError(null); }}
              error={candidate && issue ? t(issue) : null} />
            <Body muted>{t("handle.permanent")}</Body>
            {error ? <ErrorText>{t(error)}</ErrorText> : null}
            <Button label={handle ? t("handle.confirm", { handle }) : t("common.continue")}
              disabled={!!issue} loading={busy} onPress={confirm} />
          </>
        )}
      </Card>
      {saved.data?.handle ? (
        <Card>
          <Field label={t("handle.contact")} placeholder="@alex" autoCapitalize="none" autoCorrect={false}
            maxLength={21} value={target} onChangeText={setTarget}
            error={target && !valid ? t(peer ? "handle.self" : "handle.invalid") : null} />
          <Button icon="call" label={t("calls.call")} disabled={!valid || !dialable}
            onPress={() => { if (valid && dialable) void callService.connect(dialable); }} />
          <Button variant="secondary" icon="chatbubble-outline" label={t("messages.new")} disabled={!valid}
            onPress={() => { if (valid && peer) router.push(threadLink(peer)); }} />
        </Card>
      ) : null}
    </Screen>
  );
}
