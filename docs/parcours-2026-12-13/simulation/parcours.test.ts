// À exécuter dans apps/api/test de la copie isolée 947474b. Toutes les données sont éphémères.
import { writeFileSync } from "node:fs";
import { Socket } from "node:net";
import { expect, it, vi } from "vitest";
import { BASE_URL, fakeTwilio, makeUser, setup, twilioPost } from "./helpers.js";
import { MemoryRepository } from "../src/repo/memory.js";
import { canClaim, confirmedLine, createNumberClaims, loadInventory } from "../../mobile/src/lib/numberClaim";
import { formatPhone } from "../../mobile/src/lib/dial";
import { translate } from "../../mobile/src/i18n/core";
import { outboundParams } from "../../mobile/src/lib/business";
import { retryableText, outgoingText, sendingLine, sendingLines, threadPage } from "../../mobile/src/lib/messaging";
import { filterCalls } from "../../mobile/src/lib/recentCalls";

// Aucun module de stockage de l'appareil, de publicité ou de téléphonie n'est chargé.
const session = vi.hoisted(() => ({ load: vi.fn() }));
vi.mock("../../mobile/src/api/tokens", () => ({ loadSession: session.load }));
vi.mock("../../mobile/src/services/ads", () => ({ setPersonalisedConsent: vi.fn() }));
vi.mock("../../mobile/node_modules/expo-constants", () => ({ default: {} }));

