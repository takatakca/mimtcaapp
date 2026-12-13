import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Icon } from "../components/Icon";
import { Badge } from "../components/ui";
import { useI18n } from "../i18n/I18nProvider";
import { contactHistory, searchHistory, type HistorySources } from "../lib/contactHistory";
import { formatPhone } from "../lib/dial";
import { formatDateTime, formatDuration } from "../lib/format";

const PAGE = 6;
const destinations = {
  phone: "home.history.calls",
  messages: "home.history.thread",
  voicemail: "home.history.mailbox",
} as const;

export function ContactHistory({ calls, conversations, voicemails, loading, partial }: HistorySources & {
  loading: boolean;
  partial: boolean;
}) {
  const { t, locale } = useI18n();
  const [query, setQuery] = useState("");
  const [contact, setContact] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const [expanded, setExpanded] = useState(false);
  const entries = useMemo(() => contactHistory({ calls, conversations, voicemails }), [calls, conversations, voicemails]);
  const results = useMemo(() => searchHistory(entries, query, contact), [entries, query, contact]);
  const showContact = (peer: string | null) => {
    setContact(peer);
    setQuery("");
    setLimit(PAGE);
    setExpanded(true);
  };

  return (
    <section className="card hud-card stack" aria-labelledby="history-h">
      <div className="card__head">
        <h2 id="history-h" className="card__title">{t("home.history.title")}</h2>
        <button type="button" className="btn btn--ghost btn--sm" aria-expanded={expanded}
          aria-controls="history-results" onClick={() => {
            if (expanded) {
              setQuery("");
              setContact(null);
              setLimit(PAGE);
            }
            setExpanded(!expanded);
          }}>
          <Icon name={expanded ? "close" : "clock"} size={16} />
          {t(expanded ? "home.history.hide" : "home.history.browse")}
        </button>
      </div>
      <p id="history-scope" className="muted small">{t("home.history.scope")}</p>
      <input className="input" type="search" autoComplete="off" value={query}
        aria-describedby="history-scope" aria-label={t("home.history.search")} placeholder={t("home.history.search")}
        onChange={(event) => { setQuery(event.target.value); setLimit(PAGE); setExpanded(true); }} />
      <div id="history-results" hidden={!expanded} aria-busy={loading}>
        {contact ? (
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => showContact(null)}>
            <Icon name="close" size={16} /> {t("home.history.clear", { name: formatPhone(contact) })}
          </button>
        ) : null}
        {partial ? <p className="note note--warn">{t("home.history.partial")}</p> : null}
        <p className="muted small" role="status">{loading ? t("common.loading")
          : results.length ? t("messages.count", { count: Math.min(limit, results.length), total: results.length })
            : t("home.history.empty")}</p>
        {expanded && results.length ? (
          <ul className="todo-list" aria-label={t("home.history.title")}>
            {results.slice(0, limit).map((entry) => {
              const name = entry.peer ? formatPhone(entry.peer) : t("home.todo.unknown");
              return (
                <li key={entry.key} className="todo">
                  <span className="todo__icon" aria-hidden="true"><Icon name={entry.kind} size={18} /></span>
                  <div className="todo__body" style={{ overflowWrap: "anywhere" }}>
                    <p className="todo__head">
                      <span className="todo__who">{name}</span>
                      <span className="todo__kind">{t(`home.history.${entry.label}`)}</span>
                      {entry.spam ? <Badge tone="warn">{t("spam.call")}</Badge> : null}
                      <time className="todo__when muted small" dateTime={entry.at}>{formatDateTime(entry.at, locale)}</time>
                    </p>
                    {entry.line ? <p className="small muted">{t("messages.line", { number: formatPhone(entry.line) })}</p> : null}
                    {entry.duration !== null ? <span className="small muted">{formatDuration(entry.duration)}</span> : null}
                    {entry.kind === "messages" ? <p>{entry.text || t("messages.attachments")}</p> : null}
                    {entry.kind === "voicemail" ? entry.text ? (
                      <details className="vm__transcript">
                        <summary>{t("voicemail.transcript")}</summary>
                        <p>{entry.text}</p>
                      </details>
                    ) : <p className="small muted">{t("home.todo.noTranscript")}</p> : null}
                  </div>
                  <div className="todo__actions">
                    {entry.peer && !contact ? (
                      <button type="button" className="btn btn--ghost btn--sm"
                        aria-label={t("home.history.with", { name })} onClick={() => showContact(entry.peer)}>
                        {t("home.history.contact")}
                      </button>
                    ) : null}
                    <Link to={entry.to} className="btn btn--ghost btn--sm">{t(destinations[entry.kind])}</Link>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : null}
        {results.length > limit ? (
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setLimit(limit + PAGE)}>
            {t("common.loadMore")}
          </button>
        ) : null}
      </div>
    </section>
  );
}
