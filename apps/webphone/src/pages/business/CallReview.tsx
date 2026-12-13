import { useState } from "react";
import { api } from "../../api/client";
import { toErrorKey } from "../../api/errors";
import { Icon } from "../../components/Icon";
import { Badge, Empty, ErrorNote, Loading } from "../../components/ui";
import { useI18n } from "../../i18n/I18nProvider";
import type { TKey } from "../../i18n/core";
import { callReview, isUnanswered } from "../../lib/businessCalls";
import { formatPhone } from "../../lib/dial";
import { formatDateTime, formatDuration } from "../../lib/format";
import { useAsync } from "../../lib/useAsync";
import { useBusiness } from "./shared";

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
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<TKey | null>(null);
  const page = useAsync(() => api.businessCalls(id), [id]);
  const review = callReview(page.data?.calls ?? []);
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
    <section className="card" aria-labelledby="bcalls-h">
      <div className="card__head">
        <h2 id="bcalls-h">{t("biz.recentCalls")}</h2>
        <button className="btn btn--ghost btn--sm" type="button" disabled={busy} onClick={() => { setError(null); page.reload(); }}>
          {t("biz.review.refresh")}
        </button>
      </div>
      <p className="muted small">{t(canAdmin ? "biz.review.team" : "biz.review.own")}</p>
      <ErrorNote error={page.error ?? error} onRetry={page.error ? page.reload : loadMore} />
      {page.loading ? <Loading /> : null}
      {page.data ? (
        <>
          <div className="chips" role="group" aria-label={t("biz.review.filter")}>
            {(Object.keys(filters) as Filter[]).map((key) => (
              <button key={key} type="button" aria-pressed={key === filter} className={key === filter ? "chip is-active" : "chip"} onClick={() => { setCopyStatus(null); setFilter(key); }}>
                {t(filters[key])} <Badge tone={key === "followUp" && review[key].length ? "warn" : "muted"}>{review[key].length}</Badge>
              </button>
            ))}
          </div>
          {filter === "followUp" ? <p className="muted small">{t("biz.review.hint")}</p> : null}
          {!rows.length ? <Empty>{t("biz.review.empty")}</Empty> : null}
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
                    {c.durationS ? ` · ${formatDuration(c.durationS)}` : ""} · <time dateTime={c.startedAt}>{formatDateTime(c.startedAt, locale)}</time>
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
