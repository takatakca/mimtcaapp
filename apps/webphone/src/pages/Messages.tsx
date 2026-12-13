import { isHandle, type ConversationDto, type MessageDto } from "@mimt/shared";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { api } from "../api/client";
import { toErrorKey } from "../api/errors";
import { useSession } from "../auth/SessionProvider";
import { AdSlot } from "../ads/Ads";
import { AiErrorNote } from "../components/AiErrorNote";
import { MessageComposer, Photo, useMessageDraft } from "../components/MessageComposer";
import { Icon } from "../components/Icon";
import { Badge, Empty, ErrorNote, Loading, PageHeader } from "../components/ui";
import { useI18n } from "../i18n/I18nProvider";
import type { TKey } from "../i18n/core";
import { aiErrorKey } from "../lib/aiErrors";
import { formatPhone } from "../lib/dial";
import { mergeThread, sendingLines, threadPath } from "../lib/messageLines";
import { formatWhen } from "../lib/format";
import { useAsync } from "../lib/useAsync";
import { usePhone } from "../phone/PhoneProvider";

function fold(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function matchesConversation(c: ConversationDto, query: string, needsReply: boolean) {
  if (needsReply && c.lastMessage.direction !== "inbound") return false;
  const text = fold(query.trim());
  if (fold(c.peer).includes(text) || fold(c.lastMessage.preview).includes(text)) return true;
  const digits = text.replace(/[()\s+.-]/g, "");
  return /^\d+$/.test(digits) && c.peer.startsWith("+") && c.peer.includes(digits);
}

export function Messages() {
  const { t, locale } = useI18n();
  const { peer } = useParams();
  const [search] = useSearchParams();
  const requestedLine = search.get("ourNumber");
  const { me } = useSession();
  const convs = useAsync(() => api.conversations(), []);
  const navigate = useNavigate();
  const [composing, setComposing] = useState(false);
  const [query, setQuery] = useState("");
  const [needsReply, setNeedsReply] = useState(false);
  const conversations = convs.data?.conversations ?? [];
  const peerLines = conversations.filter((c) => c.peer === peer).map((c) => c.ourNumber);
  const lines = peerLines.length ? peerLines : sendingLines(me);
  const line = requestedLine === null
    ? (lines.length === 1 ? lines[0] : undefined)
    : lines.find((value) => value === requestedLine);
  const matches = conversations.filter((c) => matchesConversation(c, query, needsReply));
  function openSent(message: MessageDto) {
    setComposing(false);
    convs.reload();
    navigate(threadPath(message.peer, message.ourNumber));
  }

  return (
    <div className={`split${peer || composing ? " split--detail" : ""}`}>
      <section className="split__list" aria-label={t("messages.title")}>
        <PageHeader
          title={t("messages.title")}
          actions={
            <button type="button" className="btn btn--primary btn--sm" onClick={() => { setComposing(true); navigate("/messages"); }}>
              <Icon name="plus" size={16} /> {t("messages.new")}
            </button>
          }
        />
        {conversations.length ? (
          <div className="stack" style={{ marginBottom: 12 }}>
            <input type="search" className="input" autoComplete="off" value={query}
              aria-label={t("messages.search")} placeholder={t("messages.search")} onChange={(e) => setQuery(e.target.value)} />
            <div className="row row--wrap">
              <button type="button" className={`btn btn--sm ${needsReply ? "btn--primary" : "btn--ghost"}`}
                aria-pressed={needsReply} onClick={() => setNeedsReply(!needsReply)}>{t("messages.needsReply")}</button>
              <span role="status" className="small muted">{t("messages.count", { count: matches.length, total: conversations.length })}</span>
              <button type="button" className="btn btn--ghost btn--sm" disabled={convs.loading} onClick={convs.reload}>{t("messages.refresh")}</button>
            </div>
          </div>
        ) : null}
        {conversations.length && !matches.length ? <Empty>{t("messages.noMatches")}</Empty> : null}
        <ErrorNote error={convs.error} onRetry={convs.reload} />
        {convs.loading && !convs.data ? <Loading /> : null}
        {convs.data && convs.data.conversations.length === 0 ? <Empty>{t("messages.empty")}</Empty> : null}
        <ul className="list">
          {matches.map((c) => (
            <li key={threadPath(c.peer, c.ourNumber)}>
              <Link
                to={threadPath(c.peer, c.ourNumber)}
                className={`list__row${peer === c.peer && c.ourNumber === line ? " is-active" : ""}`}
                aria-current={peer === c.peer && c.ourNumber === line ? "page" : undefined}
                onClick={() => setComposing(false)}
              >
                <span className="avatar" aria-hidden="true">
                  {formatPhone(c.peer).slice(0, 3)}
                </span>
                <span className="list__main">
                  <span className="list__title">
                    {formatPhone(c.peer)}
                  </span>
                  <span className="list__sub">{t("messages.line", { number: formatPhone(c.ourNumber) })}</span>
                  <span className="list__sub list__ellipsis">
                    {c.lastMessage.direction === "outbound" ? `${t("messages.you")} ` : ""}
                    {c.lastMessage.preview || t("messages.attachments")}
                  </span>
                </span>
                <span className="list__meta">{formatWhen(c.lastMessageAt, locale, t("common.yesterday"))}</span>
              </Link>
            </li>
          ))}
        </ul>
        <AdSlot placement="banner" />
      </section>
      <section className="split__detail" aria-label={t("messages.thread")}>
        {composing && !peer ? (
          <NewMessage onCancel={() => setComposing(false)} onSent={openSent} />
        ) : peer && !convs.data ? (
          <div className="stack pad">
            <Link to="/messages">{t("common.back")}</Link>
            {convs.loading ? <Loading /> : <ErrorNote error={convs.error} onRetry={convs.reload} />}
          </div>
        ) : peer && !peerLines.length ? (
          <NewMessage key={threadPath(peer, requestedLine ?? undefined)} initialTo={peer} initialLine={line ?? ""}
            onCancel={() => navigate("/messages")} onSent={openSent} />
        ) : peer && line ? (
          <Thread key={threadPath(peer, line)} peer={peer} ourNumber={line} onSent={convs.reload} />
        ) : peer ? (
          <div className="stack pad">
            <Link to="/messages">{t("common.back")}</Link>
            <h2>{t("messages.chooseLine")}</h2>
            {lines.map((number) => <Link key={number} className="btn btn--ghost" to={threadPath(peer, number)}>{formatPhone(number)}</Link>)}
          </div>
        ) : (
          <Empty>{t("messages.pick")}</Empty>
        )}
      </section>
    </div>
  );
}

function NewMessage({ onCancel, onSent, initialTo = "", initialLine }: {
  onCancel: () => void; onSent: (message: MessageDto) => void; initialTo?: string; initialLine?: string;
}) {
  const { t } = useI18n();
  const { me } = useSession();
  const lines = sendingLines(me);
  const [from, setFrom] = useState(initialLine ?? (lines.length === 1 ? lines[0] : ""));
  const [to, setTo] = useState(initialTo);
  const draft = useMessageDraft(to, from, onSent);

  return (
    <form className="thread" style={{ overflowY: "auto" }} onSubmit={draft.send}>
      <header className="thread__head">
        <button type="button" className="icon-btn" disabled={draft.busy} onClick={onCancel} aria-label={t("common.back")}>
          <Icon name="back" />
        </button>
        <h2>{t("messages.new")}</h2>
      </header>
      <div className="stack pad">
        {!to.trim().startsWith("@") ? (lines.length ? (
          <>
            <label htmlFor="new-from">{t("messages.from")}</label>
            <select className="input" id="new-from" disabled={draft.busy} value={from && lines.includes(from) ? from : ""}
              onChange={(e) => { setFrom(e.target.value); draft.setError(null); }}>
              <option value="">{t("messages.chooseLine")}</option>
              {lines.map((number) => <option key={number} value={number}>{formatPhone(number)}</option>)}
            </select>
          </>
        ) : <p className="muted small">{t("messages.noNumber")}</p>) : null}
        <label htmlFor="new-to">{t("messages.to")}</label>
        <input id="new-to" disabled={draft.busy} className="input" type="text" autoComplete="off" placeholder={t("messages.toPlaceholder")} value={to} onChange={(e) => setTo(e.target.value)} autoFocus />
      </div>
      <div className="thread__spacer" />
      <MessageComposer draft={draft} />
    </form>
  );
}

function Thread({ peer, ourNumber, onSent }: { peer: string; ourNumber: string; onSent: () => void }) {
  const { t, locale } = useI18n();
  const { prepare } = usePhone();
  const { me } = useSession();
  const from = ourNumber;
  const lines = sendingLines(me);
  const mayReply = isHandle(peer) ? isHandle(ourNumber) : lines.includes(ourNumber);
  const mayPrepareCall = mayReply && (isHandle(peer) || lines.length === 1);
  const [lineConfirmed, setLineConfirmed] = useState(false);
  const maySuggest = lineConfirmed && mayReply && !isHandle(peer);
  const pageById = useRef(new Map<string, string | undefined>());
  // Newest first from the API; kept newest-first here and reversed for display.
  const [messages, setMessages] = useState<MessageDto[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<TKey | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [suggesting, setSuggesting] = useState(false);
  const [suggestError, setSuggestError] = useState<TKey | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const load = async (c?: string, refreshId?: string) => {
    setLoading(true);
    try {
      const page = await api.messages(peer, c, ourNumber);
      // Until the API confirms line-scoped reads, never ask it for AI context across a peer's lines.
      const scoped = "ourNumber" in page && page.ourNumber === ourNumber
        && page.messages.every((m) => m.peer === peer && m.ourNumber === ourNumber);
      setLineConfirmed(scoped);
      if (refreshId && !page.messages.some((m) => m.id === refreshId && m.peer === peer && m.ourNumber === ourNumber)) {
        setError("error.mediaExpired");
        return;
      }
      if (!refreshId) {
        for (const m of page.messages) pageById.current.set(m.id, c);
        setCursor(page.nextCursor);
      }
      setMessages((prev) => mergeThread(prev, page.messages, peer, ourNumber, Boolean(refreshId)));
      setError(null);
      if (!c && !refreshId) requestAnimationFrame(() => endRef.current?.scrollIntoView?.({ block: "end" }));
    } catch (e) {
      setError(toErrorKey(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [peer, ourNumber]);

  /**
   * Smart replies only on request: the last messages of the thread go to the AI provider, so nothing
   * is sent just by opening a conversation. Suggestions are never sent automatically.
   */
  const suggest = async () => {
    if (!maySuggest) return;
    setSuggesting(true);
    setSuggestError(null);
    setSuggestions([]);
    try {
      const r = await api.suggestions(peer, ourNumber);
      setSuggestions(r.suggestions);
      if (r.suggestions.length === 0) setSuggestError("ai.suggestions.none");
    } catch (err) {
      setSuggestError(aiErrorKey(err));
    } finally {
      setSuggesting(false);
    }
  };

  const draft = useMessageDraft(peer, from, (message) => {
    if (message.peer === peer && message.ourNumber === ourNumber) {
      setMessages((prev) => [message, ...prev.filter((m) => m.id !== message.id)]);
    }
    setSuggestions([]);
    setSuggestError(null);
    setError(null);
    onSent();
    requestAnimationFrame(() => endRef.current?.scrollIntoView?.({ block: "end" }));
  });

  const ordered = [...messages].reverse();
  return (
    <form className="thread" onSubmit={draft.send}>
      <header className="thread__head">
        <Link to="/messages" className="icon-btn thread__back" aria-label={t("common.back")}>
          <Icon name="back" />
        </Link>
        <h2>{formatPhone(peer)}</h2>
        {mayPrepareCall ? (
          <button type="button" className="icon-btn" onClick={() => prepare(peer)} aria-label={t("messages.call")}>
            <Icon name="phone" />
          </button>
        ) : null}
      </header>
      <div className="small muted" style={{ padding: "6px 12px" }}>{t("messages.line", { number: formatPhone(ourNumber) })}</div>
      <div className="thread__scroll" aria-live="polite">
        {cursor ? (
          <button type="button" className="btn btn--ghost btn--sm thread__older" onClick={() => void load(cursor)} disabled={loading}>
            {t("messages.loadEarlier")}
          </button>
        ) : null}
        {loading && messages.length === 0 ? <Loading /> : null}
        {ordered.map((m) => (
          <div key={m.id} className={`bubble bubble--${m.direction === "outbound" ? "out" : "in"}`}>
            {m.spamLabel ? (
              <span title={t("ai.spam.hint")}>
                <Badge tone="warn">{t("spam.message")}</Badge>
              </span>
            ) : null}
            {m.body ? <p>{m.body}</p> : null}
            {m.media?.map((media) => <Photo key={media.url ?? media.id} media={media} reload={() => { if (!loading) void load(pageById.current.get(m.id), m.id); }} />)}
            {m.numMedia > 0 && !m.media?.length ? <span className="small">{t("messages.photoUnavailable")}</span> : null}
            <span className="bubble__meta">
              {formatWhen(m.createdAt, locale, t("common.yesterday"))}
              {m.direction === "outbound" && (m.status === "failed" || m.status === "undelivered") ? ` · ${t("messages.notDelivered")}` : ""}
            </span>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <ErrorNote error={error} />
      {maySuggest ? <div className="chips" role="group" aria-label={t("messages.suggestions")}>
        {suggestions.length > 0 ? (
          <>
            <Icon name="sparkle" size={16} />
            {suggestions.map((s) => (
              <button key={s} type="button" className="chip" disabled={draft.busy} onClick={() => draft.setBody(s)}>
                {s}
              </button>
            ))}
          </>
        ) : (
          <button type="button" className="chip" onClick={() => void suggest()} disabled={suggesting} title={t("ai.suggestions.hint")}>
            <Icon name="sparkle" size={14} /> {suggesting ? t("common.loading") : t("ai.suggestions.ask")}
          </button>
        )}
      </div> : null}
      {suggestError === "ai.suggestions.none" ? (
        <p className="muted small pad" role="status">
          {t(suggestError)}
        </p>
      ) : (
        <AiErrorNote error={suggestError} />
      )}
      {mayReply ? <MessageComposer draft={draft} /> : <ErrorNote error="messages.lineUnavailable" />}
    </form>
  );
}
