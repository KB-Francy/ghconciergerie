import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { saveContactMessage, insertProprietaire, getProprietaires, updateProprietaire, deleteProprietaire } from "./db";
import { z } from "zod";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(2),
        email: z.string().email(),
        phone: z.string().optional(),
        message: z.string().min(10),
      }))
      .mutation(async ({ input }) => {
        try {
          const result = await saveContactMessage({
            name: input.name,
            email: input.email,
            phone: input.phone,
            message: input.message,
          });

          await notifyOwner({
            title: `Nouveau message de ${input.name}`,
            content: `Nouveau message de contact reçu de ${input.name} (${input.email})`,
          });

          return { success: true };
        } catch (error) {
          console.error("Erreur lors de la sauvegarde du message:", error);
          throw new Error("Impossible de sauvegarder le message");
        }
      }),

    getMessages: publicProcedure.query(async () => {
      return { success: true, data: [] };
    }),
  }),

  admin: router({
    getProprietaires: publicProcedure.query(async () => {
      const props = await getProprietaires();
      return { success: true, data: props };
    }),

    addProprietaire: publicProcedure
      .input(z.object({
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
        formule: z.enum(["standard", "premium", "luxe"]),
        notificationEmail: z.string().email(),
      }))
      .mutation(async ({ input }) => {
        const prop = await insertProprietaire(input);
        return { success: true, data: prop };
      }),

    updateProprietaire: publicProcedure
      .input(z.object({
        id: z.number(),
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
        formule: z.enum(["standard", "premium", "luxe"]),
        notificationEmail: z.string().email(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        const prop = await updateProprietaire(id, data);
        return { success: true, data: prop };
      }),

    deleteProprietaire: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteProprietaire(input.id);
        return { success: true };
      }),

    getStats: publicProcedure.query(async () => {
      const props = await getProprietaires();
      return {
        success: true,
        data: {
          totalMessages: 0,
          totalProprietaires: props.length,
          totalDevis: 0,
          conversionRate: 0,
        },
      };
    }),
  }),
});

export type AppRouter = typeof appRouter;
