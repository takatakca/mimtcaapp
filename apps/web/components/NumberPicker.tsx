"use client";

import { useEffect, useRef, useState } from "react";
import { formatNanp, isCanadianAreaCode, NUMBER_HOLD_MINUTES, PLANS, searchExactPublicNumbers, type NumberHoldResponse, type PaidPlanCode } from "@mimt/shared";
import { API_URL, APP_URL, type Lang } from "@/lib/site";
import { trackNumberHeld } from "@/lib/tags";
import { memorable } from "@/lib/place";
import { areaCodeSuggestions, exactNumbers, readPublicNumbers, requestedPlan } from "@/lib/number-picker";
import { price } from "@/lib/plans-view";
import { readAffiliateTouch } from "@/lib/affiliate-link";

/** Affiliate code and click time kept by SiteEffects (lib/affiliate-link.ts), for POST /v1/public/numbers/holds. */
function affiliateHoldFields(): { affiliateCode?: string; affiliateTouchedAt?: string } {
  const touch = readAffiliateTouch(() => window.localStorage);
  return touch ? { affiliateCode: touch.code, affiliateTouchedAt: touch.touchedAt } : {};
}

// Only the creation endpoint returns the token the app needs to resume this exact hold.
function validHold(body: unknown, requested: string): body is NumberHoldResponse {
  if (!body || typeof body !== "object") return false;
  const h = body as Partial<NumberHoldResponse>;
  return h.status === "held" && h.e164 === requested
    && typeof h.id === "string" && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(h.id)
    && typeof h.token === "string" && /^[\w-]{32}$/.test(h.token)
    && typeof h.expiresAt === "string" && Date.parse(h.expiresAt) > Date.now();
}

type State =
  | { kind: "idle" }
  | { kind: "searching" }
  | { kind: "results"; code: string; numbers: string[] }
  | { kind: "invalid" }
  | { kind: "error"; message: string };

export type BusinessType = "restaurant" | "retail" | "professional" | "health" | "other";
export const BUSINESS_TYPES: { value: BusinessType; fr: string; en: string }[] = [
  { value: "restaurant", fr: "Restaurant", en: "Restaurant" },
  { value: "retail", fr: "Commerce", en: "Retail store" },
  { value: "professional", fr: "Services professionnels", en: "Professional services" },
  { value: "health", fr: "Santé / clinique", en: "Health / clinic" },
  { value: "other", fr: "Autre", en: "Other" },
];

/**
 * Where the app picks the hold up (apps/webphone /numero). The token travels in the fragment: never in server logs.
 * For the business plan, the business name and type typed here prefill the app's setup wizard (/affaires/nouvelle).
 */
export function appHandoffUrl(
  hold: Pick<NumberHoldResponse, "id" | "token">,
  plan: PaidPlanCode,
  business?: { name: string; type: BusinessType },
): string {
  const base = `${APP_URL}/numero#hold=${encodeURIComponent(hold.id)}&t=${encodeURIComponent(hold.token ?? "")}&plan=${plan}`;
  const name = business?.name.trim().slice(0, 120);
  return PLANS[plan].perLine && name ? `${base}&biz=${encodeURIComponent(name)}&type=${business!.type}` : base;
}

function errorText(code: string | undefined, fr: boolean): string {
  switch (code) {
    case "invalid_request":
    case "unknown_place":
      return fr ? "Vérifiez les trois chiffres de l’indicatif canadien." : "Check the three digits of your Canadian area code.";
    case "rate_limited":
      return fr ? "Trop de recherches d'un coup. Réessayez dans une minute." : "Too many searches at once. Try again in a minute.";
    case "not_configured":
      return fr ? "La recherche de numéros n'est pas encore ouverte. Revenez bientôt." : "Number search is not open yet. Check back soon.";
    case "number_held":
    case "number_unavailable":
      return fr ? "Ce numéro vient d'être pris. Choisissez-en un autre." : "That number was just taken. Pick another one.";
    default:
      return fr ? "Le service ne répond pas. Réessayez dans un instant." : "The service is not answering. Try again in a moment.";
  }
}

