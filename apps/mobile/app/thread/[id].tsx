import { Ionicons } from "@expo/vector-icons";
import { isHandle, NANP_E164, planHas } from "@mimt/shared";
import * as ImagePicker from "expo-image-picker";
import { Redirect, Stack, useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, FlatList, Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { api } from "../../src/api/client";
import { toErrorKey } from "../../src/api/errors";
import type { MessageDto } from "../../src/api/types";
import { useSession } from "../../src/auth/session";
import { SmartReplies, SpamBadge } from "../../src/components/Ai";
import { SignatureButton } from "../../src/components/SignatureButton";
import { Body, Button, ErrorText, Field, Notice } from "../../src/components/ui";
import { useI18n, type TKey } from "../../src/i18n";
import { canBlock, isBlockedPeer } from "../../src/lib/callControls";
import { formatPhone, toDialableVoice } from "../../src/lib/dial";
import { outgoingText, retryableText, routePeer, sendingLine, sendingLines, textPeer, threadLink, threadPage } from "../../src/lib/messaging";
import { MessageEstimate } from "../../src/components/MessageEstimate";
import { draftFor, editDraft, MESSAGE_LIMIT } from "../../src/lib/signature";
import { formatWhen } from "../../src/lib/format";
import { confirmBlockToggle } from "../../src/services/blocks";
import { contentTypeFor, inlineImages, uploadProblem } from "../../src/lib/media";
import { uploadMedia } from "../../src/services/upload";
import { callService } from "../../src/services/call";
import { colors, radius, spacing, TAP } from "../../src/theme";

/** Remains on the device until the sender explicitly taps Send. */
interface Photo {
  uri: string;
  contentType: string;
}

type ThreadMessage = MessageDto & { photo?: Photo };

/** Id of the newest message when it is inbound (smart replies answer it), else null. */
const lastInboundId = (list: MessageDto[]) => {
  const last = list[list.length - 1];
  return last && last.direction === "inbound" ? last.id : null;
};

/** Conversation thread. Route "/thread/new" starts a new conversation with a "To" field. */
export default function Thread() {
  const { id, line } = useLocalSearchParams<{ id: string; line?: string }>();
  const { status, me } = useSession();
  if (status === "signedOut") return <Redirect href="/welcome" />;
  if (typeof id !== "string" || (id !== "new" && !routePeer(id)) || (line !== undefined && typeof line !== "string")) {
    return <Redirect href="/messages" />;
  }
  // A push can open a different thread in the same screen. Never carry drafts or media across.
  return <Conversation key={JSON.stringify([me?.user.id, me?.account.id, id, line])} id={id} line={line} />;
}

function Conversation({ id, line }: { id: string; line?: string }) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const { me, refreshMe } = useSession();
  const isNew = id === "new";
  const [to, setTo] = useState("");
  const peer = isNew ? textPeer(to) : routePeer(id);
  const onNet = isNew ? to.trim().startsWith("@") : !!peer && isHandle(peer);
  const [messages, setMessages] = useState<ThreadMessage[]>([]);
  const [olderCursor, setOlderCursor] = useState<string | null>(null);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [verifiedLine, setVerifiedLine] = useState<string | null>(null);
  const historyRequest = useRef(0);
  const [drafts, setDrafts] = useState(() => new Map<string, string>());
  const [errorKey, setErrorKey] = useState<TKey | null>(null);
  const [mmsHint, setMmsHint] = useState(false);
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [sending, setSending] = useState(false);
  const locked = useRef(false);
  const listRef = useRef<FlatList<ThreadMessage>>(null);
  const stickToEnd = useRef(true);
  const canMms = !!me && planHas(me.account.plan, "mms");
  const [selected, setSelected] = useState(line);
  const [handle, setHandle] = useState<string | null>();
  const [handleError, setHandleError] = useState<TKey | null>(null);
  const lines = sendingLines(me?.numbers ?? []);
  const from = onNet ? handle : sendingLine(lines, selected);
  const draft = draftFor(drafts, from);
  const setDraft = (body: string) => setDrafts((prev) => editDraft(prev, from, body));
  const self = !!peer && onNet && peer === handle;
  const currentLine = from ?? (!onNet && selected && NANP_E164.test(selected) ? selected : null);
  const supported = !!peer && !!textPeer(peer) && !!from && (onNet || NANP_E164.test(from)) && !self;
  const canSend = supported && !sending && (photo ? canMms && !onNet : !!draft.trim());
  const canCall = !!peer && !!toDialableVoice(peer) && !self && !!from && (onNet || !isNew);
  const visible = messages.filter((m) => m.peer === peer && m.ourNumber === currentLine);

  useFocusEffect(useCallback(() => {
    if (!onNet) return;
    let focused = true;
    setHandleError(null);
    api.handle()
      .then((r) => { if (focused) setHandle(r.handle); })
      .catch((e) => { if (focused) setHandleError(toErrorKey(e)); });
    return () => { focused = false; };
  }, [onNet]));
  const [blocked, setBlocked] = useState(false);
  const [info, setInfo] = useState<TKey | null>(null);

  useEffect(() => {
    if (isNew || !peer || !canBlock(peer)) return;
    api
      .blocks()
      .then((r) => setBlocked(isBlockedPeer(r.blocks, peer)))
      .catch(() => undefined);
  }, [isNew, peer]);

  /** Thread menu: "Bloquer" / "Débloquer" (never offered for 9-1-1). */
  async function toggleBlock() {
    if (!peer) return;
    const key = await confirmBlockToggle(t, peer, blocked);
    if (!key) return;
    setInfo(key);
    if (key === "blocks.blocked" || key === "blocks.unblocked") setBlocked(key === "blocks.blocked");
  }

  useEffect(() => {
    if (isNew) return;
    const revision = ++historyRequest.current;
    setVerifiedLine(null);
    setOlderCursor(null);
    setLoadingOlder(false);
    setErrorKey(null);
    setMessages([]);
    if (!peer || !currentLine) return;
    void threadPage(api.messages, peer, currentLine)
      .then((page) => {
        if (historyRequest.current !== revision) return;
        stickToEnd.current = true;
        setMessages((current) => [
          ...page.messages,
          ...current.filter((m) => !page.messages.some((loaded) => loaded.id === m.id)),
        ]);
        setOlderCursor(page.nextCursor);
        if (page.scoped) setVerifiedLine(currentLine);
      })
      .catch((e) => { if (historyRequest.current === revision) setErrorKey(toErrorKey(e)); });
    return () => { ++historyRequest.current; };
  }, [isNew, peer, currentLine]);

  async function loadOlder() {
    if (!peer || !currentLine || !olderCursor || loadingOlder) return;
    const revision = historyRequest.current;
    setLoadingOlder(true);
    try {
      const page = await threadPage(api.messages, peer, currentLine, olderCursor);
      if (historyRequest.current !== revision) return;
      stickToEnd.current = false;
      setMessages((m) => [...page.messages, ...m]);
      setOlderCursor(page.nextCursor);
      if (!page.scoped) setVerifiedLine(null);
      setErrorKey(null);
    } catch (e) {
      if (historyRequest.current === revision) setErrorKey(toErrorKey(e));
    } finally {
      if (historyRequest.current === revision) setLoadingOlder(false);
    }
  }

  async function send(body: string, image?: Photo | null, retry?: ThreadMessage) {
    if (locked.current || !peer || !from || !supported) return;
    // A retry belongs to the original peer and line, including on /thread/new.
    if (retry && !retryableText(retry, peer, from, !!image, canMms)) return;
    if (image && (!canMms || onNet)) return;
    if (!body.trim() && !image) return;
    locked.current = true;
    setSending(true);
    setErrorKey(null);
    const tempId = retry?.id ?? `local-${Date.now()}`;
    try {
      const mediaId = image ? await uploadMedia("mms", image.uri, image.contentType) : undefined;
      const request = outgoingText(peer, from, body, mediaId);
      if (!request) return setErrorKey("messages.invalidTo");
      const optimistic: ThreadMessage = {
        id: tempId, direction: "outbound", ourNumber: from, peer, body: request.body,
        status: "queued", segments: 1, numMedia: image ? 1 : 0, createdAt: new Date().toISOString(),
        ...(image ? { photo: image } : {}),
      };
      stickToEnd.current = true;
      setMessages((m) => [...m.filter((x) => x.id !== tempId), optimistic]);
      if (!retry) {
        setDraft("");
        setPhoto(null);
      }
      const sent = await api.sendMessage(request);
      setMessages((m) => m.map((x) => (x.id === tempId ? { ...sent, ...(image ? { photo: image } : {}) } : x)));
      if (!onNet) void refreshMe();
      if (isNew) router.replace(threadLink(peer, from));
    } catch (e) {
      setErrorKey(toErrorKey(e));
      setMessages((m) => m.map((x) => (x.id === tempId ? { ...x, status: "failed" } : x)));
    } finally {
      locked.current = false;
      setSending(false);
    }
  }

  async function attach() {
    if (!canMms) return setMmsHint((current) => !current);
    try {
      const picked = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.7, allowsMultipleSelection: false });
      const asset = picked.canceled ? undefined : picked.assets[0];
      if (!asset) return;
      const contentType = contentTypeFor(asset.uri, asset.mimeType ?? "image/jpeg");
      const problem = uploadProblem("mms", contentType, asset.fileSize);
      if (problem || !contentType) return setErrorKey(problem ?? "error.mediaInvalid");
      setErrorKey(null);
      setPhoto({ uri: asset.uri, contentType });
    } catch (e) {
      setErrorKey(toErrorKey(e));
    }
  }

  return (
    <SafeAreaView style={styles.screen} edges={["bottom"]}>
      <Stack.Screen
        options={{
          title: isNew ? t("messages.new") : formatPhone(peer ?? ""),
          headerBackTitle: t("common.back"),
          headerRight: () =>
            peer && (canCall || (!isNew && (canBlock(peer) || (!onNet && from)))) ? (
              <View style={{ flexDirection: "row" }}>
                {!isNew && !onNet && from ? (
                  <Pressable accessibilityRole="button" accessibilityLabel={t("activity.more")}
                    onPress={() => router.push({ pathname: "/activity", params: { peer, line: from } })}
                    style={styles.headerButton}>
                    <Ionicons name="time-outline" size={24} color={colors.electric} />
                  </Pressable>
                ) : null}
                {canCall ? <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t("calls.callNumber", { number: formatPhone(peer) })}
                  onPress={() => callService.connect(peer, { callerId: onNet ? undefined : from })}
                  style={styles.headerButton}
                >
                  <Ionicons name="call" size={24} color={colors.electric} />
                </Pressable> : null}
                {!isNew && canBlock(peer) ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={t(blocked ? "blocks.unblock" : "blocks.block")}
                    onPress={toggleBlock}
                    style={styles.headerButton}
                  >
                    <Ionicons name={blocked ? "checkmark-circle" : "ban"} size={24} color={blocked ? colors.electric : colors.silver} />
                  </Pressable>
                ) : null}
              </View>
            ) : null,
        }}
      />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={90}>
        {isNew ? (
          <View style={styles.identity}>
            <Field
              label={t("messages.to")}
              placeholder={t("messages.toPlaceholder")}
              value={to}
              onChangeText={(value) => {
                setTo(value);
                setErrorKey(null);
                if (value.trim().startsWith("@")) { setPhoto(null); setMmsHint(false); }
              }}
              editable={!sending}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="default"
              autoFocus
            />
          </View>
        ) : null}
        <View style={styles.identity}>
          {onNet ? (
            handleError ? <ErrorText>{t(handleError)}</ErrorText> :
            handle === undefined ? <Body muted>{t("common.loading")}</Body> :
            !handle ? <Button icon="at" label={t("handle.choose")} onPress={() => router.push("/settings/handle")} /> :
            self ? <ErrorText>{t("handle.self")}</ErrorText> :
            <Body muted>{t("handle.from", { handle })}</Body>
          ) : line !== undefined && !from ? (
            <ErrorText>{t("messages.lineUnavailable")}</ErrorText>
          ) : lines.length === 0 ? (
            <Body muted>{t("messages.noLine")}</Body>
          ) : !line && lines.length > 1 ? (
            <View style={styles.lines} accessibilityRole="radiogroup">
              <Body muted>{t("messages.chooseLine")}</Body>
              {lines.map((number) => (
                <Pressable key={number} accessibilityRole="radio" accessibilityState={{ checked: number === from }}
                  disabled={sending} onPress={() => {
                    if (number === from) return;
                    // Keep drafts and photo previews tied to an existing thread's identity.
                    if (!isNew && (draft || photo)) return setErrorKey("messages.draftLine");
                    setSelected(number);
                    setErrorKey(null);
                  }} style={styles.line}>
                  <Ionicons name={number === from ? "radio-button-on" : "radio-button-off"} size={20} color={colors.cyan} />
                  <Text style={styles.lineText}>{formatPhone(number)}</Text>
                </Pressable>
              ))}
            </View>
          ) : from ? <Body muted>{t("messages.from", { number: formatPhone(from) })}</Body> : null}
        </View>
        <FlatList
          ref={listRef}
          data={visible}
          keyExtractor={(m) => m.id}
          contentContainerStyle={{ padding: spacing.md, gap: spacing.sm }}
          onContentSizeChange={() => stickToEnd.current && listRef.current?.scrollToEnd({ animated: false })}
          ListHeaderComponent={
            olderCursor ? (
              <Button variant="ghost" icon="time" label={t("messages.loadEarlier")} loading={loadingOlder} onPress={loadOlder} />
            ) : null
          }
          renderItem={({ item }) => {
            const mine = item.direction === "outbound";
            // Twilio reports "failed" or "undelivered"; "queued" from the API means accepted, only local drafts are still sending.
            const failed = item.status === "failed" || item.status === "undelivered";
            const pending = item.id.startsWith("local-") && item.status === "queued";
            const canRetry = retryableText(item, peer, from, !!item.photo, canMms);
            const failedText = t(canRetry ? "messages.failed" : "messages.notSent");
            return (
              <Pressable
                accessibilityRole={canRetry ? "button" : "text"}
                accessibilityLabel={`${item.body}. ${formatWhen(item.createdAt, locale, t)}${failed ? `. ${failedText}` : ""}`}
                disabled={!canRetry || sending}
                onPress={() => send(item.body, item.photo, item)}
                style={[styles.bubble, mine ? styles.mine : styles.theirs, failed && { borderColor: colors.danger, borderWidth: 1 }]}
              >
                {!mine ? <SpamBadge label={item.spamLabel} /> : null}
                {(() => {
                  const remote = inlineImages(item.media).map((m) => m.url!);
                  const uris = remote.length ? remote : (item.photo ? [item.photo.uri] : []);
                  const missing = item.numMedia > 0 && uris.length === 0;
                  return (
                    <>
                      {uris.map((uri) => (
                        <Image key={uri} source={{ uri }} style={styles.photo} resizeMode="cover" accessibilityLabel={t("messages.photo")} />
                      ))}
                      {missing ? <Text style={styles.meta}>{t("messages.photoUnavailable")}</Text> : null}
                    </>
                  );
                })()}
                {item.body ? <Text style={[styles.bubbleText, mine && { color: colors.white }]}>{item.body}</Text> : null}
                <Text style={styles.meta}>
                  {pending
                    ? t("messages.sending")
                    : failed
                      ? failedText
                      : formatWhen(item.createdAt, locale, t)}
                </Text>
              </Pressable>
            );
          }}
        />
        {blocked ? <Notice tone="warning">{t("blocks.isBlocked")}</Notice> : null}
        {info ? <Notice tone={info.startsWith("error.") ? "warning" : "success"}>{t(info)}</Notice> : null}
        {!isNew && peer && !onNet && supported && from && verifiedLine === from && !sending ? <SmartReplies key={from} peer={peer} ourNumber={from} lastInboundId={lastInboundId(visible)} onPick={setDraft} /> : null}
        {mmsHint ? <Notice>{t("messages.attachPremium")}</Notice> : null}
        {errorKey ? (
          <View style={{ paddingHorizontal: spacing.md }}>
            <ErrorText>{t(errorKey)}</ErrorText>
          </View>
        ) : null}
        {photo ? (
          <View style={styles.preview}>
            <Image source={{ uri: photo.uri }} style={styles.thumbnail} accessibilityLabel={t("messages.photo")} />
            <Button variant="ghost" icon="close" label={t("messages.removePhoto")} disabled={sending} onPress={() => setPhoto(null)} />
          </View>
        ) : null}
        {!isNew && peer && !textPeer(peer) ? <Notice>{t("messages.readOnly")}</Notice> : null}
        {supported ? <MessageEstimate body={draft} peer={peer} from={from} mms={!!photo} /> : null}
        <View style={styles.composer}>
          {!onNet && (isNew || supported) ? <Pressable
            accessibilityRole="button"
            accessibilityLabel={canMms ? t("messages.attach") : t("messages.attachPremium")}
            accessibilityState={{ disabled: sending }}
            disabled={sending}
            onPress={attach}
            style={styles.iconButton}
          >
            <Ionicons name="image" size={26} color={canMms ? colors.electric : colors.silver} />
          </Pressable> : null}
          {supported && me && from ? (
            <SignatureButton
              key={from}
              scope={{ userId: me.user.id, accountId: me.account.id, sender: from }}
              draft={draft}
              disabled={sending}
              onInsert={(text) => {
                if (!locked.current) setDrafts((prev) => editDraft(prev, from, text, true));
              }}
            />
          ) : null}
          <TextInput
            accessibilityLabel={t("messages.placeholder")}
            placeholder={t("messages.placeholder")}
            placeholderTextColor="#6F7F99"
            editable={!sending && (isNew || supported)}
            value={draft}
            onChangeText={setDraft}
            multiline
            maxLength={MESSAGE_LIMIT}
            style={styles.input}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("messages.send")}
            accessibilityState={{ busy: sending, disabled: !canSend }}
            disabled={!canSend}
            onPress={() => send(draft, photo)}
            style={[styles.send, !canSend && { opacity: 0.4 }]}
          >
            {sending ? <ActivityIndicator color={colors.white} /> : <Ionicons name="send" size={22} color={colors.white} />}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.navy },
  identity: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  lines: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: spacing.sm },
  line: { flexDirection: "row", alignItems: "center", gap: spacing.xs, minHeight: TAP },
  lineText: { color: colors.white, fontSize: 15 },
  preview: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md, alignItems: "center", paddingHorizontal: spacing.md },
  thumbnail: { width: 64, height: 64, borderRadius: radius.sm },
  headerButton: { width: TAP, height: TAP, alignItems: "center", justifyContent: "center" },
  bubble: { maxWidth: "80%", borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  mine: { alignSelf: "flex-end", backgroundColor: colors.brandBlue, borderBottomRightRadius: 4 },
  theirs: { alignSelf: "flex-start", backgroundColor: colors.midnightRaised, borderBottomLeftRadius: 4 },
  bubbleText: { color: colors.white, fontSize: 17, lineHeight: 23 },
  photo: { width: 220, height: 220, borderRadius: radius.sm, marginBottom: spacing.xs, backgroundColor: colors.navy },
  meta: { color: colors.silver, fontSize: 12, marginTop: 2, alignSelf: "flex-end" },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: spacing.sm,
    padding: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.midnight,
  },
  iconButton: { width: TAP, height: TAP, alignItems: "center", justifyContent: "center" },
  input: {
    flex: 1,
    minHeight: TAP,
    maxHeight: 140,
    color: colors.white,
    fontSize: 17,
    backgroundColor: colors.navy,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingTop: 12,
    paddingBottom: 12,
  },
  send: { width: TAP, height: TAP, borderRadius: TAP / 2, backgroundColor: colors.brandBlue, alignItems: "center", justifyContent: "center" },
});
