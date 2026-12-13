// MIMT Affaires on mobile (pure, unit-tested): which business lines the signed-in user has.
// Admin screens are not in the app; the full portal is at app.mimt.ca.
import { BUSINESS_EXTENSION_DESTINATION, isDialableBusinessExtension, isHandle, isEmergencyNumber, type BusinessResponse, type BusinessRole, type Extension } from "@mimt/shared";

import { canPlaceCall, toDialableVoice, type CallGate } from "./dial";

export const BUSINESS_PORTAL_URL = "https://app.mimt.ca";

export interface BusinessLine {
  businessId: string;
  name: string;
  role: BusinessRole;
  /** My extension number in this business ("101"), if I have one. */
  extension: string | null;
  /** The business's main number (E.164). */
  mainNumber: string | null;
  /**
   * Number the API accepts as caller ID for calls on behalf of this business: my extension's direct
   * DID first, else the business main number (apps/api/src/pbx/engine.ts pickBusinessLine).
   */
  callerId: string | null;
}

export function businessLines(
  businesses: BusinessResponse[],
  extensionsByBusiness: Record<string, Extension[] | undefined>,
  userId: string | null | undefined,
): BusinessLine[] {
  return businesses.map(({ business, role }) => {
    const mine = userId ? (extensionsByBusiness[business.id] ?? []).find((e) => e.userId === userId) : undefined;
    return {
      businessId: business.id,
      name: business.name,
      role,
      extension: mine?.number ?? null,
      mainNumber: business.mainNumber,
      callerId: mine?.did ?? business.mainNumber ?? null,
    };
  });
}

/** A short number is only a valid destination within the selected business. */
export function businessExtensionParams(input: string, businessId: string) {
  const extension = input.trim();
  if (!businessId.trim() || !isDialableBusinessExtension(extension)) return null;
  return { To: BUSINESS_EXTENSION_DESTINATION, MimtBusinessId: businessId, MimtExtension: extension };
}

/** Preserve the dial pad's emergency bypass and E911 requirements. Internal calls need no caller ID. */
export function businessDialError(input: string, line: BusinessLine, gate: CallGate | null | undefined) {
  const to = toDialableVoice(input);
  if (to === "911") return null;
  const extension = businessExtensionParams(input, line.businessId);
  if (!extension && !to) return "business.invalidDestination";
  if (!extension && !line.callerId) return "business.noCallerId";
  const allowed = extension ? gate?.addressRegistered && gate.noticeAccepted : canPlaceCall(input, gate);
  return allowed ? null : "calls.blockedNoE911";
}

/**
 * Twilio Voice connect params. CallerId picks the line the API bills and shows (personal or business).
 * 9-1-1 is never routed through a business line: the emergency path always gets Emergency and no
 * requested caller ID, so the server uses the user's own number or its fallback.
 */
export function outboundParams(to: string, callerId?: string | null): Record<string, string> {
  if (isHandle(to)) return { To: to };
  if (isEmergencyNumber(to)) return { To: to, Emergency: "true" };
  return { To: to, ...(callerId ? { CallerId: callerId } : {}) };
}