/**
 * Live number picker: type a Canadian area code, see real numbers from the carrier, pick one and it is held
 * for NUMBER_HOLD_MINUTES (real holdring). Then sign up and pay in the app. Nothing here is invented: the count
 * is what the search returned, the timer is the server's expiry.
 */
export function NumberPicker({ lang, plan: base = "lock", id = "numero" }: { lang: Lang; plan?: "lock" | "business"; id?: string }) {
  const fr = lang === "fr";
  // Static export. Read the explicit card choice after hydration, without storing it across visits.
  const [selected, setSelected] = useState<PaidPlanCode | null>(null);
  useEffect(() => setSelected(requestedPlan(window.location.search, base)), [base]);
  const plan = selected ?? base;
  const product = PLANS[plan];
  const { amount, unit } = price(product, lang);
  const planLabel = `${product.name[lang]} · ${amount}${unit}`;
  const [q, setQ] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const [hold, setHold] = useState<NumberHoldResponse | null>(null);
  const [choosing, setChoosing] = useState(false);
  const [left, setLeft] = useState(0);
  const [busy, setBusy] = useState<string | null>(null);
  const [bizName, setBizName] = useState("");
  const [bizType, setBizType] = useState<BusinessType>("restaurant");
  const seq = useRef(0);
  const queued = useRef<number | undefined>(undefined);
  const active = useRef<AbortController | null>(null);
  const autoSearch = useRef<{ code: string; at: number } | null>(null);
  const reserving = useRef<AbortController | null>(null);

  function cancelSearch() {
    ++seq.current;
    autoSearch.current = null;
    window.clearTimeout(queued.current);
    active.current?.abort();
    active.current = null;
  }

  useEffect(() => () => {
    cancelSearch();
    reserving.current?.abort();
  }, []);

  async function search(query: string, automatic = false) {
    if (reserving.current) return;
    // Enter may follow the debounce even after a quick reply. Don't spend a second search on it.
    const last = autoSearch.current;
    if (last?.code === query && (active.current || Date.now() - last.at < 1000)) return;
    cancelSearch();
    if (!isCanadianAreaCode(query)) return setState({ kind: "invalid" });
    if (automatic) autoSearch.current = { code: query, at: Date.now() };
    const mine = seq.current;
    const controller = new AbortController();
    active.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    setState({ kind: "searching" });
    try {
      const body = await searchExactPublicNumbers(
        query,
        (params) => readPublicNumbers(API_URL, params, controller.signal),
        controller.signal,
      );
      if (mine !== seq.current) return;
      const numbers = exactNumbers(body, query);
      setState(numbers ? { kind: "results", code: query, numbers } : { kind: "error", message: errorText(undefined, fr) });
    } catch (error) {
      const code = error && typeof error === "object" && "code" in error && typeof error.code === "string" ? error.code : undefined;
      if (mine === seq.current) setState({ kind: "error", message: errorText(code, fr) });
    } finally {
      window.clearTimeout(timeout);
      if (mine === seq.current) active.current = null;
    }
  }

  // Only typing schedules a search. A chip or Enter runs once and cancels a pending timer.
  function onQueryChange(value: string) {
    cancelSearch();
    // Reject a whole pasted number or a mixed string instead of searching its first three digits.
    if (!/^[0-9]{0,3}$/.test(value)) {
      setQ("");
      return setState({ kind: "invalid" });
    }
    setQ(value);
    setState({ kind: "idle" });
    if (value.length < 3) return;
    if (!isCanadianAreaCode(value)) return setState({ kind: "invalid" });
    queued.current = window.setTimeout(() => void search(value, true), 350);
  }

  // Real holdring to the server's expiry.
  useEffect(() => {
    if (!hold) return;
    const tick = () => setLeft(Math.max(0, Math.round((Date.parse(hold.expiresAt) - Date.now()) / 1000)));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [hold]);

  async function pick(e164: string) {
    if (reserving.current || state.kind !== "results" || state.code !== q || !state.numbers.includes(e164)) return;
    cancelSearch();
    const controller = new AbortController();
    reserving.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    setBusy(e164);
    try {
      const res = await fetch(`${API_URL}/v1/public/numbers/holds`, {
        method: "POST",
        signal: controller.signal,
        redirect: "error",
        headers: { "content-type": "application/json" },
        // Affiliate link the visitor arrived with: kept with the hold, the API decides at checkout.
        body: JSON.stringify({ e164, ...affiliateHoldFields() }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setState({ kind: "error", message: errorText(body?.error, fr) });
        return;
      }
      if (res.status !== 201 || !validHold(body, e164)) throw new Error("Unconfirmed number hold");
      setLeft(Math.ceil((Date.parse(body.expiresAt) - Date.now()) / 1000));
      setHold(body);
      setChoosing(false);
      trackNumberHeld();
    } catch {
      setState({ kind: "error", message: fr
        ? "Réservation non confirmée. Relancez la recherche pour vérifier les numéros disponibles."
        : "Hold not confirmed. Search again to check which numbers are available." });
    } finally {
      window.clearTimeout(timeout);
      reserving.current = null;
      setBusy(null);
    }
  }

  function chooseAnother() {
    cancelSearch();
    setQ("");
    setState({ kind: "idle" });
    setChoosing(true);
  }

  // Revalidate before offering the original handoff. A replacement response may have
  // been lost, or the old reservation may have expired while the visitor was browsing.
  async function resume() {
    if (reserving.current || !hold?.token || left <= 0) return;
    cancelSearch();
    const controller = new AbortController();
    reserving.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    setBusy("resume");
    setState({ kind: "idle" });
    try {
      const res = await fetch(`${API_URL}/v1/public/numbers/holds/${hold.id}`, {
        headers: { "x-hold-token": hold.token },
        signal: controller.signal,
        redirect: "error",
        cache: "no-store",
      });
      const body = await res.json().catch(() => null);
      if ((res.status === 404 && body?.error === "hold_not_found") ||
          (res.status === 200 && body?.id === hold.id && body.e164 === hold.e164 &&
           ["expired", "released", "converted", "failed", "checkout"].includes(body.status))) {
        setHold(null);
        setChoosing(false);
        setState({ kind: "error", message: fr ? "La réservation précédente n’est plus disponible." : "The previous hold is no longer available." });
        return;
      }
      if (res.status !== 200 || body?.id !== hold.id || body.e164 !== hold.e164 ||
          body.status !== "held" || body.expiresAt !== hold.expiresAt || Date.parse(hold.expiresAt) <= Date.now()) {
        throw new Error("Unconfirmed hold");
      }
      setLeft(Math.ceil((Date.parse(hold.expiresAt) - Date.now()) / 1000));
      setChoosing(false);
    } catch {
      setState({ kind: "error", message: fr ? "Impossible de confirmer votre réservation. Réessayez." : "Could not verify your hold. Try again." });
    } finally {
      window.clearTimeout(timeout);
      reserving.current = null;
      setBusy(null);
    }
  }

  function release() {
    if (hold?.token) {
      void fetch(`${API_URL}/v1/public/numbers/holds/${hold.id}`, { method: "DELETE", headers: { "x-hold-token": hold.token } }).catch(() => {});
    }
    setHold(null);
    setQ("");
    setState({ kind: "idle" });
  }

  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, "0");

  if (hold && !choosing) {
    const expired = left <= 0;
    return (
      <div className="picker picker--held" id={id} aria-live="polite">
        {expired ? (
          <>
            <p className="picker__title">{fr ? "La réservation a expiré." : "The hold has expired."}</p>
            <button type="button" className="btn btn--outline-light" onClick={() => setHold(null)}>
              {fr ? "Choisir un numéro" : "Pick a number"}
            </button>
          </>
        ) : (
          <>
            <ol className="picker__steps" aria-label={fr ? "Étapes" : "Steps"}>
              <li className="is-done">{fr ? "Réservé" : "Held"}</li>
              <li>{fr ? "Compte" : "Account"}</li>
              <li>9-1-1</li>
              <li>{fr ? "Paiement" : "Payment"}</li>
            </ol>
            <div className="picker__heldcard">
              <div>
                <p className="picker__eyebrow">{fr ? "Réservé pour vous" : "Held for you"}</p>
                <p className="picker__number">{formatNanp(hold.e164, lang)}</p>
              </div>
              <div
                className="holdring"
                style={{ "--left": String(left / (NUMBER_HOLD_MINUTES * 60)) } as React.CSSProperties}
                role="timer"
                aria-label={fr ? `Réservé encore ${mm} minutes ${ss} secondes` : `Held for ${mm} more minutes ${ss} seconds`}
              >
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle className="holdring__track" cx="22" cy="22" r="19" />
                  <circle className="holdring__bar" cx="22" cy="22" r="19" pathLength="100" />
                </svg>
                <time dateTime={`PT${mm}M${ss}S`}>
                  {mm}:{ss}
                </time>
              </div>
            </div>
            <p className="picker__timer">
              {fr ? "Personne d'autre chez MIMT ne peut le prendre pendant ce temps." : "No one else at MIMT can take it in the meantime."}
            </p>
            <ul className="picker__includes">
              <li>
                <strong>{planLabel}</strong>{" "}
                {fr ? "avant taxes, sans contrat" : "before tax, no contract"}
              </li>
              <li>{fr ? "Consultez l’état de l’activation dans votre compte" : "Check your account for activation status"}</li>
              <li>{fr ? "Annulable en tout temps depuis votre compte" : "Cancel any time from your account"}</li>
            </ul>
            {product.perLine ? (
              <div className="picker__biz">
                <label htmlFor={`${id}-biz`}>{fr ? "Nom de votre entreprise (facultatif)" : "Your business name (optional)"}</label>
                <input
                  id={`${id}-biz`}
                  className="picker__input"
                  maxLength={120}
                  autoComplete="organization"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                />
                <label htmlFor={`${id}-type`}>{fr ? "Type d'entreprise" : "Type of business"}</label>
                <select id={`${id}-type`} className="picker__input" value={bizType} onChange={(e) => setBizType(e.target.value as BusinessType)}>
                  {BUSINESS_TYPES.map((b) => (
                    <option key={b.value} value={b.value}>
                      {fr ? b.fr : b.en}
                    </option>
                  ))}
                </select>
                <p className="picker__bizhint">
                  {fr ? "Votre accueil bilingue et vos heures seront prêts à confirmer dans l'app." : "Your bilingual greeting and hours will be ready to confirm in the app."}
                </p>
              </div>
            ) : null}
            <a className="btn btn--primary btn--lg btn--block picker__go" href={appHandoffUrl(hold, plan, { name: bizName, type: bizType })}>
              {fr ? "Créer mon compte" : "Create my account"}
              <span aria-hidden="true"> →</span>
            </a>
            <button type="button" className="link-button picker__change" onClick={chooseAnother}>
              {fr ? "Choisir un autre numéro" : "Pick another number"}
            </button>
            <button type="button" className="link-button picker__release" onClick={release}>
              {fr ? "Libérer ce numéro" : "Release this number"}
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="picker" id={id} aria-busy={busy !== null}>
      {selected ? (
        <p className="picker__eyebrow" role="status">
          {planLabel} {fr ? "avant taxes" : "before tax"}
        </p>
      ) : null}
      {hold && choosing ? (
        left > 0 ? (
          <div className="picker__timer">
            <p>{fr ? "Un nouveau choix confirmé remplacera le précédent." : "A confirmed new choice will replace your previous one."}</p>
            <button type="button" className="btn btn--outline-light" disabled={busy !== null} onClick={() => void resume()}>
              {busy === "resume" ? (fr ? "Vérification…" : "Checking…") :
                (fr ? "Revenir au " : "Return to ") + formatNanp(hold.e164, lang)}
            </button>
          </div>
        ) : <p className="picker__timer">{fr ? "La réservation précédente a expiré." : "The previous hold has expired."}</p>
      ) : null}
      <form
        className="picker__form"
        role="search"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void search(q);
        }}
      >
        <label className="picker__label" htmlFor={`${id}-q`}>
          {fr ? "Indicatif régional canadien" : "Canadian area code"}
        </label>
        <div className="picker__row">
          <input
            id={`${id}-q`}
            className="picker__input"
            inputMode="numeric"
            enterKeyHint="search"
            pattern="[0-9]{3}"
            required
            aria-invalid={state.kind === "invalid"}
            aria-describedby={state.kind === "invalid" ? `${id}-error` : undefined}
            disabled={busy !== null}
            autoComplete="off"
            placeholder={fr ? "3 chiffres, par exemple 514" : "3 digits, for example 514"}
            value={q}
            onChange={(e) => onQueryChange(e.target.value)}
          />
          <button className="btn btn--primary" type="submit" disabled={busy !== null}>
            {fr ? "Chercher" : "Search"}
          </button>
        </div>
      </form>
      <ul className="picker__chips" aria-label={fr ? "Indicatifs suggérés" : "Suggested area codes"}>
        {areaCodeSuggestions(q).map((c) => (
          <li key={c}>
            <button
              type="button"
              className="chip"
              aria-pressed={q === c}
              disabled={busy !== null}
              onClick={() => {
                setQ(c);
                void search(c);
              }}
            >
              {c}
            </button>
          </li>
        ))}
      </ul>

      <div className="picker__results" aria-live="polite">
        {state.kind === "invalid" ? (
          <p id={`${id}-error`} className="picker__status picker__status--error">
            {fr ? "Entrez un indicatif canadien de trois chiffres, par exemple 514." : "Enter a three-digit Canadian area code, for example 514."}
          </p>
        ) : null}
        {state.kind === "searching" ? <p className="picker__status">{fr ? `Recherche pour le ${q}…` : `Searching area code ${q}…`}</p> : null}
        {state.kind === "error" ? <p className="picker__status picker__status--error">{state.message}</p> : null}
        {state.kind === "results" ? (
          state.numbers.length ? (
            <>
              <p className="picker__status">
                {fr
                  ? `Indicatif ${state.code} · ${state.numbers.length === 1 ? "1 numéro disponible" : state.numbers.length + " numéros disponibles"}`
                  : `Area code ${state.code} · ${state.numbers.length === 1 ? "1 number available" : state.numbers.length + " numbers available"}`}
              </p>
              <ul className="picker__list">
                {state.numbers.map((number, i) => (
                  <li key={number} style={{ "--i": String(i) } as React.CSSProperties}>
                    <button type="button" className="picker__item" disabled={busy !== null} onClick={() => void pick(number)}>
                      <span className="picker__digits">{formatNanp(number, lang)}</span>
                      <span className="picker__badge">
                        {memorable(number, fr) ? <span className="picker__lucky">✦ {memorable(number, fr)}</span> : null}
                      </span>
                      <span className="picker__take">{busy === number ? "…" : fr ? "Réserver" : "Hold"}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="picker__fine">
                {fr
                  ? `Un clic réserve le numéro pendant ${NUMBER_HOLD_MINUTES} minutes. Vérifiez le prix du forfait et les conditions d’activation dans l’app.`
                  : `One click holds the number for ${NUMBER_HOLD_MINUTES} minutes. Check plan pricing and activation terms in the app.`}
              </p>
            </>
          ) : (
            <p className="picker__status">
              {fr ? `Aucun numéro disponible pour le ${state.code} en ce moment. Vous pouvez essayer un autre indicatif.`
                : `No numbers available in ${state.code} right now. You can try another area code.`}
            </p>
          )
        ) : null}
      </div>
      <noscript>
        <p className="picker__status">
          {fr ? "Activez JavaScript pour chercher un numéro, ou " : "Turn on JavaScript to search, or "}
          <a href={`${APP_URL}/numero`}>{fr ? "choisissez-le dans l'app" : "pick it in the app"}</a>.
        </p>
      </noscript>
    </div>
  );
}
