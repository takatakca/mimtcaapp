import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useI18n } from "../i18n";
import { formatPhone } from "../lib/dial";
import { insertSignature, MESSAGE_LIMIT, SIGNATURE_BYTES, validSignature } from "../lib/signature";
import { readSignature, saveSignature, type SignatureScope } from "../services/signature";
import { colors, radius, spacing, TAP } from "../theme";
import { Body, Button, ErrorText, Field, Heading, Notice } from "./ui";

interface Props {
  scope: SignatureScope;
  draft: string;
  disabled: boolean;
  onInsert: (text: string) => void;
}

export function SignatureButton(props: Props) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={t("signature.title")}
        accessibilityState={{ disabled: props.disabled }} disabled={props.disabled}
        onPress={() => setOpen(true)} style={styles.trigger}>
        <Ionicons name="pencil-outline" size={23} color={colors.cyan} />
      </Pressable>
      {open ? <Editor {...props} close={() => setOpen(false)} /> : null}
    </>
  );
}

function Editor({ scope, draft, disabled, onInsert, close }: Props & { close: () => void }) {
  const { t } = useI18n();
  const [value, setValue] = useState("");
  const [stored, setStored] = useState<string | null>();
  const [result, setResult] = useState<"saving" | "saved" | "failed" | null>(null);
  const { userId, accountId, sender } = scope;
  const busy = result === "saving";
  const valid = validSignature(value);
  const next = insertSignature(draft, value);

  useEffect(() => {
    let current = true;
    void readSignature({ userId, accountId, sender }).then(
      (text) => { if (current) { setStored(text); setValue(text); } },
      () => { if (current) setStored(null); },
    );
    return () => { current = false; };
  }, [userId, accountId, sender]);

  async function save() {
    if (busy || !valid || stored == null) return;
    setResult("saving");
    try {
      await saveSignature(scope, value);
      setStored(value.trim());
      setResult("saved");
    } catch {
      setResult("failed");
    }
  }

  return (
    <Modal transparent animationType="fade" visible onRequestClose={() => { if (!busy) close(); }}>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.container}>
          <View style={styles.sheet} accessibilityViewIsModal>
            <Heading>{t("signature.title")} · {formatPhone(sender)}</Heading>
            <Body muted>{t("signature.hint")}</Body>
            {stored === undefined ? <Body>{t("common.loading")}</Body> : (
              <>
                <Field label={t("signature.title")} value={value} editable={!busy} multiline
                  onChangeText={(text) => { setValue(text); setResult(null); }}
                  error={value.trim() && !valid ? t("signature.long", { bytes: SIGNATURE_BYTES }) : null} />
                {stored === null ? <ErrorText>{t("signature.unavailable")}</ErrorText> : null}
                {result === "failed" ? <ErrorText>{t("signature.failed")}</ErrorText> : null}
                {result === "saved" ? <Notice tone="success">{t("signature.saved")}</Notice> : null}
                {valid && next === null ? <ErrorText>{t("signature.full", { max: MESSAGE_LIMIT })}</ErrorText> : null}
                <Button icon="add" label={t("signature.insert")} disabled={disabled || next === null || busy}
                  onPress={() => { if (next !== null && !busy && !disabled) { onInsert(next); close(); } }} />
                {stored !== null ? <Button variant="secondary" label={t("signature.save")} loading={busy}
                  disabled={!valid || value.trim() === stored} onPress={save} /> : null}
              </>
            )}
            <Button variant="ghost" label={t("common.close")} disabled={busy} onPress={close} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  trigger: { width: TAP, height: TAP, alignItems: "center", justifyContent: "center" },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.65)" },
  container: { flexGrow: 1, justifyContent: "center", padding: spacing.md },
  sheet: { backgroundColor: colors.midnight, borderRadius: radius.md, padding: spacing.md, gap: spacing.sm },
});
