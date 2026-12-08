// /affaires/:id/assistant — assistant du réceptionniste automatique en 4 étapes (heures, menu,
// accueils, révision). Rien n'est écrit avant « Enregistrer ». « Réinitialiser » remet les heures au
// défaut 24/7 sans supprimer de menu.
import { WEEKDAYS, type IvrOption, type RouteTarget, type Weekday } from "@mimt/shared";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { api } from "../../api/client";
import { toErrorKey } from "../../api/errors";
import { Icon } from "../../components/Icon";
import { ErrorNote, Field, Loading } from "../../components/ui";
import { useI18n } from "../../i18n/I18nProvider";
import type { TKey } from "../../i18n/core";
import {
  alwaysOpenWeekly,
  ATTENDANT_STEPS,
  draftFrom,
  resetHoursRequest,
  saveAttendant,
  validateAttendant,
  type AttendantDraft,
  type AttendantProgress,
  type AttendantStep,
} from "../../lib/attendant";
import { DEFAULT_WEEKLY_SCHEDULE } from "@mimt/shared";
import { IVR_DIGITS } from "../../lib/ivr";
import { useAsync } from "../../lib/useAsync";
import { IVR_OPTION_TARGET_TYPES, TargetPicker, targetContext, useBusiness, useDescribeTarget, useDirectory, useIssueText, VALIDATION_KEY } from "./shared";

const STEP_KEY: Record<AttendantStep, TKey> = {
  hours: "biz.att.step.hours",
  menu: "biz.att.step.menu",
  greetings: "biz.att.step.greetings",
  review: "biz.att.step.review",
};
const DAY_KEY: Record<Weekday, TKey> = { mon: "day.mon", tue: "day.tue", wed: "day.wed", thu: "day.thu", fri: "day.fri", sat: "day.sat", sun: "day.sun" };
const CLOSED_TYPES = ["voicemail", "ai_receptionist", "external", "extension", "ring_group", "ivr"] as const;