it("attribution, profil, SMS et appels dans le même compte synthétique", async () => {
  const revision = "947474b";
  const codes: number[] = [];
  const controles: { controle: string; resultat: string; http: number[] }[] = [];
  function ok(controle: string, resultat: string) {
    controles.push({ controle, resultat, http: codes.splice(0) });
  }
  let interdits = 0;
  const deny = (): never => {
    interdits++;
    throw new Error("Accès externe interdit dans cette simulation");
  };
  const socket = vi.spyOn(Socket.prototype, "connect").mockImplementation(deny);
  vi.stubGlobal("fetch", deny);
  const origin = "https://offline.invalid";
  vi.stubEnv("EXPO_PUBLIC_API_URL", origin);
  const carrier = fakeTwilio();
  const ctx = await setup({ twilio: carrier, repo: new MemoryRepository() });
  try {
    const account = await makeUser(ctx, { e911: true, ack: true, verified: true });
    await ctx.repo.upsertSubscription({
      telecomAccountId: account.account.id, kind: "plan", code: "lock", quantity: 1,
      stripeSubscriptionId: null, source: "manual", status: "active", currentPeriodEnd: null,
    });
    expect(ctx.deps.billing).toBeNull();
    expect(ctx.repo).toBeInstanceOf(MemoryRepository);
    session.load.mockResolvedValue({ accessToken: account.token, expiresAt: Date.now() + 600_000 });
    let claimPosts = 0;
    // Le client natif construit les requêtes. Fastify les traite sans serveur à l'écoute.
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      const route = new URL(url);
      if (route.origin !== origin || !route.pathname.startsWith("/v1/") || init.signal?.aborted) return deny();
      const method = init.method;
      if (method !== "POST" && method !== "GET") return deny();
      if (method === "POST" && !["/v1/numbers/claim", "/v1/messages"].includes(route.pathname)) return deny();
      if (method === "POST" && route.pathname === "/v1/numbers/claim") claimPosts++;
      const response = await ctx.app.inject({
        method, url: route.pathname + route.search, headers: init.headers as Record<string, string>,
        ...(typeof init.body === "string" ? { payload: init.body } : {}),
      });
      codes.push(response.statusCode);
      return new Response(response.body, { status: response.statusCode, headers: { "content-type": "application/json" } });
    });
    async function callback(path: string, fields: Record<string, string>, status = 200) {
      expect(path.startsWith("/webhooks/twilio/")).toBe(true);
      const result = await twilioPost(ctx, path, fields);
      codes.push(result.statusCode);
      expect(result.statusCode).toBe(status);
      return result.body;
    }
    const { api } = await import("../../mobile/src/api/client");
    const before = await api.me();
    expect(before.numbers).toHaveLength(0);
    expect(canClaim(before)).toBe(true);
    expect(before.account.plan).toBe("lock");
    ok("Profil avant attribution", "Aucune ligne. Forfait admissible et prérequis simulés.");
    const area = "514";
    carrier.searchLocalNumbers.mockRejectedValueOnce(new Error("Opérateur indisponible"));
    await expect(loadInventory(area, api.availableNumbers)).rejects.toMatchObject({ status: 503, code: "carrier_unavailable" });
    expect(carrier.purchaseNumber).not.toHaveBeenCalled();
    ok("Inventaire indisponible", "Erreur signalée. Aucune commande.");
    const options = await loadInventory(area, api.availableNumbers);
    expect(options).toHaveLength(1);
    const chosen = options[0]!;
    expect(chosen.startsWith("+1" + area)).toBe(true);
    ok("Nouvelle consultation", "Un seul résultat dans l’indicatif exact.");
    const claims = createNumberClaims();
    const refresh = async ({ signal }: { signal: AbortSignal }) => api.me(signal);
    const issue = await claims.submit(before, area, chosen, () => true, api, refresh);
    expect(issue).toBeNull();
    expect(claimPosts).toBe(1);
    expect(carrier.purchaseNumber).toHaveBeenCalledTimes(1);
    expect(carrier.purchaseNumber).toHaveBeenCalledWith(expect.objectContaining({
      e164: chosen, voiceUrl: BASE_URL + "/webhooks/twilio/voice/inbound", smsUrl: BASE_URL + "/webhooks/twilio/sms/inbound",
    }));
    expect(claims.get(before)?.phase).toBe("confirmed");
    expect(codes).toEqual([200, 200, 201, 200]);
    ok("Attribution par le client natif", "Profil et inventaire revérifiés. Une seule attribution simulée puis relecture du profil.");
    const after = await api.me();
    const line = confirmedLine(claims.get(before)!, after);
    expect(line).toMatchObject({ e164: chosen, state: "active" });
    expect(after.numbers).toHaveLength(1);
    expect(after.account.id).toBe(before.account.id);
    expect(after.user.id).toBe(before.user.id);
    expect(canClaim(after)).toBe(false);
    for (const lang of ["fr", "en"] as const) {
      expect(translate(lang, "done.body", { number: formatPhone(line!.e164) })).toContain(formatPhone(chosen));
    }
    ok("Profil après attribution", "Une ligne active identique au reçu. Les deux textes de confirmation natifs contiennent le numéro attendu.");
    const from = sendingLine(sendingLines(after.numbers))!;
    expect(from).toBe(chosen);
    // Le double de test utilise la plage nord-américaine réservée aux fictions.
    expect(from).toMatch(/^\+1\d{3}55501\d{2}$/);
    const peer = from.slice(0, -2) + "42";
    expect(peer).not.toBe(from);
    const send = (text: string) => api.sendMessage(outgoingText(peer, from, text)!);
    await expect(api.sendMessage({ from: peer, to: from, body: "Refus" })).rejects.toMatchObject({ status: 403, code: "not_your_number" });
    expect(carrier.sendMessage).not.toHaveBeenCalled();
    ok("Identité SMS non détenue", "Refus avant tout appel au double de l’opérateur.");
    const first = await send("Premier essai");
    expect(first).toMatchObject({ ourNumber: from, peer, direction: "outbound", status: "queued" });
    const source = ctx.repo.messages.find(m => m.id === first.id)!;
    expect(source.bodyEncrypted).not.toContain(first.body);
    expect(ctx.deps.cipher.decrypt(source.bodyEncrypted)).toBe(first.body);
    const smsStatus = "/webhooks/twilio/sms/status";
    await callback(smsStatus, { MessageSid: source.twilioSid!, MessageStatus: "delivered" }, 204);
    ok("SMS sortant", "Mis en file, stocké sous forme chiffrée puis livré selon la notification simulée.");
    await callback("/webhooks/twilio/sms/inbound", { MessageSid: "synthetic-in", From: peer, To: from, Body: "Réponse reçue" });
    const inbound = ctx.repo.messages.find(m => m.direction === "inbound")!;
    expect(inbound.bodyEncrypted).not.toContain("Réponse reçue");
    expect(ctx.deps.cipher.decrypt(inbound.bodyEncrypted)).toBe("Réponse reçue");
    ok("SMS entrant", "Réponse signée traitée, stockée sous forme chiffrée puis relue.");
    carrier.sendMessage.mockRejectedValueOnce(new Error("Échec simulé"));
    await expect(send("Indisponible")).rejects.toMatchObject({ status: 502, code: "send_failed" });
    expect(ctx.repo.messages).toHaveLength(2);
    ok("Échec immédiat de l’envoi", "Aucun faux message livré ou enregistré.");
    const later = await send("Deuxième essai");
    const row = ctx.repo.messages.find(m => m.id === later.id)!;
    await callback(smsStatus, { MessageSid: row.twilioSid!, MessageStatus: "undelivered" }, 204);
    ok("Échec de livraison différé", "Le statut de non-livraison remplace l’état en file.");
    const thread = await threadPage(api.messages, peer, from);
    expect(thread.scoped).toBe(true);
    expect(thread.messages).toHaveLength(3);
    expect(thread.messages.every(m => m.ourNumber === from && m.peer === peer)).toBe(true);
    expect(thread.messages).toEqual(expect.arrayContaining([
      expect.objectContaining({ direction: "inbound", status: "received", body: "Réponse reçue" }),
      expect.objectContaining({ direction: "outbound", status: "delivered", body: first.body }),
      expect.objectContaining({ direction: "outbound", status: "undelivered", body: later.body }),
    ]));
    const undelivered = thread.messages.find(m => m.id === later.id)!;
    expect(retryableText(undelivered, peer, from, false, false)).toBe(true);
    expect(retryableText(undelivered, peer, peer, false, false)).toBe(false);
    expect(carrier.sendMessage).toHaveBeenCalledTimes(3);
    ok("Historique SMS filtré", "Trois messages sur la bonne ligne. Une reprise manuelle est possible seulement depuis la ligne d’origine. Aucun nouvel envoi.");
    const voice = await api.voiceToken("android");
    expect(voice.identity).toBe(account.user.id);
    const outgoing = await callback("/webhooks/twilio/voice/outbound", {
      CallSid: "outbound-test", From: "client:" + voice.identity, ...outboundParams(peer, from),
    });
    expect(outgoing).toContain('callerId="' + from + '"');
    expect(outgoing).toContain("<Number>" + peer + "</Number>");
    ok("Appel sortant Android simulé", "Identité vocale de test et instructions de composition vers le correspondant avec la bonne ligne.");
    const voiceStatus = "/webhooks/twilio/voice/status";
    const completed = { CallSid: "outbound-test", CallStatus: "completed", CallDuration: "61" };
    await callback(voiceStatus, completed, 204);
    await callback(voiceStatus, completed, 204);
    await callback(voiceStatus, { CallSid: completed.CallSid, CallStatus: "ringing" }, 204);
    ok("Fin d’appel sortant", "Deux avis de fin et un avis de sonnerie tardif. Le contrôle final vérifie le décompte unique.");
    async function ring(ref: string, result: string) {
      const xml = await callback("/webhooks/twilio/voice/inbound", { CallSid: ref, From: peer, To: from });
      expect(xml).toContain("<Client>" + account.user.id + "</Client>");
      const action = /action="([^"]+)"/.exec(xml)![1]!.replace(/&amp;/g, "&");
      expect(action.startsWith(BASE_URL)).toBe(true);
      return callback(action.slice(BASE_URL.length), { CallSid: ref, DialCallStatus: result });
    }
    const answered = await ring("answered-test", "completed");
    expect(answered).toContain("<Hangup");
    expect(answered).not.toContain("<Record");
    await callback(voiceStatus, { CallSid: "answered-test", CallStatus: "completed", CallDuration: "42" }, 204);
    ok("Appel entrant répondu", "Instructions vers le bon destinataire puis fin normale sans messagerie vocale.");
    const missed = await ring("missed-test", "no-answer");
    expect(missed).toContain("<Record");
    await callback(voiceStatus, { CallSid: "missed-test", CallStatus: "no-answer", CallDuration: "0" }, 204);
    ok("Appel entrant sans réponse", "Instruction de messagerie vocale détectée. Aucun enregistrement effectué.");
    const { calls } = await api.calls();
    expect(calls).toHaveLength(3);
    expect(calls.every(c => c.ourNumber === from && c.peer === peer && c.endedAt && c.kind === "pstn")).toBe(true);
    expect(filterCalls(calls, "outbound", "")).toMatchObject([{ status: "completed", durationS: 61, missed: false }]);
    expect(filterCalls(calls, "inbound", "")).toHaveLength(2);
    expect(filterCalls(calls, "missed", "")).toMatchObject([{ status: "no-answer", durationS: 0 }]);
    expect(calls.find(c => c.direction === "inbound" && !c.missed)).toMatchObject({ status: "completed", durationS: 42 });
    ok("Historique des appels", "Trois entrées distinctes. Les filtres natifs retrouvent un sortant, deux entrants et un manqué.");
    const final = await api.me();
    expect(final.usage).toMatchObject({ outboundMinutes: 2, inboundMinutes: 1, messages: 3 });
    expect(final.numbers).toEqual(after.numbers);
    expect(claimPosts).toBe(1);
    expect(interdits).toBe(0);
    expect(socket).not.toHaveBeenCalled();
    ok("Compteurs du profil final", "Deux minutes sortantes, une entrante, trois segments SMS. Ligne inchangée et aucune double attribution.");
    const evidence = {
      revision, mode: "Simulation locale du client mobile et des routes de l’API avec opérateur fictif",
      production: false, reseauExterne: false, stockage: "en mémoire", nombreControles: controles.length,
      controles, mesures: {
        demandesAttribution: claimPosts, activationsSimulees: carrier.purchaseNumber.mock.calls.length,
        messagesConserves: thread.messages.length, appelsConserves: calls.length, connexionsExternes: interdits,
      },
      limite: "Aucun transport réel, rendu sur appareil, enregistrement ni paiement.",
      signature: "Codex · MIMT · 13 décembre 2026",
    };
    const json = JSON.stringify(evidence, null, 2) + "\n";
    expect(json).not.toMatch(/\+\d{7}|https?:|Bearer|@|[0-9a-f]{8}-[0-9a-f]{4}-/i);
    writeFileSync("simulation.json", json, "utf8");
  } finally {
    await ctx.app.close();
    socket.mockRestore();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  }
}, 45_000);
