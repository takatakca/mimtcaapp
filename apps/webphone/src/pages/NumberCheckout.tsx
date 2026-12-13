// /numero: finish the number picked on mimt.ca (live picker). Hold → sign in → 9-1-1 address → plan → Stripe.
// The number is bought by the API when Stripe confirms the payment (services/numberProvisioning.ts).
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { formatCad, formatNanp, NANP_E164, PLANS, type PaidPlanCode } from "@mimt/shared";
import { api } from "../api/client";
import { ApiClientError, toErrorKey } from "../api/errors";
import { useSession } from "../auth/SessionProvider";
import { NumberLookup } from "../components/NumberLookup";
import { Loading, Wordmark } from "../components/ui";
import { useI18n } from "../i18n/I18nProvider";
import type { TKey } from "../i18n/core";
import { withDeadline } from "../lib/numberAssignment";
import { clearPendingHold, pendingHold, takeHoldFromHash, type PendingHold } from "../lib/numberHold";
import { useAsync } from "../lib/useAsync";
import { E911Section } from "./Account";
import { IntervalToggle, PlanPrice, intervalPrice, type BillingInterval } from "../components/IntervalToggle";
import { LanguageSwitch } from "./LanguageSwitch";

const SITE = "https://mimt.ca";

function useCountdown(expiresAt: string | undefined): number {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (!expiresAt) return;
    const tick = () => setLeft(Math.max(0, Math.round((Date.parse(expiresAt) - Date.now()) / 1000)));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [expiresAt]);
  return left;
}

