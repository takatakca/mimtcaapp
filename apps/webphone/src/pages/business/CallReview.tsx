import { BUSINESS_TIMEZONE } from "@mimt/shared";
import { useMemo, useState } from "react";
import { api } from "../../api/client";
import { toErrorKey } from "../../api/errors";
import { Icon } from "../../components/Icon";
import { Badge, Empty, ErrorNote, Loading } from "../../components/ui";
import { useI18n } from "../../i18n/I18nProvider";
import type { TKey } from "../../i18n/core";
import { callReview, isUnanswered } from "../../lib/businessCalls";
import { formatPhone } from "../../lib/dial";
import { formatDuration } from "../../lib/format";
import { useAsync } from "../../lib/useAsync";
import { useBusiness } from "./shared";
import "./CallReview.css";

const filters = { all: "biz.review.all", missed: "biz.review.missed", followUp: "biz.review.followUp" } as const;
type Filter = keyof typeof filters;

export function CallReview() {
  const { t, locale } = useI18n();
  const { id, canAdmin } = useBusiness();
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  async function copyNumber(number: string) {
    try {
      await navigator.clipboard.writeText(number);
      setCopyStatus(t("biz.review.copied", { number: formatPhone(number) }));
    } catch {
      setCopyStatus(t("biz.review.copyFailed"));
    }
  }
  const [filter, setFilter] = useState<Filter>("all");
  const [line, setLine] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const invalidDates = Boolean(start && end && start > end);
  const time = useMemo(() => new Intl.DateTimeFormat(locale, {
    dateStyle: "medium", timeStyle: "short", timeZone: BUSINESS_TIMEZONE,
  }), [locale]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<TKey | null>(null);
  const page = useAsync(() => api.businessCalls(id), [id]);
  const review = useMemo(() => callReview(page.data?.calls ?? [], { line, start, end }), [page.data, line, start, end]);
  const { stats } = review;
  const missingLine = Boolean(line && !review.lines.includes(line));
  const rows = review[filter];
  const busy = loadingMore || page.loading;

  async function loadMore() {
    const cursor = page.data?.nextCursor;
    if (!cursor || busy) return;
    setLoadingMore(true);
    setError(null);
    try {
      const older = await api.businessCalls(id, cursor);
      page.setData((prev) => prev?.nextCursor === cursor ? { ...older, calls: [...prev.calls, ...older.calls] } : prev);
    } catch (e) {
      setError(toErrorKey(e));
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <section className="card call-review" aria-labelledby="bcalls-h">
      <div className="card__head">
        <h2 id="bcalls-h">{t("biz.recentCalls")}</h2>
        <button className="btn btn--ghost btn--sm" type="button" disabled={busy} onClick={() => { setCopyStatus(null); setError(null); page.reload(); }}>
          {t("biz.review.refresh")}
        </button>
      </div>
      <p className="muted small">{t(canAdmin ? "biz.review.team" : "biz.review.own")}</p>
      <ErrorNote error={page.error ?? error} onRetry={page.error ? page.reload : loadMore} />
      {page.loading ? <Loading /> : null}
      {page.data ? (
        <>
          <div className="call-review__filters" role="group" aria-label={t("biz.activity.filters")} onChange={() => setCopyStatus(null)}>
            <label className="field">
              <span>{t("biz.activity.line")}</span>
              <select className="input" value={line} onChange={(e) => setLine(e.target.value)}>
                <option value="">{t("biz.activity.allLines")}</option>
                {missingLine ? <option value={line}>{formatPhone(line)}</option> : null}
                {review.lines.map((number) => <option key={number} value={number}>{formatPhone(number)}</option>)}
              </select>
            </label>
            <label className="field">
              <span>{t("biz.activity.start")}</span>
              <input className="input" type="date" value={start} max={end || undefined} aria-invalid={invalidDates} onChange={(e) => setStart(e.target.value)} />
            </label>
            <label className="field">
              <span>{t("biz.activity.end")}</span>
              <input className="input" type="date" value={end} min={start || undefined} aria-invalid={invalidDates} onChange={(e) => setEnd(e.target.value)} />
            </label>
            <button type="button" className="btn btn--ghost btn--sm" disabled={!start && !end && !line && filter === "all"}
              onClick={() => { setStart(""); setEnd(""); setLine(""); setFilter("all"); setCopyStatus(null); }}>
              {t("biz.activity.clear")}
            </button>
          </div>
          {invalidDates ? <p role="alert" className="field__error">{t("biz.activity.badDates")}</p> : missingLine ? (
            <p role="status" className="muted small">{t("biz.activity.noLine")}</p>
          ) : (
            <>
              <p role="status" className="muted small">
                {t("biz.activity.scope", { count: review.all.length, loaded: review.loaded })} {page.data.nextCursor ? t("biz.activity.partial") : null}
              </p>
              <dl className="call-review__metrics" aria-label={t("biz.activity.summary")}>
                <div><dt>{t("biz.activity.inbound")}</dt><dd>{stats.inbound}</dd></div>
                <div><dt>{t("biz.activity.answered")}</dt><dd>{stats.answered}</dd></div>
                <div><dt>{t("biz.activity.missed")}</dt><dd>{stats.missed}</dd></div>
                <div><dt>{t("biz.activity.total")}</dt><dd>{stats.averageSeconds === null ? "—" : formatDuration(stats.seconds)}</dd></div>
                <div><dt>{t("biz.activity.average")}</dt><dd>{stats.averageSeconds === null ? "—" : formatDuration(stats.averageSeconds)}</dd></div>
              </dl>
              <p className="muted small">
                {stats.unclassified ? t("biz.activity.uncertain", { count: stats.unclassified }) + " " : null}
                {t("biz.activity.method")}
              </p>
            </>
          )}
          <div className="chips" role="group" aria-label={t("biz.review.filter")}>
            {(Object.keys(filters) as Filter[]).map((key) => (
              <button key={key} type="button" aria-pressed={key === filter} className={key === filter ? "chip is-active" : "chip"} onClick={() => { setCopyStatus(null); setFilter(key); }}>
                {t(filters[key])} <Badge tone={key === "followUp" && review[key].length ? "warn" : "muted"}>{review[key].length}</Badge>
              </button>
            ))}
          </div>
          {filter === "followUp" ? <p className="muted small">{t("biz.review.hint")} {start || end ? t("biz.activity.follow") : null}</p> : null}
          {!invalidDates && !missingLine && !rows.length ? <Empty>{t("biz.review.empty")}</Empty> : null}
          {copyStatus ? <p role="status" className="small">{copyStatus}</p> : null}
          <ul className="list">
            {rows.map((c) => (
              <li key={c.id} className="list__row row--wrap">
                <div className="list__main">
                  <span className="list__title" style={{ overflowWrap: "anywhere" }}>
                    {c.kind === "emergency" ? "9-1-1" : `${formatPhone(c.from)} → ${formatPhone(c.to)}`}
                  </span>
                  <span className="list__sub">
                    {isUnanswered(c) ? <Badge tone="warn">{t("calls.missed")}</Badge> : t(c.direction === "inbound" ? "calls.incoming" : "calls.outgoing")}
                    {c.durationS && c.durationS > 0 && Number.isFinite(c.durationS) ? ` · ${formatDuration(c.durationS)}` : ""}
                    {Number.isFinite(Date.parse(c.startedAt)) ? <> · <time dateTime={c.startedAt}>{time.format(Date.parse(c.startedAt))}</time></> : null}
                  </span>
                </div>
                {filter === "followUp" ? (
                  <button type="button" className="btn btn--ghost btn--sm" onClick={() => void copyNumber(c.from)}
                    aria-label={t("biz.review.copyNumber", { number: formatPhone(c.from) })}>
                    <Icon name="copy" size={16} /> {t("biz.review.copy")}
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
          {page.data.nextCursor ? (
            <button type="button" className="btn btn--ghost btn--sm" disabled={busy} onClick={loadMore}>
              {t(loadingMore ? "common.loading" : "common.loadMore")}
            </button>
          ) : null}
        </>
      ) : null}
    </section>
  );
}
