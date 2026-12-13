"use client";

import { useState } from "react";
import { estimate, startingNeeds, type Needs, type Use } from "@/lib/plan-fit";
import { formatCad } from "@/lib/plans-view";
import type { Lang } from "@/lib/site";
import styles from "./PlanFinder.module.css";

export function PlanFinder({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const [needs, set] = useState(startingNeeds);
  const change = (patch: Partial<Needs>) => set(old => ({ ...old, ...patch }));
  const result = estimate(needs);
  const team = needs.mode === "business";
  const app = needs.mode === "app";
  const modes: Record<Use, string> = fr
    ? { app: "Entre amis MIMT", phone: "Numéro canadien", business: "Équipe" }
    : { app: "MIMT to MIMT", phone: "Canadian number", business: "Team" };
  const money = (n: number) => formatCad(n, lang);
  const labels = {
    outgoing: app ? (fr ? "Minutes entre applis" : "App-to-app minutes") : (fr ? "Minutes sortantes" : "Outbound minutes"),
    incoming: fr ? "Minutes entrantes" : "Inbound minutes",
    messages: fr ? "Unités de messagerie" : "Message units",
    photos: fr ? "MMS envoyés" : "MMS sent",
  };
  function field(key: "lines" | "outgoing" | "incoming" | "segments" | "photos", label: string) {
    return <label>{label}
      <input type="number" inputMode="numeric" step={1} min={key === "lines" ? 1 : 0} max={key === "lines" ? 500 : 999999}
        value={Number.isFinite(needs[key]) ? needs[key] : ""} onChange={e => change({ [key]: e.target.valueAsNumber })} />
    </label>;
  }
  return (
    <section id="budget" className={styles.finder} aria-labelledby="budget-title">
      <div className={styles.form}>
        <h2 id="budget-title">{fr ? "Quel forfait vous convient ?" : "Which plan fits?"}</h2>
        <div className={styles.modes} role="group" aria-label={fr ? "Usage" : "Use"}>
          {(Object.keys(modes) as Use[]).map(mode =>
            <button key={mode} type="button" aria-pressed={mode === needs.mode} onClick={() => change({mode})}>{modes[mode]}</button>)}
        </div>
        <p>{team ? (fr ? "Utilisation mensuelle par ligne" : "Monthly use per line")
          : app ? (fr ? "Entre identifiants MIMT, sans numéro. Textos illimités." : "MIMT usernames only. Unlimited in-app texts without a number.")
          : (fr ? "Utilisation mensuelle au Canada et aux États-Unis" : "Monthly use in Canada and the US")}</p>
        <div className={styles.fields}>
          {team && field("lines",fr ? "Lignes dans l’équipe" : "Team lines")}
          {field("outgoing",labels.outgoing)}
          {!app && <>
            {field("incoming",labels.incoming)}
            {field("segments",fr ? "Segments SMS aller-retour" : "SMS segments sent and received")}
            {field("photos",labels.photos)}
          </>}
        </div>
        {!app && <div className={styles.options}>
          <label><input type="checkbox" checked={needs.voicemailText} onChange={e => change({voicemailText:e.target.checked})} />
            {fr ? "Transcription des messages vocaux" : "Voicemail transcription"}</label>
          {team && <label><input type="checkbox" checked={needs.recording} onChange={e => change({recording:e.target.checked})} />
            {fr ? "Enregistrement des appels" : "Call recording"}</label>}
        </div>}
        {!app && <small>{fr ? "Un long texto peut compter pour plusieurs segments. Chaque MMS utilise aussi une unité de messagerie."
          : "Long texts can use several segments. Each MMS also uses one message unit."}</small>}
      </div>
      <div className={styles.quote} role="status" aria-atomic="true">
        {!result ? <p>{fr ? "Entrez des nombres entiers positifs ou nuls et de 1 à 500 lignes." : "Enter non-negative whole numbers and 1 to 500 lines."}</p>
          : result.fits ? <>
            <span>{fr ? "Forfait de base le moins cher qui convient" : "Lowest-priced matching base plan"}</span>
            <h3>{result.plan.name[lang]}{team && " × " + result.lines}</h3>
            <p><strong>{money(result.monthly)}</strong> {fr ? "par mois" : "per month"}</p>
            {result.yearly > 0 && <p>{fr ? "Ou " : "Or "}{money(result.yearly)} {fr ? "par an" : "per year"}<br/>
              {fr ? "Économie annuelle de " : "Annual savings of "}{money(result.savings)}</p>}
            <hr/>
            <p>{app && result.plan.caps.hasNumber
              ? (fr ? "La limite gratuite est dépassée. Ce forfait inclut un numéro et décompte les appels entre applis des minutes sortantes."
                    : "Above the free allowance. This plan includes a number and draws app calls from outbound minutes.")
              : (result.plan.caps.hasNumber ? (fr ? "Numéro canadien inclus." : "Includes a Canadian number.") : (fr ? "Sans numéro de téléphone." : "No phone number."))}</p>
            <p>{fr ? "Il vous resterait " : "You would have "}{result.remaining.outgoing}
              {fr ? " min sortantes" : " outbound min"}{!app && (fr ? " et " + result.remaining.messages + " unités de messagerie" : " and " + result.remaining.messages + " message units")}
              {team && (fr ? " par ligne" : " per line")}{fr ? "." : " left."}</p>
            <a href={"#plan-" + result.plan.code}>{fr ? "Voir les limites du forfait" : "See plan limits"} →</a>
          </> : <>
            <h3>{fr ? "Aucun forfait de base ne suffit" : "No base plan covers this usage"}</h3>
            <p>{fr ? "Dépassement avec " : "Over the limit on "}{result.plan.name[lang]}{team && (fr ? " par ligne" : " per line")}</p>
            <ul>{(Object.keys(result.remaining) as (keyof typeof labels)[]).map(k =>
              result.remaining[k] < 0 && <li key={k}>{labels[k]} +{Math.abs(result.remaining[k])}</li>)}</ul>
            <a href="#addons">{fr ? "Consulter les options" : "View add-ons"} →</a>
          </>}
        <small>{fr ? "Estimation en dollars canadiens avant taxes et options. Les limites d’un nouveau compte peuvent être plus basses."
          : "Estimated CAD before taxes and add-ons. New accounts may have lower limits."}</small>
      </div>
    </section>
  );
}
