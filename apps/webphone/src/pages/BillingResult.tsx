// A Stripe return URL alone cannot establish a payment or a number assignment.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { formatNanp, NANP_E164 } from "@mimt/shared";
import { api } from "../api/client";
import { PendingActivation } from "./PendingActivation";
import { useSession } from "../auth/SessionProvider";
import { needsBusinessSetup } from "../lib/bizSetup";
import { useI18n } from "../i18n/I18nProvider";
import { clearPendingHold, pendingHold, type PendingHold } from "../lib/numberHold";

export function BillingResult({ outcome }: { outcome: "success" | "cancel" }) {
  const { me, businesses } = useSession();
  const { lang } = useI18n();
  const fr = lang === "fr";
  // Retain the original selection for this view even after a successful verification.
  const [hold] = useState(pendingHold);

  if (outcome === "cancel") {
    return (
      <section className="card">
        <h1 className="card__title">{fr ? "Retour après annulation" : "Back from cancelled checkout"}</h1>
        {hold ? <p>{fr ? "Vérifiez votre compte avant tout nouveau paiement." : "Check your account before paying again."}</p> : null}
        <Link className="btn btn--primary" to={hold ? "/numero" : "/compte"}>
          {fr ? "Revenir" : "Go back"}
        </Link>
      </section>
    );
  }

  const setup = needsBusinessSetup(me, businesses);
  return (
    <section className="card">
      <h1 className="card__title">{fr ? "Retour du paiement" : "Back from checkout"}</h1>
      {hold ? <Activation key={me?.account.id + ":" + me?.user?.id} hold={hold} /> : (
        <p>{fr ? "Consultez votre compte pour vérifier votre forfait." : "Check your account for your current plan."}</p>
      )}
      <Link className="btn btn--ghost" to="/compte#forfait">
        {fr ? "Vérifier mon compte" : "Check my account"}
      </Link>
      {setup ? (
        <div className="wiz-cta">
          <Link className="btn btn--primary btn--lg" to="/affaires/nouvelle">
            {fr ? "Configurer mon standard" : "Set up my phone system"}
          </Link>
        </div>
      ) : null}
      <Link className={setup ? "btn btn--ghost" : "btn btn--primary"} to="/messages">
        {fr ? "Ouvrir MIMT" : "Open MIMT"}
      </Link>
    </section>
  );
}

type Check = "checking" | "ended" | "timeout" | "error";

function Activation({ hold }: { hold: PendingHold }) {
  const { me, refreshMe } = useSession();
  const { lang, t } = useI18n();
  const fr = lang === "fr";
  const [converted, setConverted] = useState<string | null>(null);
  const expected = useRef<string | null>(null);
  const [checkout, setCheckout] = useState(false);
  const [check, setCheck] = useState<Check>("checking");
  const [attempt, setAttempt] = useState(0);
  const active = converted && me?.numbers.some((n) =>
    n.e164 === converted && (n.state === "active" || n.state === "locked"),
  ) ? converted : null;

  useEffect(() => {
    if (active) {
      const current = pendingHold();
      if (current?.id === hold.id && current.token === hold.token) clearPendingHold();
      return;
    }

    // Read-only, serialized checks. Never start checkout or resume provisioning from this route.
    let stopped = false;
    let timer: number | undefined;
    const deadline = window.setTimeout(() => {
      stopped = true;
      window.clearTimeout(timer);
      setCheck("timeout");
    }, 60_000);
    const finish = (result: "error" | "ended") => {
      window.clearTimeout(deadline);
      setConverted(null);
      setCheckout(false);
      setCheck(result);
    };
    const poll = async () => {
      try {
        const info = await api.numberHold(hold.id, hold.token);
        if (stopped) return;
        if (info.id !== hold.id || !NANP_E164.test(info.e164) ||
          (expected.current && expected.current !== info.e164)) return finish("error");
        expected.current = info.e164;
        if (info.status !== "converted") setConverted(null);
        setCheckout(info.status === "checkout");
        if (info.status === "converted") {
          await refreshMe();
          if (stopped) return;
          setConverted(info.e164);
        } else if (info.status !== "checkout" && info.status !== "held") {
          return finish("ended");
        }
        timer = window.setTimeout(poll, 3000);
      } catch {
        if (!stopped) finish("error");
      }
    };
    void poll();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      window.clearTimeout(deadline);
    };
  }, [active, attempt, hold, refreshMe]);

  const messages = {
    checking: fr ? "Vérification de l’activation de votre numéro…" : "Checking your number activation…",
    ended: fr ? "La réservation a pris fin sans activation confirmée." : "The hold ended without a confirmed activation.",
    timeout: fr ? "L’activation n’est pas encore confirmée." : "Activation has not been confirmed yet.",
    error: fr ? "Impossible de vérifier l’activation de votre numéro." : "We couldn’t check your number activation.",
  };

  return (
    <div aria-live="polite">
      {active ? (
        <p>
          {fr ? "Votre numéro est actif : " : "Your number is active: "}
          <strong>{formatNanp(active, lang)}</strong>
        </p>
      ) : (
        <>
          <p>{messages[check]}</p>
          {checkout && me?.user?.id && me.account.id ? (
            <PendingActivation accountId={me.account.id} userId={me.user.id} />
          ) : null}
          {check !== "checking" ? (
            <>
              {!checkout ? <p>{fr ? "Vérifiez votre compte avant tout nouveau paiement." : "Check your account before paying again."}</p> : null}
              <button type="button" className="btn btn--ghost" onClick={() => {
                setCheck("checking");
                setAttempt((n) => n + 1);
              }}>
                {t("common.retry")}
              </button>
            </>
          ) : null}
        </>
      )}
    </div>
  );
}
