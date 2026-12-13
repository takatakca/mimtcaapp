import { Link } from "react-router";
import { api } from "../api/client";
import { useI18n } from "../i18n/I18nProvider";
import { withDeadline } from "../lib/numberAssignment";
import { useAsync } from "../lib/useAsync";

/**
 * A checkout hold does not prove payment or identify the account that paid. The authenticated
 * security response confirms only a positive phone signal. A missing mask can also mean that
 * phone verification is unavailable. Never attempt an OTP sign-in or probe the purchasing route.
 */
export function PendingActivation({ accountId, userId }: { accountId: string; userId: string }) {
  const { lang } = useI18n();
  const fr = lang === "fr";
  const status = useAsync(async () => {
    const [profile, security] = await withDeadline(Promise.all([api.me(), api.securityStatus()]), 12_000);
    if (profile.account.id !== accountId || profile.user.id !== userId) throw new Error("account changed");
    return {
      phone: typeof security.stepUpPhone === "string" && !!security.stepUpPhone.trim(),
      passkey: security.passkeys > 0,
      enabled: security.passkeysEnabled === true,
    };
  }, [accountId, userId]);
  const result = status.loading || status.error ? null : status.data;

  return (
    <section className="stack" aria-labelledby="pending-activation">
      <h2 className="card__title" id="pending-activation">{fr ? "Vérification du compte connecté" : "Signed-in account verification"}</h2>
      <p className="note note--warn">{fr
        ? "La réservation indique qu’un paiement a été lancé. Son résultat reste inconnu. Ne payez pas une deuxième fois."
        : "Checkout started for this reservation. The payment result is unknown. Do not pay a second time."}</p>
      {status.loading ? <p role="status">{fr ? "Vérification du téléphone…" : "Checking phone status…"}</p>
        : status.error ? <p role="alert">{fr
          ? "Impossible de vérifier le téléphone de ce compte pour le moment."
          : "We couldn’t check this account’s phone status."}</p>
        : result?.phone ? (
          <>
            <p role="status">{fr
              ? "Un téléphone est vérifié pour ce compte. Cela ne confirme ni le paiement ni l’activation."
              : "This account has a verified phone. This does not confirm payment or activation."}</p>
            {result.passkey ? <p>{fr ? "Une clé d’accès est enregistrée." : "A passkey is registered."}</p>
              : result.enabled ? (
                <Link className="btn btn--ghost" to="/compte/securite" state={{ fromActivation: true }}>
                  {fr ? "Gérer les clés d’accès" : "Manage passkeys"}
                </Link>
              ) : null}
          </>
        ) : (
          <p role="status">{fr
            ? "La vérification du téléphone pourrait être nécessaire. Le service ne confirme pas de téléphone vérifié pour ce compte. Gardez cette session ouverte et demandez de l’aide."
            : "Phone verification may be needed. The service cannot confirm a verified phone for this account. Keep this session open and get help."}</p>
        )}
      <div className="row row--wrap">
        <button type="button" disabled={status.loading} className="btn btn--ghost" onClick={status.reload}>
          {fr ? "Revérifier le téléphone sans envoyer de code" : "Recheck phone status without sending a code"}
        </button>
        <Link className="btn btn--ghost" to="/aide">{fr ? "Aide" : "Help"}</Link>
      </div>
    </section>
  );
}
