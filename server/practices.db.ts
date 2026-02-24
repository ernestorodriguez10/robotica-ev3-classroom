import { eq, and } from "drizzle-orm";
import { practices, files, submissions, downloads, InsertPractice, InsertFile, InsertSubmission } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Get all practices for a specific course year
 */
export async function getPracticesByCourse(courseYear: "1eso" | "2eso" | "3eso") {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(practices)
    .where(eq(practices.courseYear, courseYear));
}

/**
 * Get a single practice by ID
 */
export async function getPracticeById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(practices)
    .where(eq(practices.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

/**
 * Get a practice by course year and practice number
 */
export async function getPracticeByNumber(courseYear: "1eso" | "2eso" | "3eso", practiceNumber: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(practices)
    .where(
      and(
        eq(practices.courseYear, courseYear),
        eq(practices.practiceNumber, practiceNumber)
      )
    )
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

/**
 * Create a new practice
 */
export async function createPractice(practice: InsertPractice) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(practices).values(practice);
  return result;
}

/**
 * Get all files for a practice
 */
export async function getFilesByPractice(practiceId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(files)
    .where(eq(files.practiceId, practiceId));
}

/**
 * Upload a file for a practice
 */
export async function uploadFile(file: InsertFile) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(files).values(file);
  return result;
}

/**
 * Get all submissions for a practice
 */
export async function getSubmissionsByPractice(practiceId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(submissions)
    .where(eq(submissions.practiceId, practiceId));
}

/**
 * Get submissions for a student
 */
export async function getStudentSubmissions(studentId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(submissions)
    .where(eq(submissions.studentId, studentId));
}

/**
 * Get a specific submission
 */
export async function getSubmission(studentId: number, practiceId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(submissions)
    .where(
      and(
        eq(submissions.studentId, studentId),
        eq(submissions.practiceId, practiceId)
      )
    )
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

/**
 * Create or update a submission
 */
export async function upsertSubmission(submission: InsertSubmission) {
  const db = await getDb();
  if (!db) return null;

  const existing = await getSubmission(submission.studentId, submission.practiceId);

  if (existing) {
    // Calculate final grade as average
    const finalGrade = submission.assemblyGrade && submission.programmingGrade && submission.criteriaGrade && submission.extensionGrade
      ? Math.round((submission.assemblyGrade + submission.programmingGrade + submission.criteriaGrade + submission.extensionGrade) / 4)
      : undefined;

    await db
      .update(submissions)
      .set({
        ...submission,
        finalGrade,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(submissions.studentId, submission.studentId),
          eq(submissions.practiceId, submission.practiceId)
        )
      );
  } else {
    // Calculate final grade as average
    const finalGrade = submission.assemblyGrade && submission.programmingGrade && submission.criteriaGrade && submission.extensionGrade
      ? Math.round((submission.assemblyGrade + submission.programmingGrade + submission.criteriaGrade + submission.extensionGrade) / 4)
      : undefined;

    await db.insert(submissions).values({
      ...submission,
      finalGrade,
    });
  }
}

/**
 * Log a file download
 */
export async function logDownload(userId: number, fileId: number) {
  const db = await getDb();
  if (!db) return null;

  return db.insert(downloads).values({
    userId,
    fileId,
  });
}

/**
 * Get download statistics for a file
 */
export async function getDownloadStats(fileId: number) {
  const db = await getDb();
  if (!db) return 0;

  const result = await db
    .select()
    .from(downloads)
    .where(eq(downloads.fileId, fileId));

  return result.length;
}
