// Title and description of every page, French first. Used for <title>, meta description, Open Graph,
// Twitter cards and the WebPage JSON-LD node, so each page states the same thing everywhere.
// Titles stay under ~60 characters and descriptions under ~160 (search result snippets).

import type { Metadata } from "next";
import type { Guide } from "./guides.ts";
import { pageMeta, pathMeta, ROUTES, type Lang, type RouteKey } from "./site.ts";

export const PAGE_META: Record<RouteKey, Record<Lang, { title: string; description: string }>> = {
  home: {
    fr: {
      title: "MIMT | Numéro de téléphone virtuel canadien",
      description:
        "Votre numéro canadien dans une app : appels et textos par Wi‑Fi, deuxième numéro, transfert de numéro gratuit. Téléphonie IP d'affaires. Fait au Québec.",
    },
    en: {
      title: "MIMT | Virtual Canadian phone number app",
      description:
        "Your Canadian number in an app: calls and texts over Wi‑Fi, a second number, free number transfer. Business VoIP phone system. Made in Québec.",
    },
  },
  plans: {
    fr: {
      title: "Forfaits : appels gratuits et numéro virtuel",
      description: "Gratuit entre applications, Essentiel avec votre numéro à 12,99 $, Premium et MIMT Affaires par ligne. Transfert de numéro gratuit. Limites affichées d'avance.",
    },
    en: {
      title: "Plans: free calling app and virtual number",
      description: "Free between MIMT apps, Essential with your number at $12.99, Premium and per-line MIMT Business. Free number transfer. Every limit shown up front.",
    },
  },
  business: {
    fr: {
      title: "Téléphonie IP d'entreprise à Montréal et au Québec",
      description:
        "Postes, réceptionniste automatique bilingue, groupes de sonnerie, heures et jours fériés du Québec, enregistrement avec avis. Prix par ligne.",
    },
    en: {
      title: "Business VoIP phone system, Montréal and Québec",
      description:
        "Extensions, bilingual auto-attendant, ring groups, business hours and Québec holidays, call recording with notice. Per-line pricing.",
    },
  },
  ai: {
    fr: {
      title: "IA : résumés vocaux, réponses, réceptionniste",
      description:
        "Résumés de messages vocaux, réponses suggérées, étiquettes « Spam probable » et réceptionniste IA. Toujours avec votre consentement (Loi 25).",
    },
    en: {
      title: "AI: voicemail summaries, replies, receptionist",
      description:
        "Voicemail summaries, suggested replies, “Likely spam” labels and an AI receptionist. Always with your consent (Québec Law 25).",
    },
  },
  webapp: {
    fr: {
      title: "App Web : appels et textos dans le navigateur",
      description: "Appelez, textez et écoutez vos messages vocaux dans le navigateur avec votre numéro MIMT. Portail administrateur pour MIMT Affaires.",
    },
    en: {
      title: "Web app: calls and texts in your browser",
      description: "Call, text and play voicemail in your browser with your MIMT number. Admin portal for MIMT Business.",
    },
  },
  crypt4: {
    fr: {
      title: "CRYPT4 · Communications privées pour les équipes",
      description: "Découvrez CRYPT4, le projet de communications privées de MIMT, et manifestez votre intérêt pour le pilote Android sur invitation.",
    },
    en: {
      title: "CRYPT4 · Private communications for teams",
      description: "Learn about CRYPT4, MIMT’s private communications project, and register interest in the upcoming invite-only Android pilot.",
    },
  },
  compare: {
    fr: {
      title: "Comparer MIMT aux applis de numéro gratuit",
      description: "Ce que MIMT fait différemment des applications de numéro gratuit typiques, et ce qu'il ne fait pas encore. Une comparaison honnête.",
    },
    en: {
      title: "Compare MIMT with free-number apps",
      description: "What MIMT does differently from typical free-number apps, and what it doesn't do yet. An honest comparison.",
    },
  },
  e911: {
    fr: {
      title: "9-1-1 : limites du service par Internet",
      description: "Comment fonctionne le 9-1-1 avec MIMT, un service de téléphonie par Internet nomade, et quand il peut ne pas fonctionner. À lire avant d'utiliser MIMT.",
    },
    en: {
      title: "9-1-1: limits of internet phone service",
      description: "How 9-1-1 works with MIMT, a nomadic internet phone service, and when it may not work. Read this before using MIMT.",
    },
  },
  help: {
    fr: {
      title: "Aide et questions fréquentes",
      description: "Réponses courtes sur MIMT Mobile, MIMT Affaires, l'IA, les prix, le 9-1-1, la confidentialité et les plaintes.",
    },
    en: {
      title: "Help and frequently asked questions",
      description: "Short answers about MIMT Mobile, MIMT Business, AI, pricing, 9-1-1, privacy and complaints.",
    },
  },
  complaints: {
    fr: {
      title: "Plaintes et CPRST",
      description: "Comment déposer une plainte chez MIMT et vous adresser à la Commission des plaintes relatives aux services de télécom-télévision (CPRST).",
    },
    en: {
      title: "Complaints and the CCTS",
      description: "How to file a complaint with MIMT and reach the Commission for Complaints for Telecom-television Services (CCTS).",
    },
  },
  privacy: {
    fr: {
      title: "Politique de confidentialité",
      description: "Renseignements recueillis, consentement au traitement par l'IA, lieu des données et vos droits (Loi 25, LPRPDE).",
    },
    en: {
      title: "Privacy policy",
      description: "Information we collect, consent to AI processing, where data is kept and your rights (Québec Law 25, PIPEDA).",
    },
  },
  terms: {
    fr: { title: "Conditions d'utilisation", description: "Les conditions du service MIMT, en français d'abord : service, 9-1-1, forfaits, IA, enregistrement, plaintes." },
    en: { title: "Terms of service", description: "MIMT service terms, French version first: service, 9-1-1, plans, AI, recording, complaints." },
  },
  accessibility: {
    fr: { title: "Accessibilité", description: "Notre engagement en accessibilité, les services de relais et comment demander un format adapté." },
    en: { title: "Accessibility", description: "Our accessibility commitment, relay services and how to ask for an alternative format." },
  },
  contact: {
    fr: { title: "Nous joindre", description: "Écrivez à l'équipe MIMT en français ou en anglais : questions, démo MIMT Affaires, presse ou plainte." },
    en: { title: "Contact us", description: "Write to the MIMT team in French or English: questions, MIMT Business demo, press or complaint." },
  },
  about: {
    fr: { title: "À propos de MIMT", description: "Qui est derrière MIMT : une entreprise québécoise de GROUPE TAKATAK qui offre numéros canadiens, appels et textos par Internet." },
    en: { title: "About MIMT", description: "Who is behind MIMT: a Québec company of GROUPE TAKATAK offering Canadian numbers, calls and texts over the internet." },
  },
  rewards: {
    fr: { title: "Missions et récompenses", description: "Gagnez des points en configurant votre compte MIMT, à échanger contre des minutes ou des textos, et 1 mois Premium chacun quand un ami s'abonne. Vérifié, sans tirage." },
    en: { title: "Missions and rewards", description: "Earn points by setting up your MIMT account, to trade for minutes or texts, and 1 month of Premium each when a friend subscribes. Verified, no draw." },
  },
  affiliates: {
    fr: {
      title: "Agents affiliés : une commission sur chaque client",
      description: "Devenez agent affilié MIMT : 20 % des revenus nets de chaque client que vous amenez, pendant 12 mois. Demande en ligne, contrat signé électroniquement.",
    },
    en: {
      title: "Affiliate agents: a commission on every customer",
      description: "Become a MIMT affiliate agent: 20% of the net revenue of every customer you bring, for 12 months. Apply online, sign the agreement electronically.",
    },
  },
  cityMontreal: {
    fr: { title: "Numéro virtuel Montréal (514, 438)", description: "Un numéro de Montréal (514, 438, 263) dans une app : appels et textos par Wi‑Fi ou données, sur cellulaire et ordinateur. Réservez-le en ligne." },
    en: { title: "Virtual number in Montréal (514, 438)", description: "A Montréal number (514, 438, 263) in an app: calls and texts over Wi‑Fi or data, on your phone and computer. Reserve it online." },
  },
  cityQuebec: {
    fr: { title: "Numéro virtuel à Québec (418, 581)", description: "Un numéro local de Québec (418, 581, 367) dans une app : appels et textos par Wi‑Fi ou données. Fait au Québec, en français d'abord." },
    en: { title: "Virtual number in Québec City (418, 581)", description: "A local Québec City number (418, 581, 367) in an app: calls and texts over Wi‑Fi or data. Made in Québec, French first." },
  },
  cityLaval: {
    fr: { title: "Numéro virtuel à Laval (450, 579)", description: "Un numéro local de Laval et de la couronne (450, 579, 354) dans une app : appels et textos par Wi‑Fi ou données mobiles." },
    en: { title: "Virtual number in Laval (450, 579)", description: "A local Laval and Greater Montréal number (450, 579, 354) in an app: calls and texts over Wi‑Fi or mobile data." },
  },
  cityGatineau: {
    fr: { title: "Numéro virtuel à Gatineau (819, 873)", description: "Un numéro local de Gatineau et de l'Outaouais (819, 873, 468) dans une app : appels et textos par Wi‑Fi ou données." },
    en: { title: "Virtual number in Gatineau (819, 873)", description: "A local Gatineau and Outaouais number (819, 873, 468) in an app: calls and texts over Wi‑Fi or data." },
  },
  cityToronto: {
    fr: { title: "Numéro virtuel à Toronto (416, 437)", description: "Un numéro local de Toronto (416, 647, 437) dans une app canadienne : appels et textos par Wi‑Fi ou données, en français et en anglais." },
    en: { title: "Virtual number in Toronto (416, 437)", description: "A local Toronto number (416, 647, 437) in a Canadian app: calls and texts over Wi‑Fi or data, in English and French." },
  },
  useVirtual: {
    fr: { title: "Numéro de téléphone virtuel canadien", description: "Un vrai numéro canadien dans une app, sans carte SIM : appels et textos par Wi‑Fi ou données, transfert de numéro sans frais MIMT." },
    en: { title: "Canadian virtual phone number", description: "A real Canadian number in an app, no SIM card: calls and texts over Wi‑Fi or data, number transfer with no MIMT fee." },
  },
  useSecond: {
    fr: { title: "Deuxième numéro sur votre cellulaire", description: "Ajoutez un deuxième numéro canadien à votre cellulaire : travail, revente en ligne ou rencontres, sans changer de forfait ni de téléphone." },
    en: { title: "Second phone number on your mobile", description: "Add a second Canadian number to your mobile for work, online selling or dating, without changing plan or phone." },
  },
  guides: {
    fr: {
      title: "Guides pratiques : numéros, 9-1-1 et arnaques",
      description: "Guides pour le Québec : numéro virtuel, transfert, 9-1-1, appels Wi‑Fi, indicatifs régionaux, Loi 25, téléphonie d'affaires, arnaques par texto.",
    },
    en: {
      title: "Practical guides: numbers, 9-1-1 and scams",
      description: "Guides for Québec: virtual numbers, porting, 9-1-1, Wi‑Fi calling, area codes, Law 25, business phone systems and text message scams.",
    },
  },
  useVoip: {
    fr: { title: "Téléphonie IP d'affaires au Québec", description: "Système téléphonique VoIP pour entreprises du Québec : postes, accueil bilingue, groupes de sonnerie, jours fériés du Québec. Par ligne, sans appareil." },
    en: { title: "Business VoIP phone system in Québec", description: "VoIP phone system for Québec businesses: extensions, bilingual greeting, ring groups, Québec holidays. Per line, no hardware." },
  },
  featAttendant: {
    fr: { title: "Standard automatique bilingue pour entreprise", description: "Menu vocal en français d'abord puis en anglais, heures d'ouverture et fériés du Québec, transfert vers postes ou groupes. Inclus dans MIMT Affaires." },
    en: { title: "Bilingual auto attendant for business", description: "French-first then English phone menu, business hours and Québec holidays, transfer to extensions or groups. Included in MIMT Business." },
  },
  featRingGroups: {
    fr: { title: "Groupes d'appel : sonnerie simultanée ou séquentielle", description: "Un numéro fait sonner toute l'équipe, en même temps ou à tour de rôle, dans l'app ou sur le cellulaire avec « appuyez sur 1 ». Inclus dans MIMT Affaires." },
    en: { title: "Ring groups: simultaneous or sequential ringing", description: "One number rings the whole team, at once or in turn, in the app or on mobiles with \"press 1\". Included in MIMT Business." },
  },
  featAiReceptionist: {
    fr: { title: "Réceptionniste IA au téléphone pour entreprise", description: "Un réceptionniste virtuel transparent répond, renseigne, transfère ou prend un message, en français d'abord. Facultatif, encadré par la Loi 25." },
    en: { title: "AI phone receptionist for business", description: "A transparent virtual receptionist answers, informs, transfers or takes a message, French first. Optional, handled under Québec's Law 25." },
  },
  featVoicemail: {
    fr: { title: "Messagerie vocale avec transcription et courriel", description: "Message d'accueil personnalisé, transcription des messages vocaux et copie par courriel, dans l'app et au navigateur. Dès le forfait Essentiel." },
    en: { title: "Voicemail with transcription and email", description: "Custom greeting, voicemail transcription and email copies, in the app and the browser. From the Essential plan." },
  },
  featTexting: {
    fr: { title: "Textos d'affaires sur un numéro canadien", description: "Textez vos clients avec le numéro de l'entreprise, sur le cellulaire ou l'ordinateur, photos comprises dès Premium. Votre numéro personnel reste privé." },
    en: { title: "Business texting on a Canadian number", description: "Text customers from the business number, on mobile or computer, photos included from Premium. Your personal number stays private." },
  },
  featPorting: {
    fr: { title: "Transférer son numéro chez MIMT sans frais MIMT", description: "Gardez votre numéro local ou sans frais : demande dans l'app, autorisation signée, suivi des étapes. MIMT ne facture aucuns frais de transfert." },
    en: { title: "Port your number to MIMT with no MIMT fee", description: "Keep your local or toll-free number: request in the app, signed authorization, step-by-step tracking. MIMT charges no porting fee." },
  },
  featRecording: {
    fr: { title: "Enregistrement des appels avec avis à l'appelant", description: "Enregistrement désactivé par défaut, avis lu à chaque appelant en français d'abord, suppression à date fixe. Inclus dans MIMT Affaires Pro." },
    en: { title: "Call recording with notice to the caller", description: "Recording off by default, notice read to every caller French first, deletion on a set date. Included in MIMT Business Pro." },
  },
};

/** Next.js metadata (canonical, hreflang fr-CA/en-CA, Open Graph, Twitter) for one page. */
export function metadataFor(lang: Lang, key: RouteKey): Metadata {
  const m = PAGE_META[key][lang];
  return pageMeta(lang, key, m.title, m.description);
}

/** Metadata for one guide article: its own canonical and fr-CA/en-CA alternates, Open Graph type "article". */
export function guideMetadata(lang: Lang, g: Guide): Metadata {
  const c = g.copy(lang);
  const paths = { fr: `${ROUTES.guides.fr}${g.slug.fr}/`, en: `${ROUTES.guides.en}${g.slug.en}/` };
  return pathMeta(lang, paths, `${c.title} | MIMT`, c.description, undefined, "article");
}
