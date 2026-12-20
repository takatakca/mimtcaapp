import { apiGet, apiUrl } from "@/lib/api";
import { readReadiness } from "@/lib/readiness";
import { fmtDate } from "@/lib/types";
import type { FraudResponse } from "@/lib/types";
import { DataTable, KpiCard, PageTitle, Section } from "@/components/ui";

const reasons = {
  database: "Base de données indisponible.",
  schema: "Schéma de la base de données à vérifier.",
  service: "L’API indique qu’elle n’est pas prête.",
};

export default async function SantePage() {
  // Confirm staff access before requesting or rendering the public status.
  const fraud = await apiGet<FraudResponse>("/v1/admin/fraud?limit=50");
  const readiness = await readReadiness(apiUrl());
  return (
    <>
      <PageTitle title="Santé" sub="État de l'API et événements antifraude récents." />
      <div className="kpi-grid">
        <KpiCard
          label="API"
          value={readiness.kind === "ready" ? (
            <span className="pill ok">EN LIGNE</span>
          ) : readiness.kind === "unavailable" ? (
            <span className="pill bad">INDISPONIBLE</span>
          ) : (
            <span className="pill warn">NON VÉRIFIÉ</span>
          )}
          hint={readiness.kind === "ready" ? "Base accessible, schéma à jour." :
            readiness.kind === "unavailable" ? reasons[readiness.reason] : "Impossible de confirmer la disponibilité de l’API."}
        />
        <KpiCard label="Événements antifraude" value={fraud.events.length} hint="50 derniers" />
      </div>
      <Section title="Par règle">
        <DataTable
          headers={["Règle", "Nombre"]}
          rows={Object.entries(fraud.byRule).map(([rule, n]) => [rule, <span className="num" key={rule}>{n}</span>])}
          empty="Aucun événement."
        />
      </Section>
      <Section title="Par action">
        <DataTable
          headers={["Action", "Nombre"]}
          rows={Object.entries(fraud.byAction).map(([action, n]) => [action, <span className="num" key={action}>{n}</span>])}
          empty="Aucun événement."
        />
      </Section>
      <Section title="Événements récents">
        <DataTable
          headers={["Règle", "Score", "Action", "Compte", "Date"]}
          rows={fraud.events.map((e) => [
            e.rule,
            <span className="num" key="s">{e.score}</span>,
            e.action === "block" ? (
              <span className="pill bad" key="a">{e.action}</span>
            ) : e.action === "alert" ? (
              <span className="pill info" key="a">{e.action}</span>
            ) : (
              <span className="pill warn" key="a">{e.action}</span>
            ),
            e.telecomAccountId ? <span title={e.telecomAccountId} key="c">{e.telecomAccountId.slice(0, 8)}…</span> : "—",
            fmtDate(e.at),
          ])}
          empty="Aucun événement antifraude récent."
        />
      </Section>
      <p className="muted">
        Le taux d'échec OTP n'est pas persisté côté serveur (Twilio Verify est externe) : surveillez-le dans la
        console Twilio.
      </p>
    </>
  );
}
