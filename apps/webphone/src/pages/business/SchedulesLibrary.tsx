// Bibliothèque d'horaires nommés (GET/POST/PUT/DELETE /v1/business/:id/schedules, migration 0031).
// Additif: n'affecte pas le routage tant qu'un horaire n'est pas associé à un menu ou à un groupe.
import { DEFAULT_WEEKLY_SCHEDULE, WEEKDAYS, type BusinessSchedule, type Weekday } from "@mimt/shared";
import { useState, type FormEvent } from "react";
import { api } from "../../api/client";
import type { ScheduleRequest } from "../../api/business";
import { toErrorKey } from "../../api/errors";
import { Icon } from "../../components/Icon";
import { Badge, ErrorNote, Loading } from "../../components/ui";
import { useI18n } from "../../i18n/I18nProvider";
import type { TKey } from "../../i18n/core";
import { validateWeekly } from "../../lib/ivr";
import { useAsync } from "../../lib/useAsync";
import { useBusiness, useIssueText } from "./shared";

const DAY_KEY: Record<Weekday, TKey> = {
  mon: "day.mon",
  tue: "day.tue",
  wed: "day.wed",
  thu: "day.thu",
  fri: "day.fri",
  sat: "day.sat",
  sun: "day.sun",
};
const blank = (): ScheduleRequest => ({ name: "", weekly: structuredClone(DEFAULT_WEEKLY_SCHEDULE), holidays: [], quebecHolidays: true });

