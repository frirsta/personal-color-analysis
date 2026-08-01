import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { analyzePhotoForColors, processUploadedFile, storeAnalysisResult } from "./colorAnalysisService";
import { generateColorSwatchPDF } from "./pdfGenerationService";
import type { ColorAnalysisResult } from "./colorAnalysisService";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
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

  colorAnalysis: router({
    uploadPhoto: protectedProcedure
      .input(z.object({
        file: z.instanceof(File),
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          // Process the uploaded file
          const photoUrl = await processUploadedFile(input.file, ctx.user.id);
          
          // Analyze the photo using AI
          const analysis = await analyzePhotoForColors(photoUrl);
          
          // Store the analysis result
          const analysisId = await storeAnalysisResult(ctx.user.id, analysis, photoUrl);
          
          return {
            analysisId,
            success: true,
          };
        } catch (error) {
          console.error("Error in uploadPhoto:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: error instanceof Error ? error.message : "Failed to analyze photo",
          });
        }
      }),
    downloadPDF: protectedProcedure
      .input(z.object({
        analysis: z.object({
          seasonalType: z.string(),
          undertone: z.string(),
          skinToneDescription: z.string(),
          eyeColorDescription: z.string(),
          hairColorDescription: z.string(),
          primaryColors: z.array(z.object({ name: z.string(), hex: z.string() })),
          neutralColors: z.array(z.object({ name: z.string(), hex: z.string() })),
          colorsToAvoid: z.array(z.object({ name: z.string(), hex: z.string(), reason: z.string() })),
          recommendations: z.object({
            clothing: z.array(z.string()),
            makeup: z.array(z.string()),
            hair: z.array(z.string()),
            jewelry: z.array(z.string()),
          }),
        }),
        userName: z.string(),
      }))
      .mutation(async ({ input }) => {
        try {
          const pdfBuffer = await generateColorSwatchPDF(input.analysis as ColorAnalysisResult, input.userName);
          return {
            success: true,
            pdf: pdfBuffer.toString('base64'),
          };
        } catch (error) {
          console.error("Error generating PDF:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: error instanceof Error ? error.message : "Failed to generate PDF",
          });
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
