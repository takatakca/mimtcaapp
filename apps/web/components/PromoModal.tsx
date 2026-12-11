"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { isExitIntent, promptModeFor, scrolledEnough, type StoreGetter } from "@/lib/download-prompt";
import { WEB_MISSIONS, PROMO_DESKTOP_DELAY_MS, formatPoints, markPromoSeen, missionPointsTotal, promoDue, yearlyOfferLive } from "@/lib/growth";
import { href, type Lang } from "@/lib/site";

const store: StoreGetter = () => window.localStorage;

/**
 * « Essayez-nous » promo, at most once every 7 days per visitor (lib/growth.ts).
 * Desktop: after 20 s or on exit intent, as a modal. Phone: a small bottom sheet after half the page,
 * never a full-screen interstitial. Only real offers; no timer, no invented scarcity.
 */
export function PromoModal({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const titleId = useId();
  const [mode, setMode] = useState<"modal" | "sheet" | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setMode(null), []);

  useEffect(() => {
    if (!promoDue(store)) return;
    const m = promptModeFor(window.innerWidth, window.matchMedia?.("(pointer: fine)").matches ?? false);
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      // Skip this visit rather than interrupting a form, a hold or an existing dialog.
      if (document.activeElement?.closest('form, .picker, [contenteditable="true"]')
        || document.querySelector('[role="dialog"], .picker--held, [aria-busy="true"]')) return;
      markPromoSeen(store);
      setMode(m);
    };
    if (m === "modal") {
      const t = window.setTimeout(show, PROMO_DESKTOP_DELAY_MS);
      const onOut = (e: MouseEvent) => isExitIntent(e) && show();
      document.addEventListener("mouseout", onOut);
      return () => {
        window.clearTimeout(t);
        document.removeEventListener("mouseout", onOut);
      };
    }
    const onScroll = () => scrolledEnough(window.scrollY, window.innerHeight, document.documentElement.scrollHeight) && show();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mode) return;
    const first = closeRef.current;
    const previous = document.activeElement;
    const modal = mode === "modal";
    if (modal) first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (!modal || e.key !== "Tab" || !first) return;
      const last = first.closest(".promo")?.querySelector<HTMLElement>(".promo__actions a:last-child");
      if (!last) return;
      if (document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (modal && previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [mode, close]);

  if (!mode) return null;
  const yearly = yearlyOfferLive();
  const title = yearly
    ? fr ? "1 mois gratuit sur l'annuel" : "1 month free on yearly"
    : fr ? `Jusqu'à ${formatPoints(missionPointsTotal(WEB_MISSIONS), "fr")} points` : `Up to ${formatPoints(missionPointsTotal(WEB_MISSIONS), "en")} points`;
  const text = yearly
    ? fr
      ? "Avec un forfait annuel admissible, vous obtenez 12 mois pour le prix de 11."
      : "Get 12 months for the price of 11 on eligible annual plans."
    : fr
      ? "Configurez votre compte et gagnez des points : @nom, notifications, votre numéro. Vérifié, sans tirage."
      : "Set up your account and earn points: @name, notifications, your number. Verified, no draw.";

  const body = (
    <div className={`promo promo--${mode}`} role="dialog" aria-modal={mode === "modal"} aria-labelledby={titleId}>
      <button ref={closeRef} type="button" className="promo__close" onClick={close} aria-label={fr ? "Fermer" : "Close"}>
        <span aria-hidden="true">×</span>
      </button>
      <p className="promo__tag">{fr ? "Essayez MIMT" : "Try MIMT"}</p>
      <h2 id={titleId}>{title}</h2>
      <p className="promo__text">{text}</p>
      <div className="promo__actions">
        <a className="btn btn--primary" href={`${href(lang, "home")}#numero`} onClick={close}>
          {fr ? "Choisir mon numéro" : "Pick my number"}
        </a>
        <a className="btn btn--outline-light" href={href(lang, "rewards")} onClick={close}>
          {fr ? "Voir les missions" : "See the missions"}
        </a>
      </div>
      <p className="promo__fine">{fr ? "Taxes en sus. Sans contrat. Détails sur la page Récompenses." : "Taxes extra. No contract. Details on the Rewards page."}</p>
    </div>
  );
  return mode === "modal" ? (
    <div className="promo-backdrop" onClick={(e) => e.target === e.currentTarget && close()}>
      {body}
    </div>
  ) : (
    body
  );
}
