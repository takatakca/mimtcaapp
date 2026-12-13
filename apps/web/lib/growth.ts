// Growth surfaces of mimt.ca (offer ticker, promo, AI launcher, missions page), kept pure so node --test can
// check them. Every offer here is real and backed by the API: no invented scarcity, timers or popularity
// (test/site.test.ts bans those words). Missions mirror the server-verified list in the API (GET /v1/missions).

import { PLANS, type PlanCode } from "@mimt/shared";
import type { KeyValueStore, StoreGetter } from "./download-prompt";

export type Lang = "fr" | "en";

/** Plans that can be paid yearly, 12 months for the price of 11 (packages/shared yearlyPriceCents). */
export function yearlyPlans(): PlanCode[] {
  return (Object.keys(PLANS) as PlanCode[]).filter((c) => {
    const p = PLANS[c];
    return p.monthlyPriceCents > 0 && p.yearlyPriceCents !== undefined && p.yearlyPriceCents <= p.monthlyPriceCents * 11;
  });
}

/** True once the yearly offer is live in the shared plans. */
export function yearlyOfferLive(): boolean {
  return yearlyPlans().length > 0;
}

export interface Mission {
  id: string;
  points: number | null;
  title: { fr: string; en: string };
  how: { fr: string; en: string };
  /** Where the visitor completes it. */
  path: string;
}

/** Same ids, triggers and rewards as the API. Points are one time per account; 10 points = 1 minute in the Portefeuille. */
export const MISSIONS: readonly Mission[] = [
  {
    id: "verify_phone",
    points: 150,
    title: { fr: "Vérifiez votre cellulaire", en: "Verify your mobile" },
    how: { fr: "Connectez-vous avec le code reçu par texto.", en: "Sign in with the code we text you." },
    path: "/connexion/texto",
  },
  {
    id: "choose_handle",
    points: 300,
    title: { fr: "Choisissez votre @nom", en: "Pick your @name" },
    how: { fr: "Votre nom MIMT pour texter et appeler gratuitement entre applications.", en: "Your MIMT name for free app-to-app texts and calls." },
    path: "/compte",
  },
  {
    id: "enable_push",
    points: 150,
    title: { fr: "Activez les notifications", en: "Turn on notifications" },
    how: { fr: "Pour ne manquer aucun appel ni texto.", en: "So you never miss a call or a text." },
    path: "/compte",
  },
  {
    id: "install_app",
    points: 300,
    title: { fr: "Installez l'app mobile", en: "Install the mobile app" },
    how: { fr: "Connectez-vous une première fois dans l'app iPhone ou Android.", en: "Sign in once in the iPhone or Android app." },
    path: "/missions",
  },
  {
    id: "first_number",
    points: 600,
    title: { fr: "Obtenez votre numéro", en: "Get your number" },
    how: { fr: "Choisissez un numéro canadien et un forfait admissible.", en: "Choose a Canadian number and an eligible plan." },
    path: "/numero",
  },
  {
    id: "invite_friend",
    points: null,
    title: { fr: "Un ami s'abonne", en: "A friend subscribes" },
    how: { fr: "Vous recevez tous les deux 1 mois Premium, et vous gagnez 1 000 points.", en: "You both get 1 month of Premium, and you earn 1,000 points." },
    path: "/missions",
  },
];

// Installing the web app cannot attest a native device. Keep the API catalogue intact.
export const WEB_MISSIONS = MISSIONS.filter((m) => m.id !== "install_app");

export function missionPointsTotal(missions: readonly Mission[] = MISSIONS): number {
  return missions.reduce((sum, m) => sum + (m.points ?? 0), 0);
}

/** « 1 500 » / « 1,500 »: points as the visitor reads them. */
export function formatPoints(n: number, lang: Lang): string {
  return n.toLocaleString(lang === "fr" ? "fr-CA" : "en-CA");
}

/** Offers that rotate in the top banner. Only real ones; the yearly one appears once it is live. */
export function tickerOffers(lang: Lang): { strong: string; text: string; href: string }[] {
  const fr = lang === "fr";
  const list = [
    { strong: fr ? "Nouveau numéro" : "New number", text: fr ? "Cherchez par indicatif régional canadien." : "Search by Canadian area code.", href: fr ? "/#numero" : "/en/#numero" },
    {
      strong: fr ? "Missions :" : "Missions:",
      text: fr
        ? `gagnez jusqu'à ${formatPoints(missionPointsTotal(WEB_MISSIONS), lang)} points en configurant votre compte, à échanger contre des minutes ou des textos.`
        : `earn up to ${formatPoints(missionPointsTotal(WEB_MISSIONS), lang)} points by setting up your account, to trade for minutes or texts.`,
      href: fr ? "/recompenses/" : "/en/rewards/",
    },
    { strong: fr ? "Parrainage :" : "Referral:", text: fr ? "un ami s'abonne, vous recevez tous les deux 1 mois Premium." : "a friend subscribes, you both get 1 month of Premium.", href: fr ? "/recompenses/" : "/en/rewards/" },
  ];
  if (yearlyOfferLive()) {
    list.splice(1, 0, { strong: fr ? "Annuel :" : "Yearly:", text: fr ? "12 mois pour le prix de 11, soit 1 mois gratuit." : "12 months for the price of 11, one month free.", href: fr ? "/forfaits/" : "/en/plans/" });
  }
  return list;
}

// ---------- Promo pop-up: at most once every 7 days per visitor ----------

export const PROMO_STORAGE_KEY = "mimt.promo.v1";
export const PROMO_EVERY_MS = 7 * 24 * 60 * 60 * 1000;
export const PROMO_DESKTOP_DELAY_MS = 20_000;

/** Any storage problem counts as "seen recently", so a private window is never nagged on every page. */
export function promoDue(getStore: StoreGetter, now: Date = new Date()): boolean {
  try {
    const s: KeyValueStore | null | undefined = getStore();
    if (!s) return false;
    const last = s.getItem(PROMO_STORAGE_KEY);
    if (last === null) return true;
    const t = Date.parse(last);
    return !Number.isFinite(t) || now.getTime() - t >= PROMO_EVERY_MS;
  } catch {
    return false;
  }
}

export function markPromoSeen(getStore: StoreGetter, now: Date = new Date()): void {
  try {
    getStore()?.setItem(PROMO_STORAGE_KEY, now.toISOString());
  } catch {
    /* blocked storage: promoDue() already answers false */
  }
}
