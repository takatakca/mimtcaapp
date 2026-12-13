import { formatNanp, isCanadianAreaCode, NUMBER_SEARCH_CACHE_SECONDS } from "@mimt/shared";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { api } from "../api/client";
import { toErrorKey } from "../api/errors";
import { useI18n } from "../i18n/I18nProvider";
import type { TKey } from "../i18n/core";
import { exactNumbers, supportedCodes } from "../lib/numberArea";
import { Icon } from "./Icon";
import { ErrorNote } from "./ui";
import "./NumberLookup.css";

type Lookup =
  | { phase: "idle" | "loading" }
  | { phase: "failed"; error: TKey }
  | { phase: "ready"; code: string; numbers: string[]; expires: number };

/** No holds, claims or payments. The signed-in search shares the same read-only inventory across roles. */
export function NumberLookup({ access }: { access: "public" | "account" }) {
  const { t, lang } = useI18n();
  const uid = useId();
  const [code, setCode] = useState("");
  const [blurred, setBlurred] = useState(false);
  const [result, setResult] = useState<Lookup>({ phase: "idle" });
  const [copy, setCopy] = useState<TKey | null>(null);
  const sequence = useRef(0);
  const valid = Boolean(isCanadianAreaCode(code));
  const invalid = !!code && !valid && (blurred || code.length >= 3 || !/^[2-9]\d*$/.test(code));
  const busy = result.phase === "loading";

  function edit(value: string) {
    ++sequence.current;
    setCode(value);
    setBlurred(false);
    setCopy(null);
    setResult({ phase: "idle" });
  }

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid || busy) return;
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
      if (sequence.current === request) setResult({ phase: "failed", error: toErrorKey(err) });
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
              className="input" type="text" id={uid} list={uid + "-codes"} value={code}
              inputMode="numeric" autoComplete="off" pattern="[2-9][0-9]{2}" required
              aria-invalid={invalid} aria-describedby={uid + "-help"}
              onChange={(event) => edit(event.currentTarget.value)} onBlur={() => setBlurred(true)}
            />
            <datalist id={uid + "-codes"}>
              {supportedCodes.map((item) => <option key={item} value={item} />)}
            </datalist>
            <button type="submit" className="btn btn--primary" disabled={!valid || busy}>{t("account.lookup.search")}</button>
          </div>
          <p id={uid + "-help"} aria-live="polite" className={invalid ? "field__error" : "field__hint"}>
            {t(invalid ? "account.lookup.invalid" : "account.lookup.hint")}
          </p>
        </div>
      </form>
      <ErrorNote error={result.phase === "failed" ? result.error : null} />
      <div role="status" className="small">
        {busy ? t("common.loading") : result.phase === "ready" && result.code === code ? (
          result.numbers.length ? t("account.lookup.results", { code, count: result.numbers.length }) : t("account.lookup.empty", { code })
        ) : null}
      </div>
      {result.phase === "ready" && result.code === code && result.numbers.length > 0 ? (
        <>
          <p className="muted small">{t("account.lookup.note")}</p>
          <p className="small" role="status">{copy && t(copy)}</p>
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
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
    </section>
  );
}
