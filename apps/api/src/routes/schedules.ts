// Bibliothèque d'horaires d'une entreprise (MIMT-DASHBOARD-SPEC, étape 1): /v1/business/:id/schedules.
// Additif: ne modifie pas business_hours ni le routage. Lecture pour les membres, écriture pour owner/admin.

import type { FastifyInstance, FastifyRequest } from "fastify";
import { BUSINESS_TIMEZONE, MAX_BUSINESS_SCHEDULES, type BusinessSchedule, type BusinessSchedulesResponse } from "@mimt/shared";
import { z } from "zod";
import type { AppDeps } from "../deps.js";
import { requireUser } from "../auth/guard.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { parse } from "../lib/validate.js";
import { businessAccess, HolidaySchema, WeeklySchema, type BusinessContext } from "../pbx/access.js";
import { isOpen } from "../pbx/router.js";
import { SCHEDULE_NAME_TAKEN, type ScheduleRow } from "../repo/schedules.js";

const ScheduleBody = z.object({
  name: z.string().trim().min(1).max(80),
  weekly: WeeklySchema,
  holidays: z.array(HolidaySchema).max(100),
  quebecHolidays: z.boolean(),
});
const ScheduleParams = z.object({ id: z.uuid(), sid: z.uuid() });

export async function scheduleRoutes(app: FastifyInstance, deps: AppDeps) {
  const { repo } = deps;
  const auth = { preHandler: requireUser(deps) };
  const audit = (ctx: BusinessContext, req: FastifyRequest, action: string, targetId: string, meta?: Record<string, unknown>) =>
    repo.audit({ actorUserId: ctx.user.id, action, targetType: "business", targetId, ip: req.ip, ...(meta ? { meta } : {}) });

  // `open` evaluates the schedule alone: the targets are irrelevant to isOpen.
  const dto = (r: ScheduleRow): BusinessSchedule => ({
    id: r.id,
    businessId: r.businessId,
    name: r.name,
    weekly: r.weekly,
    holidays: r.holidays,
    quebecHolidays: r.quebecHolidays,
    open: isOpen(
      {
        businessId: r.businessId,
        timezone: BUSINESS_TIMEZONE,
        weekly: r.weekly,
        holidays: r.holidays,
        quebecHolidays: r.quebecHolidays,
        openTarget: { type: "directory" },
        closedTarget: { type: "directory" },
      },
      deps.now(),
    ),
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  });
  const nameTaken = (e: unknown) => {
    if (e instanceof Error && e.message === SCHEDULE_NAME_TAKEN) throw conflict("schedule_name_taken", "A schedule with this name already exists");
    throw e;
  };

  app.get("/v1/business/:id/schedules", auth, async (req): Promise<BusinessSchedulesResponse> => {
    const ctx = await businessAccess(deps, req);
    return { schedules: (await repo.schedules.list(ctx.business.id)).map(dto) };
  });

  app.post("/v1/business/:id/schedules", auth, async (req, reply): Promise<BusinessSchedule> => {
    const ctx = await businessAccess(deps, req, "admin");
    const body = parse(ScheduleBody, req.body);
    if ((await repo.schedules.list(ctx.business.id)).length >= MAX_BUSINESS_SCHEDULES) {
      throw badRequest("schedule_limit", `At most ${MAX_BUSINESS_SCHEDULES} schedules per business`);
    }
    const row = await repo.schedules.create(ctx.business.id, body).catch(nameTaken);
    await audit(ctx, req, "business.schedule_created", ctx.business.id, { scheduleId: row.id });
    reply.code(201);
    return dto(row);
  });

  app.put("/v1/business/:id/schedules/:sid", auth, async (req): Promise<BusinessSchedule> => {
    const ctx = await businessAccess(deps, req, "admin");
    const { sid } = parse(ScheduleParams, req.params);
    const body = parse(ScheduleBody, req.body);
    const row = await repo.schedules.update(ctx.business.id, sid, body).catch(nameTaken);
    if (!row) throw notFound("schedule_not_found", "Schedule not found");
    await audit(ctx, req, "business.schedule_updated", ctx.business.id, { scheduleId: sid });
    return dto(row);
  });

  app.delete("/v1/business/:id/schedules/:sid", auth, async (req, reply) => {
    const ctx = await businessAccess(deps, req, "admin");
    const { sid } = parse(ScheduleParams, req.params);
    if (!(await repo.schedules.remove(ctx.business.id, sid))) throw notFound("schedule_not_found", "Schedule not found");
    await audit(ctx, req, "business.schedule_deleted", ctx.business.id, { scheduleId: sid });
    reply.code(204);
  });
}
