import { initTRPC } from "@trpc/server";
import { z } from "zod";
import { createContext } from "./context.js";

const t = initTRPC.context<ReturnType<typeof createContext>>().create();

export const appRouter = t.router({
  health: t.procedure.query(() => ({ ok: true })),
  services: t.procedure.query(async ({ ctx }) => {
    return ctx.prisma.service.findMany({ orderBy: { name: "asc" } });
  }),
  reservations: t.procedure
    .input(z.object({ userId: z.number().optional() }).optional())
    .query(async ({ ctx }) => {
      return ctx.prisma.reservation.findMany({
        include: { service: true },
        orderBy: { createdAt: "desc" },
      });
    }),
});

export type AppRouter = typeof appRouter;