export function Attendant() {
  const { t } = useI18n();
  const { id, canAdmin } = useBusiness();
  const dir = useDirectory(id);
  const hours = useAsync(() => api.hours(id), [id]);
  const [draft, setDraft] = useState<AttendantDraft | null>(null);
  const [step, setStep] = useState(0);
  const [showIssues, setShowIssues] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<TKey | null>(null);
  const [done, setDone] = useState<TKey | null>(null);
  const progress = useRef<AttendantProgress>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const describe = useDescribeTarget(dir.data);

  const h = hours.data?.hours ?? null;
  const openMenuId = h?.openTarget?.type === "ivr" ? h.openTarget.ivrMenuId : null;

  // The draft starts from what the business already has, once both lists are loaded.
  useEffect(() => {
    if (draft || !hours.data || !dir.data) return;
    setDraft(draftFrom(hours.data.hours, dir.data.menus, dir.data.extensions[0]?.id));
  }, [draft, hours.data, dir.data]);

  useEffect(() => {
    heading.current?.focus();
  }, [step]);

  const ctx = targetContext(dir.data, openMenuId);
  const all = draft ? validateAttendant(draft, ctx) : null;
  const key = ATTENDANT_STEPS[step]!;
  const issues = all ? all[key] : [];
  const issue = useIssueText(showIssues ? issues : []);

  if (!canAdmin) return null;
  if (hours.loading || dir.loading || !draft) return <section className="card">{hours.error || dir.error ? <ErrorNote error={hours.error ?? dir.error} onRetry={() => { hours.reload(); dir.reload(); }} /> : <Loading />}</section>;

  const set = (patch: Partial<AttendantDraft>) => {
    setDraft({ ...draft, ...patch });
    setDone(null);
  };
  const setOption = (i: number, patch: Partial<IvrOption>) => set({ options: draft.options.map((o, j) => (j === i ? { ...o, ...patch } : o)) });
  const addOption = () => {
    const used = new Set(draft.options.map((o) => o.digit));
    const digit = IVR_DIGITS.find((d) => !used.has(d)) ?? "1";
    const first: RouteTarget = dir.data?.extensions[0] ? { type: "extension", extensionId: dir.data.extensions[0].id } : { type: "voicemail" };
    set({ options: [...draft.options, { digit, target: first }] });
  };

  const next = () => {
    setShowIssues(true);
    if (issues.length) return;
    setShowIssues(false);
    setStep((s) => Math.min(s + 1, ATTENDANT_STEPS.length - 1));
  };
  const back = () => {
    setShowIssues(false);
    setStep((s) => Math.max(0, s - 1));
  };

  const save = async () => {
    // Every step must be valid before anything is written.
    const bad = all && ATTENDANT_STEPS.findIndex((k) => all[k].length > 0);
    if (bad !== null && bad !== undefined && bad >= 0) {
      setStep(bad);
      setShowIssues(true);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await saveAttendant(api, id, draft, openMenuId, progress.current);
      setDone("biz.att.saved");
      hours.reload();
      dir.reload();
    } catch (err) {
      setError(toErrorKey(err));
    } finally {
      setBusy(false);
    }
  };

  const reset = async () => {
    if (!window.confirm(t("biz.att.resetConfirm"))) return;
    setBusy(true);
    setError(null);
    try {
      await api.putHours(id, resetHoursRequest(dir.data?.extensions[0]?.id));
      progress.current = {};
      setDraft(null);
      setStep(0);
      hours.reload();
      setDone("biz.att.resetDone");
    } catch (err) {
      setError(toErrorKey(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="card wiz-card" aria-labelledby="att-h">
      <div className="card__head">
        <h2 id="att-h" className="card__title">
          {t("biz.att.title")}
        </h2>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => void reset()} disabled={busy}>
          {t("biz.att.reset")}
        </button>
      </div>
      <p className="muted small">{t("biz.att.intro")}</p>
      <p className="muted small">{t("biz.att.resetHint")}</p>
      <ol className="checkout-steps wiz-steps" aria-label={t("biz.att.steps")}>
        {ATTENDANT_STEPS.map((k, i) => (
          <li key={k} className={i < step ? "is-done" : i === step ? "is-now" : ""} aria-current={i === step ? "step" : undefined}>
            <span className="checkout-steps__dot" aria-hidden="true">
              {i < step ? "✓" : i + 1}
            </span>
            <span className="checkout-steps__label">{t(STEP_KEY[k])}</span>
          </li>
        ))}
      </ol>
      <div className="wiz-panel" key={step}>
        <p className="wiz-count">{t("biz.att.stepOf", { n: step + 1, total: ATTENDANT_STEPS.length })}</p>
        <h3 className="wiz-sub" tabIndex={-1} ref={heading}>
          {t(STEP_KEY[key])}
        </h3>

        {key === "hours" ? (
          <>
            <fieldset className="choice-grid choice-grid--2">
              <legend className="sr-only">{t("biz.att.step.hours")}</legend>
              <label className={`choice${draft.mode === "always" ? " is-on" : ""}`}>
                <input type="radio" name="att-mode" checked={draft.mode === "always"} onChange={() => set({ mode: "always", weekly: alwaysOpenWeekly() })} />
                <span className="choice__name">{t("biz.att.hours.always")}</span>
                <span className="choice__hint">{t("biz.att.hours.alwaysHint")}</span>
              </label>
              <label className={`choice${draft.mode === "weekly" ? " is-on" : ""}`}>
                <input type="radio" name="att-mode" checked={draft.mode === "weekly"} onChange={() => set({ mode: "weekly", weekly: DEFAULT_WEEKLY_SCHEDULE })} />
                <span className="choice__name">{t("biz.att.hours.weekly")}</span>
                <span className="choice__hint">{t("biz.att.hours.weeklyHint")}</span>
              </label>
            </fieldset>
            {draft.mode === "weekly" ? (
              <>
                <ul className="stack">
                  {WEEKDAYS.map((d) => {
                    const r = draft.weekly[d]?.[0] ?? null;
                    return (
                      <li key={d} className="row row--wrap">
                        <label className="check">
                          <input
                            type="checkbox"
                            checked={Boolean(r)}
                            onChange={(e) => set({ weekly: { ...draft.weekly, [d]: e.target.checked ? [{ open: "09:00", close: "17:00" }] : [] } })}
                          />
                          <span>{t(DAY_KEY[d])}</span>
                        </label>
                        {r ? (
                          <>
                            <input aria-label={`${t(DAY_KEY[d])} — début`} type="time" className="input" value={r.open} onChange={(e) => set({ weekly: { ...draft.weekly, [d]: [{ ...r, open: e.target.value }] } })} />
                            <input aria-label={`${t(DAY_KEY[d])} — fin`} type="time" className="input" value={r.close} onChange={(e) => set({ weekly: { ...draft.weekly, [d]: [{ ...r, close: e.target.value }] } })} />
                          </>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
                {showIssues && issues.some((i) => i.field.startsWith("weekly")) ? (
                  <p className="field__error" role="alert">
                    {t(VALIDATION_KEY[issues.find((i) => i.field.startsWith("weekly"))!.code])}
                  </p>
                ) : null}
                <label className="switch-row">
                  <span className="switch-row__label">{t("biz.hours.quebecHolidays")}</span>
                  <input type="checkbox" role="switch" className="switch" checked={draft.quebecHolidays} onChange={(e) => set({ quebecHolidays: e.target.checked })} />
                </label>
                <TargetPicker id="att-closed" label={t("biz.att.hours.closed")} types={CLOSED_TYPES} value={draft.closedTarget} onChange={(v) => v && set({ closedTarget: v })} dir={dir.data} error={issue("closedTarget")} />
                <TargetPicker id="att-holiday" label={t("biz.att.hours.holiday")} types={CLOSED_TYPES} value={draft.holidayTarget} onChange={(v) => set({ holidayTarget: v })} dir={dir.data} allowNone error={issue("holidayTarget")} />
              </>
            ) : (
              <TargetPicker id="att-closed" label={t("biz.att.hours.closed")} types={CLOSED_TYPES} value={draft.closedTarget} onChange={(v) => v && set({ closedTarget: v })} dir={dir.data} error={issue("closedTarget")} />
            )}
          </>
        ) : null}

        {key === "menu" ? (
          <>
            <p className="muted small">{t("biz.att.menu.lead")}</p>
            <Field id="att-name" label={t("biz.att.menu.name")} error={issue("name")}>
              <input id="att-name" className="input" value={draft.menuName} onChange={(e) => set({ menuName: e.target.value })} />
            </Field>
            {issue("options") ? <p className="field__error" role="alert">{issue("options")}</p> : null}
            {draft.options.map((o, i) => (
              <div key={i} className="ivr-option">
                <Field id={`att-digit-${i}`} label={t("biz.ivr.digit")} error={issue(`options.${i}.digit`)}>
                  <select id={`att-digit-${i}`} className="input input--narrow" value={o.digit} onChange={(e) => setOption(i, { digit: e.target.value })}>
                    {IVR_DIGITS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </Field>
                <TargetPicker id={`att-target-${i}`} label={t("biz.ivr.goesTo")} types={IVR_OPTION_TARGET_TYPES} value={o.target} onChange={(target) => target && setOption(i, { target })} dir={dir.data} error={issue(`options.${i}.target`)} />
                <button type="button" className="icon-btn" onClick={() => set({ options: draft.options.filter((_, j) => j !== i) })} aria-label={t("biz.ivr.removeOption", { digit: o.digit })}>
                  <Icon name="trash" />
                </button>
              </div>
            ))}
            <button type="button" className="btn btn--ghost btn--sm" onClick={addOption} disabled={draft.options.length >= IVR_DIGITS.length}>
              <Icon name="plus" size={16} /> {t("biz.ivr.addOption")}
            </button>
          </>
        ) : null}

        {key === "greetings" ? (
          <>
            <p className="muted small">{t("biz.att.greet.lead")}</p>
            <div className="form-grid">
              <Field id="att-fr" label={t("biz.ivr.greetingFr")} error={issue("greeting.fr")}>
                <textarea id="att-fr" className="input" rows={4} lang="fr-CA" value={draft.greeting.fr} onChange={(e) => set({ greeting: { ...draft.greeting, fr: e.target.value } })} />
              </Field>
              <Field id="att-en" label={t("biz.ivr.greetingEn")} hint={t("biz.ivr.greetingEnHint")}>
                <textarea id="att-en" className="input" rows={4} lang="en-CA" value={draft.greeting.en} onChange={(e) => set({ greeting: { ...draft.greeting, en: e.target.value } })} />
              </Field>
            </div>
          </>
        ) : null}

        {key === "review" ? (
          <>
            <h4>{t("biz.att.review.title")}</h4>
            <dl className="kv">
              <dt>{t("biz.att.review.hours")}</dt>
              <dd>
                {draft.mode === "always"
                  ? t("biz.att.hours.always")
                  : `${t("biz.att.hours.weekly")} · ${t("biz.att.hours.closed")} : ${describe(draft.closedTarget)} · ${t("biz.hours.holidayTarget")} : ${describe(draft.holidayTarget ?? draft.closedTarget)}`}
              </dd>
              <dt>{t("biz.att.review.menu", { name: draft.menuName })}</dt>
              <dd>
                <ul className="keys">
                  {draft.options.map((o) => (
                    <li key={o.digit}>
                      <span className="keys__digit">{o.digit}</span> {describe(o.target)}
                    </li>
                  ))}
                </ul>
              </dd>
              <dt>{t("biz.att.review.greeting")}</dt>
              <dd lang="fr-CA">« {draft.greeting.fr} »</dd>
            </dl>
            <p className="note note--info">{t("biz.att.review.e911")}</p>
          </>
        ) : null}

        <ErrorNote error={error} />
        {done ? <p className="note note--ok" role="status">{t(done)}</p> : null}
        <div className="wiz-actions">
          {step > 0 ? (
            <button type="button" className="btn btn--ghost" onClick={back} disabled={busy}>
              {t("biz.att.back")}
            </button>
          ) : (
            <Link className="btn btn--ghost" to="../accueil">
              {t("common.cancel")}
            </Link>
          )}
          {step < ATTENDANT_STEPS.length - 1 ? (
            <button type="button" className="btn btn--primary btn--lg" onClick={next}>
              {t("biz.att.next")}
            </button>
          ) : (
            <button type="button" className="btn btn--primary btn--lg" onClick={() => void save()} disabled={busy}>
              {busy ? t("biz.att.saving") : t("biz.att.save")}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