export function NumberCheckout() {
  const { status, me } = useSession();
  const { locale, t } = useI18n();
  const fr = locale === "fr-CA";
  const lang = fr ? "fr" : "en";
  const navigate = useNavigate();
  const [hold] = useState<PendingHold | null>(() => takeHoldFromHash() ?? pendingHold());
  const info = useAsync(() => (
    hold ? withDeadline(api.numberHold(hold.id, hold.token), 12_000) : Promise.resolve(null)
  ), [hold?.id]);
  const left = useCountdown(info.data?.expiresAt);
  const [plan, setPlan] = useState<PaidPlanCode>(hold?.plan ?? "lock");
  const [busy, setBusy] = useState(false);
  const [refusal, setRefusal] = useState<TKey | null>(null);
  const [uncertain, setUncertain] = useState(false);
  const opening = useRef(false);
  const account = useRef(me?.account.id);
  useEffect(() => {
    account.current = me?.account.id;
    return () => { account.current = undefined; };
  }, [me?.account.id]);
  const [interval, setBillingInterval] = useState<BillingInterval>("month");

  // "checkout" means a checkout session already exists. Neither this page nor a cancel
  // redirect can attest to payment. In that case offer status only, never another checkout.
  const live = info.data?.status === "held" && Date.parse(info.data.expiresAt) > Date.now();
  const invalid = hold && (!info.data || info.data.id !== hold.id || !NANP_E164.test(info.data.e164));
  useEffect(() => {
    if (!hold || !info.data || invalid || uncertain || busy) return;
    if (info.data.status !== "expired" && info.data.status !== "released") return;
    const current = pendingHold();
    if (current?.id === hold.id && current.token === hold.token) clearPendingHold();
  }, [hold, info.data, invalid, uncertain, busy]);

  if (status === "loading" || (hold && info.loading)) return <Loading />;

  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, "0");
  const business = hold?.plan === "business" || hold?.plan === "business_pro";
  const retryPlan = hold?.plan === "premium" || hold?.plan === "business_pro" ? `?plan=${hold.plan}` : "";
  const picker = SITE + (business
    ? (fr ? "/affaires/" : "/en/business/") + retryPlan + "#numero-affaires"
    : (fr ? "/" : "/en/") + retryPlan + "#numero");
  const lookup = <NumberLookup key={me?.account.id ?? "guest"} access={status === "signedIn" ? "account" : "public"} />;
  const choices: PaidPlanCode[] = business ? ["business", "business_pro"] : ["lock", "premium"];

  async function pay() {
    if (!hold || !live || !info.data || opening.current || uncertain || !choices.includes(plan) || !me?.account.id) return;
    opening.current = true;
    setBusy(true);
    try {
      const fresh = await withDeadline(api.numberHold(hold.id, hold.token), 12_000);
      const current = pendingHold();
      if (!account.current) return;
      if (current?.id !== hold.id || current.token !== hold.token || account.current !== me.account.id ||
        fresh.id !== hold.id || fresh.status !== "held" || fresh.e164 !== info.data.e164 ||
        !(Date.parse(fresh.expiresAt) > Date.now())) {
        setUncertain(true);
        return;
      }
      const { checkoutUrl } = await withDeadline(
        api.checkout({ plan, interval, numberHold: { id: hold.id, token: hold.token } }), 30_000,
      );
      if (account.current === me.account.id) window.location.assign(checkoutUrl);
    } catch (error) {
      if (account.current && error instanceof ApiClientError && error.status && error.status < 500) {
        setRefusal(error.code === "verification_required" ? "account.claim.phone" : toErrorKey(error));
      }
      // We cannot tell if a session was created. Only a read-only status check is safe.
      if (account.current) setUncertain(true);
    }
  }

  let body: React.ReactNode;
  if (hold && (uncertain || info.error || invalid || info.data?.status === "checkout" ||
    info.data?.status === "converted" || info.data?.status === "failed")) {
    body = (
      <>
        <h1 className="auth__title">{fr ? "Suivi de l’activation" : "Activation status"}</h1>
        {uncertain || invalid || info.error ? (
          <p role="alert" className="note note--warn">{refusal ? t(refusal) : fr
            ? "Impossible de confirmer l’état de cette réservation dans cet onglet."
            : "We couldn’t confirm the status of this reservation in this tab."}</p>
        ) : null}
        <p className="auth__lead">{fr
          ? "Vérifiez l’état du numéro dans le compte qui a lancé le paiement. Ne payez pas une deuxième fois."
          : "Check the number in the account used for checkout. Do not pay a second time."}</p>
        <Link className="btn btn--primary btn--block" to="/billing/success">
          {fr ? "Vérifier l’activation sans payer" : "Check activation without paying"}
        </Link>
        <Link className="btn btn--ghost btn--block" to="/aide">{fr ? "Aide" : "Help"}</Link>
      </>
    );
  } else if (!hold || !info.data) {
    body = (
      <>
        <h1 className="auth__title">{fr ? "Aucun numéro réservé" : "No number on hold"}</h1>
        {lookup}
        <p className="auth__lead">{fr ? "Pour réserver un numéro pendant 10 minutes, choisissez-le sur mimt.ca." : "To hold a number for 10 minutes, choose it on mimt.ca."}</p>
        <a className="btn btn--primary btn--block btn--lg" href={picker}>
          {fr ? "Choisir un numéro" : "Pick a number"}
        </a>
      </>
    );
  } else if (!live) {
    body = (
      <>
        <h1 className="auth__title">{fr ? "La réservation a pris fin" : "The hold has ended"}</h1>
        <p className="auth__lead">
          {fr
            ? "Vérifiez votre compte avant de demander un autre numéro si vous avez déjà tenté un paiement."
            : "If you have already tried to pay, check your account before requesting another number."}
        </p>
        {lookup}
        <a className="btn btn--primary btn--block btn--lg" href={picker}>
          {fr ? "Choisir un numéro" : "Pick a number"}
        </a>
      </>
    );
  } else {
    const number = formatNanp(info.data.e164, lang);
    const step = status !== "signedIn" ? 1 : !me?.e911.addressRegistered || !me.e911.noticeAccepted ? 2 : 3;
    const labels = fr ? ["Compte", "Adresse 9-1-1", "Forfait et paiement"] : ["Account", "9-1-1 address", "Plan and payment"];
    body = (
      <>
        <ol className="checkout-steps" aria-label={fr ? "Étapes" : "Steps"}>
          {labels.map((l, i) => (
            <li key={l} className={i + 1 < step ? "is-done" : i + 1 === step ? "is-now" : ""} aria-current={i + 1 === step ? "step" : undefined}>
              <span className="checkout-steps__dot" aria-hidden="true">
                {i + 1 < step ? "✓" : i + 1}
              </span>
              <span className="checkout-steps__label">{l}</span>
            </li>
          ))}
        </ol>
        <div className="hold-card__chip">
          <div>
            <p className="hold-card__eyebrow">{fr ? "Réservé pour vous" : "Held for you"}</p>
            <h1 className="hold-card__number">{number}</h1>
          </div>
          <div className="hold-ring" style={{ "--left": String(Math.min(1, left / 600)) } as React.CSSProperties} aria-hidden="true">
            <svg viewBox="0 0 44 44">
              <circle className="hold-ring__track" cx="22" cy="22" r="19" />
              <circle className="hold-ring__bar" cx="22" cy="22" r="19" pathLength="100" />
            </svg>
            <span>
              {mm}:{ss}
            </span>
          </div>
        </div>
        <p className="auth__lead">
          {fr ? "Personne d'autre chez MIMT ne peut le prendre pendant " : "No one else at MIMT can take it for "}
          <strong>
            {mm}:{ss}
          </strong>
          .
        </p>
        {status !== "signedIn" ? (
          <>
            <p className="auth__lead">{fr ? "Étape 1 sur 3 : créez votre compte ou connectez-vous." : "Step 1 of 3: create your account or sign in."}</p>
            <Link to="/connexion/texto" className="btn btn--primary btn--block btn--lg">
              {fr ? "Continuer avec mon cellulaire" : "Continue with my mobile number"}
            </Link>
            <button type="button" className="btn btn--ghost btn--block" onClick={() => navigate("/connexion", { state: { from: "/numero" } })}>
              {fr ? "Continuer avec TAKATAK" : "Continue with TAKATAK"}
            </button>
          </>
        ) : !me?.e911.addressRegistered || !me.e911.noticeAccepted ? (
          <>
            <p className="auth__lead">
              {fr
                ? "Étape 2 sur 3 : l'adresse où vous utiliserez MIMT, pour le 9-1-1. Elle est exigée avant d'activer un numéro."
                : "Step 2 of 3: the address where you will use MIMT, for 9-1-1. It is required before a number is activated."}
            </p>
            <E911Section />
          </>
        ) : (
          <>
            <p className="auth__lead">{fr ? "Étape 3 sur 3 : votre forfait. L’activation peut exiger la vérification de votre téléphone après le paiement." : "Step 3 of 3: your plan. You may need to verify your phone after payment before the number is activated."}</p>
            <IntervalToggle value={interval} onChange={setBillingInterval} />
            <fieldset className="plan-pick">
              <legend className="sr-only">{fr ? "Forfait" : "Plan"}</legend>
              {choices.map((code) => (
                <label key={code} className={`plan-pick__opt${plan === code ? " is-on" : ""}`}>
                  <input type="radio" name="plan" value={code} checked={plan === code} onChange={() => setPlan(code)} />
                  <span className="plan-pick__name">{PLANS[code].name[lang]}</span>
                  <span className="plan-pick__price">
                    <PlanPrice plan={PLANS[code]} interval={interval} />
                  </span>
                  <span className="plan-pick__caps">
                    {fr
                      ? `${PLANS[code].caps.outboundMinutes} min sortantes, ${PLANS[code].caps.inboundMinutes} min entrantes, ${PLANS[code].caps.messages} textos`
                      : `${PLANS[code].caps.outboundMinutes} outbound min, ${PLANS[code].caps.inboundMinutes} inbound min, ${PLANS[code].caps.messages} texts`}
                  </span>
                </label>
              ))}
            </fieldset>
            <div className="checkout-total">
              <span>{fr ? "Aujourd'hui" : "Today"}</span>
              <strong>
                {formatCad(intervalPrice(PLANS[plan], interval).totalCents, lang)}
                <small>{fr ? " + taxes" : " + tax"}</small>
              </strong>
            </div>
            {interval === "year" ? (
              <p className="field__hint">
                {t("plan.interval.yearBadge")} — {t("plan.yearSaving", { price: formatCad(intervalPrice(PLANS[plan], "year").savingCents, lang) })}
              </p>
            ) : null}
            <button type="button" className="btn btn--primary btn--block btn--lg checkout-pay" disabled={busy} onClick={() => void pay()}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d="M17 9V7a5 5 0 0 0-10 0v2H5v12h14V9h-2Zm-8-2a3 3 0 0 1 6 0v2H9V7Zm4 9.73V18h-2v-1.27a2 2 0 1 1 2 0Z" />
              </svg>
              {busy ? (fr ? "Ouverture du paiement…" : "Opening payment…") : fr ? `Payer et activer ${number}` : `Pay and activate ${number}`}
            </button>
            <ul className="checkout-trust">
              <li>{fr ? "Paiement Stripe sécurisé" : "Secure Stripe payment"}</li>
              <li>{fr ? "Sans contrat" : "No contract"}</li>
              <li>{fr ? "Annulable en tout temps" : "Cancel any time"}</li>
            </ul>
            <p className="field__hint">{fr ? "Paiement sécurisé par Stripe. Taxes (TPS, TVQ, 9-1-1) en sus." : "Secure payment by Stripe. Taxes (GST, QST, 9-1-1) extra."}</p>
          </>
        )}
      </>
    );
  }

  return (
    <div className="auth">
      <div className="auth__card hold-card" aria-live="polite">
        <div className="auth__top">
          <Wordmark />
          <LanguageSwitch />
        </div>
        {body}
      </div>
    </div>
  );
}
