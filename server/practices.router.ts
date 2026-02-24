import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  getPracticesByCourse,
  getPracticeById,
  getPracticeByNumber,
  createPractice,
  getFilesByPractice,
  uploadFile,
  getSubmissionsByPractice,
  getStudentSubmissions,
  getSubmission,
  upsertSubmission,
  logDownload,
  getDownloadStats,
} from "./practices.db";
import { storagePut } from "./storage";

/**
 * Practices router - handles all practice-related operations
 */
export const practicesRouter = router({
  /**
   * Get all practices for a course
   */
  getByCourse: publicProcedure
    .input(z.enum(["1eso", "2eso", "3eso"]))
    .query(async ({ input }) => {
      return getPracticesByCourse(input);
    }),

  /**
   * Get a single practice by ID
   */
  getById: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      return getPracticeById(input);
    }),

  /**
   * Get a practice by course and number
   */
  getByNumber: publicProcedure
    .input(
      z.object({
        courseYear: z.enum(["1eso", "2eso", "3eso"]),
        practiceNumber: z.string(),
      })
    )
    .query(async ({ input }) => {
      return getPracticeByNumber(input.courseYear, input.practiceNumber);
    }),

  /**
   * Create a new practice (admin only)
   */
  create: protectedProcedure
    .input(
      z.object({
        courseYear: z.enum(["1eso", "2eso", "3eso"]),
        practiceNumber: z.string(),
        title: z.string(),
        description: z.string().optional(),
        block: z.string(),
        difficulty: z.enum(["fàcil", "mitjana", "difícil"]),
        objectives: z.string().optional(),
        evaluationCriteria: z.string().optional(),
        extensionContent: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Only admins can create practices
      if (ctx.user?.role !== "admin") {
        throw new Error("Only administrators can create practices");
      }

      return createPractice({
        ...input,
      });
    }),

  /**
   * Get files for a practice
   */
  getFiles: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      return getFilesByPractice(input);
    }),

  /**
   * Upload a file for a practice
   */
  uploadFile: protectedProcedure
    .input(
      z.object({
        practiceId: z.number(),
        fileName: z.string(),
        fileType: z.string(),
        fileBuffer: z.instanceof(Buffer),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Only admins can upload files
      if (ctx.user?.role !== "admin") {
        throw new Error("Only administrators can upload files");
      }

      // Upload to S3
      const fileKey = `practices/${input.practiceId}/${input.fileName}-${Date.now()}`;
      const { url } = await storagePut(fileKey, input.fileBuffer, `application/${input.fileType}`);

      // Save file metadata to database
      return uploadFile({
        practiceId: input.practiceId,
        fileName: input.fileName,
        fileType: input.fileType,
        fileKey,
        fileUrl: url,
        fileSize: input.fileBuffer.length,
        uploadedBy: ctx.user.id,
      });
    }),

  /**
   * Download a file (logs the download)
   */
  downloadFile: protectedProcedure
    .input(z.number())
    .mutation(async ({ input, ctx }) => {
      // Log the download
      await logDownload(ctx.user.id, input);

      // Return file info for download
      const file = await getFilesByPractice(input);
      return file;
    }),

  /**
   * Get student submissions for a practice
   */
  getSubmissions: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      return getSubmissionsByPractice(input);
    }),

  /**
   * Get all submissions for a student
   */
  getStudentSubmissions: protectedProcedure
    .query(async ({ ctx }) => {
      return getStudentSubmissions(ctx.user.id);
    }),

  /**
   * Get a specific submission
   */
  getSubmission: protectedProcedure
    .input(z.number())
    .query(async ({ input, ctx }) => {
      return getSubmission(ctx.user.id, input);
    }),

  /**
   * Submit or grade a practice
   */
  submitPractice: protectedProcedure
    .input(
      z.object({
        practiceId: z.number(),
        assemblyGrade: z.number().min(0).max(4).optional(),
        programmingGrade: z.number().min(0).max(4).optional(),
        criteriaGrade: z.number().min(0).max(4).optional(),
        extensionGrade: z.number().min(0).max(4).optional(),
        comments: z.string().optional(),
        submissionFileUrl: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return upsertSubmission({
        studentId: ctx.user.id,
        practiceId: input.practiceId,
        assemblyGrade: input.assemblyGrade,
        programmingGrade: input.programmingGrade,
        criteriaGrade: input.criteriaGrade,
        extensionGrade: input.extensionGrade,
        comments: input.comments,
        submissionFileUrl: input.submissionFileUrl,
      });
    }),

  /**
   * Get download statistics for a file
   */
  getDownloadStats: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      return getDownloadStats(input);
    }),
});