export function SchedulesLibrary() {
  const { t } = useI18n();
  const { id, canAdmin } = useBusiness();
  const list = useAsync(() => api.schedules(id), [id]);
  const [editing, setEditing] = useState<{ sid: string | null; form: ScheduleRequest } | null>(null);
  const [showIssues, setShowIssues] = useState(false);
  const [msg, setMsg] = useState<TKey | null>(null);
  const [busy, setBusy] = useState(false);

  const form = editing?.form;
  const issues = form ? validateWeekly(form.weekly) : [];
  const issue = useIssueText(showIssues ? issues : []);
  const set = (patch: Partial<ScheduleRequest>) => editing && setEditing({ ...editing, form: { ...editing.form, ...patch } });
  const setDay = (day: Weekday, ranges: ScheduleRequest["weekly"][Weekday]) => form && set({ weekly: { ...form.weekly, [day]: ranges } });

  const start = (s?: BusinessSchedule) => {
    setShowIssues(false);
    setMsg(null);
    setEditing({ sid: s?.id ?? null, form: s ? { name: s.name, weekly: structuredClone(s.weekly), holidays: s.holidays, quebecHolidays: s.quebecHolidays } : blank() });
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !form) return;
    setShowIssues(true);
    if (!form.name.trim() || issues.length) return;
    setBusy(true);
    try {
      const body = { ...form, name: form.name.trim() };
      if (editing.sid) await api.updateSchedule(id, editing.sid, body);
      else await api.createSchedule(id, body);
      setEditing(null);
      setMsg("biz.sched.saved");
      list.reload();
    } catch (err) {
      setMsg(toErrorKey(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (s: BusinessSchedule) => {
    if (!window.confirm(t("biz.sched.deleteConfirm", { name: s.name }))) return;
    try {
      await api.deleteSchedule(id, s.id);
      setMsg("biz.sched.deleted");
      list.reload();
    } catch (err) {
      setMsg(toErrorKey(err));
    }
  };

  return (
    <section className="card" aria-labelledby="sched-h">
      <div className="card__head">
        <h2 id="sched-h" className="card__title">
          {t("biz.sched.title")}
        </h2>
        {canAdmin && !editing ? (
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => start()}>
            <Icon name="plus" size={14} /> {t("biz.sched.add")}
          </button>
        ) : null}
      </div>
      <p className="muted small">{t("biz.sched.intro")}</p>
      <ErrorNote error={list.error} onRetry={list.reload} />
      {list.loading && !list.data ? <Loading /> : null}
      {list.data && list.data.schedules.length === 0 ? <p className="muted small">{t("biz.sched.empty")}</p> : null}
      <ul className="plain">
        {list.data?.schedules.map((s) => (
          <li key={s.id} className="row">
            <span>{s.name}</span>
            <Badge tone={s.open ? "ok" : "muted"}>{s.open ? t("biz.sched.open") : t("biz.sched.closed")}</Badge>
            {s.holidays.length ? <span className="muted small">{t("biz.sched.holidays", { count: s.holidays.length })}</span> : null}
            {canAdmin ? (
              <>
                <button type="button" className="icon-btn" onClick={() => start(s)} aria-label={t("biz.sched.edit", { name: s.name })}>
                  <Icon name="settings" size={16} />
                </button>
                <button type="button" className="icon-btn" onClick={() => remove(s)} aria-label={t("biz.sched.remove", { name: s.name })}>
                  <Icon name="trash" size={16} />
                </button>
              </>
            ) : null}
          </li>
        ))}
      </ul>

      {editing && form ? (
        <form className="stack" onSubmit={save} noValidate>
          <label className="field">
            <span className="field__label">{t("biz.sched.name")}</span>
            <input className="input" value={form.name} maxLength={80} onChange={(e) => set({ name: e.target.value })} />
            {showIssues && !form.name.trim() ? (
              <span className="field__error" role="alert">
                {t("biz.sched.nameRequired")}
              </span>
            ) : null}
          </label>
          <div className="hours">
            {WEEKDAYS.map((day) => {
              const range = form.weekly[day]?.[0];
              const closed = !form.weekly[day] || form.weekly[day].length === 0;
              const dayIssue = issue(`weekly.${day}`) ?? issue(`weekly.${day}.0`);
              return (
                <div key={day} className="hours__day">
                  <span className="hours__name">{t(DAY_KEY[day])}</span>
                  <div className="hours__ranges">
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={closed}
                        aria-label={`${t(DAY_KEY[day])} — ${t("biz.sched.dayClosed")}`}
                        onChange={(e) => setDay(day, e.target.checked ? [] : [{ open: "09:00", close: "17:00" }])}
                      />
                      <span>{t("biz.sched.dayClosed")}</span>
                    </label>
                    {!closed && range ? (
                      <span className="hours__range">
                        <input
                          type="time"
                          className="input input--time"
                          aria-label={t("biz.hours.opensAt", { day: t(DAY_KEY[day]) })}
                          value={range.open}
                          onChange={(e) => setDay(day, [{ ...range, open: e.target.value }])}
                        />
                        –
                        <input
                          type="time"
                          className="input input--time"
                          aria-label={t("biz.hours.closesAt", { day: t(DAY_KEY[day]) })}
                          value={range.close}
                          onChange={(e) => setDay(day, [{ ...range, close: e.target.value }])}
                        />
                      </span>
                    ) : null}
                    {dayIssue ? (
                      <p className="field__error" role="alert">
                        {dayIssue}
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="row row--wrap">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => set({ weekly: Object.fromEntries(WEEKDAYS.map((d) => [d, structuredClone(form.weekly.mon ?? [])])) as ScheduleRequest["weekly"] })}
            >
              {t("biz.sched.applyAll")}
            </button>
            <label className="check">
              <input type="checkbox" checked={form.quebecHolidays} onChange={(e) => set({ quebecHolidays: e.target.checked })} />
              <span>{t("biz.sched.quebec")}</span>
            </label>
          </div>
          <div className="row">
            <button type="submit" className="btn btn--primary" disabled={busy}>
              {t("common.save")}
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => setEditing(null)}>
              {t("common.cancel")}
            </button>
          </div>
        </form>
      ) : null}
      {msg ? (
        <p className={msg === "biz.sched.saved" || msg === "biz.sched.deleted" ? "ok-text" : "field__error"} role="status">
          {t(msg)}
        </p>
      ) : null}
    </section>
  );
}
