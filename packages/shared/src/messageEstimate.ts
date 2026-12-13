import type { Locale, MeResponse } from "./api.js";
import { normalizeHandle } from "./handles.js";
import { NANP_E164, isTollFreeNumber } from "./numbers.js";

const GSM_BASIC = new Set(
  "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà",
);
const GSM_EXTENDED = new Set("\f^{}\\[~]|€");

/**
 * Carrier estimate for long codes and North American toll-free senders. Count GSM escape pairs and UTF-16 surrogate pairs together,
 * including when a pair would straddle a segment boundary. The provider reports the final count.
 */
export function estimateSms(body: string, from?: string | null) {
  const chars = Array.from(body);
  const gsm = chars.every((c) => GSM_BASIC.has(c) || GSM_EXTENDED.has(c));
  const encoding = gsm ? "GSM-7" : "Unicode";
  const size = (c: string) => gsm ? (GSM_EXTENDED.has(c) ? 2 : 1) : c.length;
  const units = chars.reduce((sum, c) => sum + size(c), 0);
  if (units <= (gsm ? 160 : 70)) return { encoding, segments: units ? 1 : 0 };

  // https://www.twilio.com/docs/glossary/what-sms-character-limit
  const capacity = (gsm ? 153 : 67) - (from && isTollFreeNumber(from) ? 1 : 0);
  let segments = 1;
  let used = 0;
  for (const c of chars) {
    const width = size(c);
    if (used + width > capacity) {
      segments++;
      used = 0;
    }
    used += width;
  }
  return { encoding, segments };
}

interface Draft {
  peer?: string | null;
  from?: string | null;
  body: string;
  mms?: boolean;
  me?: Pick<MeResponse, "usage"> | null;
  locale: Locale | "fr" | "en";
}

/**
 * Never looks up a recipient or sends draft text. A number might be on MIMT, so an SMS estimate
 * is conditional. A handle is known to be on-net. Never use the preview to authorize or block a send.
 */
export function messageEstimate({ peer, from, body, mms, me, locale }: Draft): { text: string; warn: boolean } | null {
  const fr = locale.startsWith("fr");
  const to = peer?.trim();
  const text = body.trim();
  if (!to || (!text && !mms)) return null;
  if (to.startsWith("@")) {
    if (!normalizeHandle(to) || mms) return null;
    return { text: fr ? "Entre apps MIMT, sans déduction de textos." : "Between MIMT apps, no texts deducted.", warn: false };
  }
  const number = to.replace(/[\s().-]/g, "").replace(/^(?:1)?(?=\d{10}$)/, "+1");
  if (!NANP_E164.test(number)) return null;

  const { encoding, segments } = estimateSms(text, from);
  const part = segments === 1 ? "segment" : "segments";
  const description = mms
    ? "1 MMS"
    : fr ? `Hors MIMT, ≈ ${segments} ${part} SMS (${encoding})` : `Outside MIMT, ≈ ${segments} SMS ${part} (${encoding})`;

  // Older servers omit effective limits. Never guess from the advertised price plan or expose a risk tier.
  const usage = me?.usage;
  if (!usage?.limits) return { text: description, warn: false };
  const remaining = Math.max(0, usage.limits.messages - usage.messages);
  const photos = mms && usage.mmsOut !== undefined ? Math.max(0, usage.limits.mmsOut - usage.mmsOut) : null;
  const balance = fr
    ? `${remaining} unité${remaining > 1 ? "s" : ""} avant envoi`
    : `${remaining} unit${remaining === 1 ? "" : "s"} before sending`;
  const photoBalance = photos === null ? "" : fr ? `, ${photos} MMS disponible${photos > 1 ? "s" : ""}` : `, ${photos} MMS left`;
  const warn = remaining < (mms ? 1 : Math.max(1, segments)) || photos === 0;
  const warning = !warn ? "" : fr ? " Solde possiblement insuffisant." : " Allowance may be insufficient.";
  return { text: `${description}. ${balance}${photoBalance}.${warning}`, warn };
}
