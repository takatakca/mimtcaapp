"use client";

import { useEffect, useState } from "react";
import { CONSENT_KEY, CONSENT_OPEN_EVENT, applyConsent, type ConsentChoice } from "@/lib/consent";
import { href, type Lang } from "@/lib/site";

/**
 * Law 25 ad-cookie choice. Until the visitor chooses, third-party tags stay off (lib/root-layout sets the defaults).
 * Accept and Refuse are equally prominent; the footer link reopens it to change one's mind.
 */
export function ConsentBanner({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch {
      // Storage blocked: ask every visit, tags stay off by default.
    }
    if (stored !== "granted" && stored !== "denied") setOpen(true);
    const reopen = () => setOpen(true);
    // Reflect a changed choice in other open tabs. Unknown or removed choices fail closed.
    const sync = (event: StorageEvent) => {
      if (event.key !== CONSENT_KEY && event.key !== null) return;
      applyConsent(event.newValue === "granted" ? "granted" : "denied");
      setOpen(event.newValue !== "granted" && event.newValue !== "denied");
    };
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const choose = (choice: ConsentChoice) => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Not remembered, but applied for this page.
    }
    applyConsent(choice);
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label={fr ? "Témoins publicitaires" : "Advertising cookies"}>
      <p>
        {fr
          ? "Acceptez-vous les témoins de mesure et de publicité personnalisée de Google? Vous pouvez changer votre choix à tout moment. Les liens d’affiliation suivent une règle distincte."
          : "Do you accept Google analytics and personalised advertising cookies? You can change your choice at any time. Affiliate links follow a separate rule."}{" "}
        <a href={href(lang, "privacy", "temoins")}>{fr ? "En savoir plus" : "Learn more"}</a>
      </p>
      <div className="consent__actions">
        <button type="button" className="btn btn--outline-light btn--sm" onClick={() => choose("denied")}>
          {fr ? "Refuser" : "Refuse"}
        </button>
        <button type="button" className="btn btn--outline-light btn--sm" onClick={() => choose("granted")}>
          {fr ? "Accepter" : "Accept"}
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner. */
export function ConsentLink({ lang }: { lang: Lang }) {
  return (
    <button type="button" className="link-button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}>
      {lang === "fr" ? "Gérer les témoins" : "Cookie settings"}
    </button>
  );
}
