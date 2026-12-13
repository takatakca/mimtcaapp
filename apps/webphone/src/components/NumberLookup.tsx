import { formatNanp, isCanadianAreaCode, NUMBER_SEARCH_CACHE_SECONDS, type MeResponse } from "@mimt/shared";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { api } from "../api/client";
import {
  assignmentIssue, assignmentRefusal, checkSelection, inventoryError, sameAssignmentAccount,
  unresolvedLines, withDeadline, type AssignmentAccount, type LineCheck,
} from "../lib/numberAssignment";
import { NumberReview } from "./NumberReview";
import { useI18n } from "../i18n/I18nProvider";
import type { TKey } from "../i18n/core";
import { exactNumbers, supportedCodes } from "../lib/numberArea";
import { Icon } from "./Icon";
import { ErrorNote } from "./ui";
import "./NumberLookup.css";

type Lookup =
  | { phase: "idle" | "loading" }
  | { phase: "failed"; error: TKey }
  | { phase: "ready"; code: string; numbers: string[]; expires: number; selection?: { value: string; me: MeResponse } }
  | { phase: "checking" | "ordering" | "verifying" | "unknown" | "checked"; line: LineCheck };

type Props =
  | { access: "public"; assignment?: never }
  | { access: "account"; assignment?: AssignmentAccount };

