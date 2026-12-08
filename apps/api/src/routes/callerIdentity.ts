// Identité d'appel (afficheur sortant) par membre: /v1/business/:id/caller-identity/me et, pour les administrateurs,
// /v1/business/:id/members/:mid/caller-identity (MIMT-DASHBOARD-SPEC §8-9). Le numéro choisi doit être détenu par
// l'entreprise; il est revalidé à chaque appel (pbx/identity.ts). Aucun appel réel n'est placé ici.

import type { FastifyInstance, FastifyRequest } from "fastify";
import type { CallerIdentityResponse, MemberCallerIdentity } from "@mimt/shared";
import { z } from "zod";
import type { AppDeps } from "../deps.js";
import { requireUser } from "../auth/guard.js";
import { badRequest, notFound } from "../lib/errors.js";
import { parse } from "../lib/validate.js";
import { businessAccess, Nanp, type BusinessContext } from "../pbx/access.js";
import { pickCallerIdentity } from "../pbx/identity.js";
import { heldBusinessNumbers, loadIdentityPrefs } from "../pbx/identityService.js";
import type { CallerIdentityRow } from "../repo/callerIdentity.js";
import type { BusinessMemberRow } from "../repo/pbxTypes.js";

const Choice = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("business") }),
  z.object({ kind: z.literal("extension") }),
  z.object({ kind: z.literal("number"), e164: Nanp }),
]);
const Body = z.object({
  primary: Choice,
  secondary: z.object({ choice: Choice, scheduleId: z.uuid(), when: z.enum(["open", "closed"]) }).nullish(),
});
const MemberParams = z.object({ id: z.uuid(), mid: z.uuid() });

export async function callerIdentityRoutes(app: FastifyInstance, deps: AppDeps) {
  const { repo } = deps;
  const auth = { preHandler: requireUser(deps) };
  const audit = (ctx: BusinessContext, req: FastifyRequest, action: string, memberId: string) =>
    repo.audit({ actorUserId: ctx.user.id, action, targetType: "business", targetId: ctx.business.id, ip: req.ip, meta: { memberId } });

  const dto = (m: BusinessMemberRow, r: CallerIdentityRow): MemberCallerIdentity => ({
    memberId: m.id,
    userId: m.userId,
    primary: r.primary,
    secondary: r.secondary,
    updatedAt: r.updatedAt.toISOString(),
  });

  const view = async (ctx: BusinessContext, member: BusinessMemberRow): Promise<CallerIdentityResponse> => {
    const row = await repo.callerIdentities.get(member.id);
    const held = await heldBusinessNumbers(deps, ctx.business);
    const ext = member.userId ? (await repo.pbx.listExtensionsByUser(member.userId)).find((e) => e.businessId === ctx.business.id) : undefined;
    const extensionDid = ext?.did ?? null;
    const prefs = await loadIdentityPrefs(deps, ctx.business.id, row);
    const { callerId } = pickCallerIdentity({ held, mainNumber: ctx.business.mainNumber, extensionDid, prefs, now: deps.now() });
    return { identity: row ? dto(member, row) : null, numbers: [...held].sort(), mainNumber: ctx.business.mainNumber, extensionDid, effective: callerId };
  };

  const save = async (ctx: BusinessContext, req: FastifyRequest, member: BusinessMemberRow): Promise<CallerIdentityResponse> => {
    const body = parse(Body, req.body);
    const held = await heldBusinessNumbers(deps, ctx.business);
    for (const c of [body.primary, body.secondary?.choice]) {
      if (c?.kind === "number" && !held.has(c.e164)) {
        throw badRequest("number_not_held", "Ce numéro n'appartient pas à l'entreprise : choisissez un numéro de l'entreprise.");
      }
    }
    if (body.secondary && !(await repo.schedules.get(ctx.business.id, body.secondary.scheduleId))) {
      throw badRequest("invalid_schedule", "Horaire inconnu : choisissez un horaire de la bibliothèque de l'entreprise.");
    }
    await repo.callerIdentities.put(member.id, { primary: body.primary, secondary: body.secondary ?? null });
    await audit(ctx, req, "business.caller_identity_set", member.id);
    return view(ctx, member);
  };

  const target = async (req: FastifyRequest): Promise<{ ctx: BusinessContext; member: BusinessMemberRow }> => {
    const ctx = await businessAccess(deps, req, "admin");
    const { mid } = parse(MemberParams, req.params);
    const member = await repo.pbx.getMember(mid);
    if (!member || member.businessId !== ctx.business.id) throw notFound("member_not_found", "Membre introuvable.");
    return { ctx, member };
  };

  // Mon afficheur: tout membre actif.
  app.get("/v1/business/:id/caller-identity/me", auth, async (req) => {
    const ctx = await businessAccess(deps, req);
    return view(ctx, ctx.member);
  });
  app.put("/v1/business/:id/caller-identity/me", auth, async (req) => {
    const ctx = await businessAccess(deps, req);
    return save(ctx, req, ctx.member);
  });
  app.delete("/v1/business/:id/caller-identity/me", auth, async (req, reply) => {
    const ctx = await businessAccess(deps, req);
    await repo.callerIdentities.remove(ctx.member.id);
    await audit(ctx, req, "business.caller_identity_reset", ctx.member.id);
    reply.code(204);
  });

  // Afficheur d'un autre membre: owner/admin.
  app.get("/v1/business/:id/members/:mid/caller-identity", auth, async (req) => {
    const { ctx, member } = await target(req);
    return view(ctx, member);
  });
  app.put("/v1/business/:id/members/:mid/caller-identity", auth, async (req) => {
    const { ctx, member } = await target(req);
    return save(ctx, req, member);
  });
  app.delete("/v1/business/:id/members/:mid/caller-identity", auth, async (req, reply) => {
    const { ctx, member } = await target(req);
    await repo.callerIdentities.remove(member.id);
    await audit(ctx, req, "business.caller_identity_reset", member.id);
    reply.code(204);
  });
}