/** Public, hold and business lookups remain read-only. Only /compte opts into first-line assignment. */
export function NumberLookup({ access, assignment }: Props) {
  const account = access === "account" ? assignment : undefined;
  const accountId = account?.me.account.id;
  const { t, lang } = useI18n();
  const uid = useId();
  const [code, setCode] = useState("");
  const [blurred, setBlurred] = useState(false);
  const [result, setResult] = useState<Lookup>(() => {
    const line = accountId && unresolvedLines.get(accountId);
    return line ? { phase: "unknown", line } : { phase: "idle" };
  });
  const [copy, setCopy] = useState<TKey | null>(null);
  const sequence = useRef(0);
  const guard = useRef(false);
  const currentAccount = useRef(account);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { currentAccount.current = account; }, [account]);
  useEffect(() => () => { ++sequence.current; }, []);
  const valid = Boolean(isCanadianAreaCode(code));
  const invalid = !!code && !valid && (blurred || code.length >= 3 || !/^[2-9]\d*$/.test(code));
  const busy = result.phase === "loading";

  const issue = account ? assignmentIssue(account.me) : null;
  const verified = result.phase === "checked" && account?.me.numbers.some((n) =>
    n.id && n.state === "active" && n.e164 === result.line.number && (!result.line.id || result.line.id === n.id),
  );
  const gate = result.phase === "failed" ? result.error : result.phase === "ready" && result.numbers.length ? issue : null;
  const needs911 = gate === "account.claim.address" || gate === "account.claim.notice";
  const pending = result.phase === "checking" || result.phase === "ordering" || result.phase === "verifying";
  const uncertain = result.phase === "unknown" || (result.phase === "checked" && !verified);
  const blocked = pending || uncertain;
  useEffect(() => {
    if (verified && accountId) unresolvedLines.delete(accountId);
  }, [verified, accountId]);

  function edit(value: string) {
    if (blocked || guard.current) return;
    ++sequence.current;
    setCode(value);
    setBlurred(false);
    setCopy(null);
    setResult({ phase: "idle" });
  }

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid || busy || blocked || guard.current) return;
    const request = ++sequence.current;
    const expires = Date.now() + NUMBER_SEARCH_CACHE_SECONDS * 1000;
    setCopy(null);
    setResult({ phase: "loading" });
    try {
      const response = await api.numberAvailability(code, access);
      if (sequence.current !== request) return;
      const numbers = exactNumbers(code, response);
      if (!numbers) setResult({ phase: "failed", error: "account.lookup.mismatch" });
      else if (Date.now() >= expires) setResult({ phase: "failed", error: "account.lookup.expired" });
      else setResult({ phase: "ready", code, numbers, expires });
    } catch (err) {
      if (sequence.current === request) setResult({ phase: "failed", error: inventoryError(err) });
    }
  }

  useEffect(() => {
    if (result.phase !== "ready") return;
    const expire = () => {
      if (Date.now() >= result.expires) {
        setResult((current) => current === result ? { phase: "failed", error: "account.lookup.expired" } : current);
      }
    };
    // Background tabs can suspend timers. Recheck on return without issuing another request.
    const timer = window.setTimeout(expire, Math.max(0, result.expires - Date.now()));
    document.addEventListener("visibilitychange", expire);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", expire);
    };
  }, [result]);

  async function checkAccount(line: LineCheck, request: number) {
    if (!account || request !== sequence.current) return;
    setResult({ phase: "verifying", line });
    try {
      await withDeadline(account.refreshMe(), 15_000);
      if (request === sequence.current) setResult({ phase: "checked", line });
    } catch {
      if (request === sequence.current) setResult({ phase: "unknown", line });
    }
  }

  async function confirm() {
    if (!account || !accountId || guard.current || result.phase !== "ready" || !result.selection) return;
    const { value, me } = result.selection;
    if (!valid || code !== result.code || !result.numbers.includes(value) || issue) return;
    const request = ++sequence.current;
    let line: LineCheck = { number: value };
    const fail = (error: TKey) => {
      if (request === sequence.current) setResult({ phase: "failed", error });
    };
    const previous = unresolvedLines.get(accountId);
    if (previous) return setResult({ phase: "unknown", line: previous });
    if (Date.now() >= result.expires) return fail("account.lookup.expired");
    if (!sameAssignmentAccount(me, account.me)) return fail("account.claim.changed");
    guard.current = true;
    setResult({ phase: "checking", line });
    try {
      const problem = await withDeadline(checkSelection(me, code, value), Math.min(15_000, result.expires - Date.now()));
      if (request !== sequence.current) return;
      if (Date.now() >= result.expires) return fail("account.lookup.expired");
      if (problem) return fail(problem);
      const current = currentAccount.current?.me;
      if (!current || !sameAssignmentAccount(me, current) || assignmentIssue(current)) return fail("account.claim.changed");

      // Only this explicit confirmation can dispatch a POST. Neither a timeout nor refresh may repeat it.
      const existing = unresolvedLines.get(accountId);
      if (existing) return setResult({ phase: "unknown", line: existing });
      unresolvedLines.set(accountId, line);
      setResult({ phase: "ordering", line });
      const controller = new AbortController();
      try {
        const response = await withDeadline(api.claimNumber(value, controller.signal), 30_000);
        if (!response?.id || response.e164 !== value || response.state !== "active") {
          if (request === sequence.current) setResult({ phase: "unknown", line });
          return;
        }
        line = { number: value, id: response.id };
        unresolvedLines.set(accountId, line);
      } catch (err) {
        controller.abort();
        const reason = assignmentRefusal(err);
        if (reason) {
          unresolvedLines.delete(accountId);
          return fail(reason);
        }
        if (request === sequence.current) setResult({ phase: "unknown", line });
        return;
      }
      await checkAccount(line, request);
    } catch (err) {
      fail(Date.now() >= result.expires ? "account.lookup.expired" : inventoryError(err));
    } finally {
      guard.current = false;
    }
  }

  async function copyNumber(number: string) {
    if (result.phase !== "ready" || Date.now() >= result.expires) return;
    const request = sequence.current;
    try {
      await navigator.clipboard.writeText(number);
      if (request === sequence.current) setCopy("account.lookup.copied");
    } catch {
      if (request === sequence.current) setCopy("account.lookup.copyFailed");
    }
  }

  return (
    <section className="number-lookup" aria-labelledby={uid + "-title"}>
      <h2 className="card__title" id={uid + "-title"}>{t("account.lookup.title")}</h2>
      <form onSubmit={(event) => void search(event)} noValidate>
        <div className={invalid ? "field field--error" : "field"}>
          <label htmlFor={uid}>{t("account.lookup.label")}</label>
          <div className="row row--wrap">
            <input
              className="input" ref={input} disabled={blocked} type="text" id={uid} list={uid + "-codes"} value={code}
              inputMode="numeric" autoComplete="off" pattern="[2-9][0-9]{2}" required
              aria-invalid={invalid} aria-describedby={uid + "-help"}
              onChange={(event) => edit(event.currentTarget.value)} onBlur={() => setBlurred(true)}
            />
            <datalist id={uid + "-codes"}>
              {supportedCodes.map((item) => <option key={item} value={item} />)}
            </datalist>
            <button type="submit" className="btn btn--primary" disabled={!valid || busy || blocked}>{t("account.lookup.search")}</button>
          </div>
          <p id={uid + "-help"} aria-live="polite" className={invalid ? "field__error" : "field__hint"}>
            {t(invalid ? "account.lookup.invalid" : "account.lookup.hint")}
          </p>
        </div>
      </form>
      <ErrorNote error={result.phase === "failed" ? result.error : null} />
      {result.phase === "failed" && needs911 ? <a href="#e911">{t("address.title")}</a> : null}
      <div role="status" className="small">
        {busy ? t("common.loading") : result.phase === "ready" && result.code === code ? (
          result.numbers.length ? t("account.lookup.results", { code, count: result.numbers.length }) : t("account.lookup.empty", { code })
        ) : null}
      </div>
      {"line" in result ? (
        <div className="stack">
          {pending ? <p role="status">{t(result.phase === "checking" ? "account.claim.checking"
            : result.phase === "ordering" ? "account.claim.ordering" : "account.claim.checkingLine",
          { number: formatNanp(result.line.number, lang) })}</p> : null}
          {verified ? <p role="status" className="ok-text">{t("account.claim.active", { number: formatNanp(result.line.number, lang) })}</p> : null}
          {uncertain ? (
            <>
              <p role="alert" className="note note--warn">{t("account.claim.unknown", { number: formatNanp(result.line.number, lang) })}</p>
              <button type="button" className="btn btn--ghost" onClick={() => void checkAccount(result.line, ++sequence.current)}>
                {t("account.claim.refresh")}
              </button>
            </>
          ) : null}
        </div>
      ) : null}
      {result.phase === "ready" && result.code === code && result.numbers.length > 0 ? (
        <>
          <p className="muted small">{t("account.lookup.note")}</p>
          <p className="small" role="status">{copy && t(copy)}</p>
          {issue ? (
            <p className="note note--info">
              {t(issue)} {needs911 ? <a href="#e911">{t("address.title")}</a> : null}
            </p>
          ) : null}
          {result.selection && account && !issue ? (
            <NumberReview me={result.selection.me} value={result.selection.value}
              confirm={() => void confirm()} cancel={() => {
                setResult({ ...result, selection: undefined });
                input.current?.focus();
              }} />
          ) : (
            <ul aria-label={t("account.lookup.title")}>
              {result.numbers.map((value) => {
                const number = formatNanp(value, lang);
                const label = t("account.lookup.copy", { number });
                return (
                  <li key={value}>
                    <span>{number}</span>
                    <button type="button" className="icon-btn" aria-label={label} title={label} onClick={() => void copyNumber(value)}>
                      <Icon name="copy" size={18} />
                    </button>
                    {account && !issue ? (
                      <button type="button" className="btn btn--ghost btn--sm" onClick={() => {
                        if (Date.now() >= result.expires) return setResult({ phase: "failed", error: "account.lookup.expired" });
                        setCopy(null);
                        setResult({ ...result, selection: { value, me: account.me } });
                      }}>
                        {t("account.claim.review", { number })}
                      </button>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </>
      ) : null}
    </section>
  );
}
